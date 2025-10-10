import mongoose from 'mongoose';
import 'dotenv/config';
import Challenge from './models/Challenge.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codearena';

// Override: seed only a single challenge (sum 8 + 5)
const singleChallenge = {
  title: 'Somme 8 + 5',
  slug: 'sum-8-5',
  difficulty: 'easy',
  description: 'Crée un programme qui affiche la somme de 8 + 5. La sortie attendue est 13.',
  starterCode: {},
  testCases: [
    { input: '', output: '13', hidden: false },
    { input: '', output: '13', hidden: true },
  ],
};

// Second simple challenge: product 3 × 4 = 12
const secondChallenge = {
  title: 'Produit 3 × 4',
  slug: 'product-3-4',
  difficulty: 'easy',
  description: 'Crée un programme qui affiche le produit de 3 × 4. La sortie attendue est 12.',
  starterCode: {},
  testCases: [
    { input: '', output: '12', hidden: false },
    { input: '', output: '12', hidden: true },
  ],
};

// Third: difference 10 - 3 = 7
const thirdChallenge = {
  title: 'Différence 10 − 3',
  slug: 'difference-10-3',
  difficulty: 'easy',
  description: 'Affiche la différence 10 − 3. La sortie attendue est 7.',
  starterCode: {},
  testCases: [
    { input: '', output: '7', hidden: false },
    { input: '', output: '7', hidden: true },
  ],
};

// Fourth: sum 20 + 22 = 44
const fourthChallenge = {
  title: 'Somme 20 + 22',
  slug: 'sum-20-22',
  difficulty: 'easy',
  description: 'Affiche la somme 20 + 22. La sortie attendue est 42.',
  starterCode: {},
  testCases: [
    { input: '', output: '42', hidden: false },
    { input: '', output: '42', hidden: true },
  ],
};

// Fifth: product 7 × 6 = 42
const fifthChallenge = {
  title: 'Produit 7 × 6',
  slug: 'product-7-6',
  difficulty: 'easy',
  description: 'Affiche le produit de 7 × 6. La sortie attendue est 42.',
  starterCode: {},
  testCases: [
    { input: '', output: '42', hidden: false },
    { input: '', output: '42', hidden: true },
  ],
};

// Sixth: double of 21 = 42
const sixthChallenge = {
  title: 'Double de 21',
  slug: 'double-21',
  difficulty: 'easy',
  description: 'Affiche le double de 21. La sortie attendue est 42.',
  starterCode: {},
  testCases: [
    { input: '', output: '42', hidden: false },
    { input: '', output: '42', hidden: true },
  ],
};

// Seventh: square of 9 = 81
const seventhChallenge = {
  title: 'Carré de 9',
  slug: 'square-9',
  difficulty: 'easy',
  description: 'Affiche le carré de 9. La sortie attendue est 81.',
  starterCode: {},
  testCases: [
    { input: '', output: '81', hidden: false },
    { input: '', output: '81', hidden: true },
  ],
};

// Eighth: cube of 3 = 27
const eighthChallenge = {
  title: 'Cube de 3',
  slug: 'cube-3',
  difficulty: 'easy',
  description: 'Affiche le cube de 3. La sortie attendue est 27.',
  starterCode: {},
  testCases: [
    { input: '', output: '27', hidden: false },
    { input: '', output: '27', hidden: true },
  ],
};

// Ninth: factorial of 5 = 120
const ninthChallenge = {
  title: 'Factorielle de 5',
  slug: 'factorial-5',
  difficulty: 'easy',
  description: 'Affiche la factorielle de 5. La sortie attendue est 120.',
  starterCode: {},
  testCases: [
    { input: '', output: '120', hidden: false },
    { input: '', output: '120', hidden: true },
  ],
};

// Tenth: sum 1..10 = 55
const tenthChallenge = {
  title: 'Somme de 1 à 10',
  slug: 'sum-1-10',
  difficulty: 'easy',
  description: 'Affiche la somme des nombres de 1 à 10. La sortie attendue est 55.',
  starterCode: {},
  testCases: [
    { input: '', output: '55', hidden: false },
    { input: '', output: '55', hidden: true },
  ],
};

const challenges = [
  {
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    starterCode: {
      javascript: 'function twoSum(nums, target){ /* your code */ }\nmodule.exports = twoSum;\n',
      python: 'def two_sum(nums, target):\n    pass\n',
    },
    testCases: [
      { input: JSON.stringify({ nums: [2,7,11,15], target: 9 }), output: '[0,1]', hidden: false },
      { input: JSON.stringify({ nums: [3,2,4], target: 6 }), output: '[1,2]', hidden: true },
    ],
  },
  {
    title: 'Reverse String',
    slug: 'reverse-string',
    difficulty: 'easy',
    description: 'Reverse a given string.',
    starterCode: {
      javascript: 'function solve(s){ return s.split(\'\').reverse().join(\'\'); }\nmodule.exports = solve;\n',
      python: 'def solve(s):\n    return s[::-1]\n',
    },
    testCases: [
      { input: 'hello', output: 'olleh', hidden: false },
      { input: 'CodeArena', output: 'aneraAedoC', hidden: true },
    ],
  },
  {
    title: 'Fibonacci',
    slug: 'fibonacci',
    difficulty: 'easy',
    description: 'Return nth Fibonacci number (0-indexed).',
    starterCode: { javascript: 'function fib(n){ /* */ }\nmodule.exports = fib;\n', python: 'def fib(n):\n    pass\n' },
    testCases: [ { input: '7', output: '13', hidden: false }, { input: '10', output: '55', hidden: true } ],
  },
  {
    title: 'Palindrome Number',
    slug: 'palindrome-number',
    difficulty: 'easy',
    description: 'Determine if an integer is a palindrome.',
    starterCode: { javascript: 'function isPal(x){ /* */ }\nmodule.exports = isPal;\n', python: 'def is_pal(x):\n    pass\n' },
    testCases: [ { input: '121', output: 'true', hidden: false }, { input: '-121', output: 'false', hidden: true } ],
  },
  {
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    difficulty: 'medium',
    description: 'Given a string of brackets determine if it is valid.',
    starterCode: { javascript: 'function valid(s){ /* */ }\nmodule.exports = valid;\n', python: 'def valid(s):\n    pass\n' },
    testCases: [ { input: '()[]{}', output: 'true', hidden: false }, { input: '(]', output: 'false', hidden: true } ],
  },
  {
    title: 'Merge Two Sorted Lists',
    slug: 'merge-two-lists',
    difficulty: 'medium',
    description: 'Merge two sorted arrays.',
    starterCode: { javascript: 'function merge(a,b){ /* */ }\nmodule.exports = merge;\n', python: 'def merge(a,b):\n    pass\n' },
    testCases: [ { input: JSON.stringify({ a:[1,2,4], b:[1,3,4] }), output: '[1,1,2,3,4,4]', hidden: false } ],
  },
  {
    title: 'Max Subarray',
    slug: 'max-subarray',
    difficulty: 'medium',
    description: 'Find contiguous subarray with maximum sum.',
    starterCode: { javascript: 'function maxSub(nums){ /* */ }\nmodule.exports = maxSub;\n', python: 'def max_sub(nums):\n    pass\n' },
    testCases: [ { input: '[-2,1,-3,4,-1,2,1,-5,4]', output: '6', hidden: false } ],
  },
  {
    title: 'Climbing Stairs',
    slug: 'climbing-stairs',
    difficulty: 'easy',
    description: 'Count ways to climb stairs.',
    starterCode: { javascript: 'function climb(n){ /* */ }\nmodule.exports = climb;\n', python: 'def climb(n):\n    pass\n' },
    testCases: [ { input: '2', output: '2', hidden: false }, { input: '3', output: '3', hidden: true } ],
  },
  {
    title: 'Unique Paths',
    slug: 'unique-paths',
    difficulty: 'medium',
    description: 'Grid DP unique paths.',
    starterCode: { javascript: 'function paths(m,n){ /* */ }\nmodule.exports = paths;\n', python: 'def paths(m,n):\n    pass\n' },
    testCases: [ { input: JSON.stringify({ m:3, n:7 }), output: '28', hidden: false } ],
  },
  {
    title: 'Longest Common Prefix',
    slug: 'longest-common-prefix',
    difficulty: 'easy',
    description: 'Find the longest common prefix string.',
    starterCode: {
      javascript:
`let input='';
process.stdin.on('data', d=> input += d);
process.stdin.on('end', () => {
  const arr = JSON.parse(input);
  if (!arr.length){ process.stdout.write(''); return; }
  let prefix = arr[0];
  for (let i=1;i<arr.length;i++){
    while(!arr[i].startsWith(prefix) && prefix){ prefix = prefix.slice(0,-1); }
    if (!prefix) break;
  }
  process.stdout.write(prefix);
});\n`,
      python:
`import sys, json\narr = json.loads(sys.stdin.read())\nif not arr:\n    sys.stdout.write('')\nelse:\n    prefix = arr[0]\n    for s in arr[1:]:\n        while not s.startswith(prefix) and prefix:\n            prefix = prefix[:-1]\n        if not prefix:\n            break\n    sys.stdout.write(prefix)\n`
    },
    testCases: [
      { input: '["flower","flow","flight"]', output: 'fl', hidden: false },
      { input: '["dog","racecar","car"]', output: '', hidden: true },
      { input: '["internet","internal","interval"]', output: 'inte', hidden: true }
    ],
  },
];

async function main(){
  await mongoose.connect(MONGO_URI);
  // Remove all existing challenges and keep only the single one
  await Challenge.deleteMany({});
  const simpleChallenges = [
    singleChallenge,
    secondChallenge,
    thirdChallenge,
    fourthChallenge,
    fifthChallenge,
    sixthChallenge,
    seventhChallenge,
    eighthChallenge,
    ninthChallenge,
    tenthChallenge,
  ];
  for (const c of simpleChallenges){
    await Challenge.updateOne(
      { slug: c.slug },
      { $set: c },
      { upsert: true }
    );
    console.log('Seeded challenge', c.slug);
  }
  await mongoose.disconnect();
  console.log('Done');
}

main().catch(e => { console.error(e); process.exit(1); });
