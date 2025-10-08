export function registerSocketHandlers(io, socket) {
  console.log('[socket] connected', socket.id);

  socket.on('ping', () => socket.emit('pong'));

  socket.on('room:join', (roomId) => {
    if (!roomId) return;
    socket.join(roomId);
    io.to(roomId).emit('room:system', { type: 'join', socketId: socket.id });
  });

  socket.on('room:leave', (roomId) => {
    if (!roomId) return;
    socket.leave(roomId);
    io.to(roomId).emit('room:system', { type: 'leave', socketId: socket.id });
  });

  socket.on('chat:send', ({ roomId, message, user }) => {
    if (!roomId || !message) return;
    const payload = { message, user: user || { id: null, username: 'anon' }, at: new Date().toISOString() };
    io.to(roomId).emit('chat:message', payload);
  });

  socket.on('disconnect', () => {
    console.log('[socket] disconnected', socket.id);
  });
}
