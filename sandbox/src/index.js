import 'dotenv/config';
import express from 'express';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';

const app = express();
app.use(express.json({ limit: '128kb' }));

const PORT = process.env.SANDBOX_PORT || 7070;

// Execute user code inside per-execution Docker containers with strict limits.
app.post('/execute', async (req, res) => {
  const { language, code, input = '' } = req.body || {};
  if (!language || !code) {
    return res.status(400).json({ error: 'language and code are required' });
  }
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'codearena-'));
  let file;
  try {
    if (language === 'javascript') {
      const b64 = Buffer.from(String(code), 'utf8').toString('base64');
      const dockerArgs = [
        'run','--rm',
        '--network','none',
        '--cpus','1',
        '--memory','128m',
        '--pids-limit','64',
        '--read-only',
        '--tmpfs','/tmp:rw',
        'node:18-alpine',
        'sh','-lc',
        // busybox base64 is available in alpine images
        `echo ${JSON.stringify(b64)} | base64 -d > /tmp/main.js && node --max-old-space-size=128 /tmp/main.js`
      ];
      return runDockerWithStdin(dockerArgs, input, tmpDir, res);
    } else if (language === 'python') {
      const b64 = Buffer.from(String(code), 'utf8').toString('base64');
      const dockerArgs = [
        'run','--rm',
        '--network','none',
        '--cpus','1',
        '--memory','128m',
        '--pids-limit','64',
        '--read-only',
        '--tmpfs','/tmp:rw',
        'python:3.11-alpine',
        'sh','-lc',
        `echo ${JSON.stringify(b64)} | base64 -d > /tmp/main.py && python3 -S /tmp/main.py`
      ];
      return runDockerWithStdin(dockerArgs, input, tmpDir, res);
    } else {
      return res.status(400).json({ error: 'unsupported language' });
    }
  } catch (e) {
    try { await fs.rm(tmpDir, { recursive: true, force: true }); } catch {}
    return res.status(500).json({ error: 'execution error', details: e.message });
  }
});

function runDockerWithStdin(dockerArgs, input, tmpDir, res){
  const start = Date.now();
  const child = spawn('docker', dockerArgs);
  let stdout = '';
  let stderr = '';
  let killed = false;
  const timeout = setTimeout(() => {
    killed = true;
    child.kill('SIGKILL');
  }, 5000);

  child.stdout.on('data', d => stdout += d.toString());
  child.stderr.on('data', d => stderr += d.toString());
  child.stdin.write(String(input));
  child.stdin.end();

  child.on('close', async (code) => {
    clearTimeout(timeout);
    const timeMs = Date.now() - start;
    try { await fs.rm(tmpDir, { recursive: true, force: true }); } catch {}
    if (killed) return res.status(200).json({ stdout, stderr: stderr + '\nTIMEOUT', exitCode: 124, timeMs, memoryKb: 0 });
    return res.status(200).json({ stdout, stderr, exitCode: code ?? 0, timeMs, memoryKb: 0 });
  });
}

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`[sandbox] listening on ${PORT}`));
