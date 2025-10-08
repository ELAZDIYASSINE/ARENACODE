import mongoose from 'mongoose'
import 'dotenv/config'
import Quiz from './models/Quiz.js'

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codearena'

const quizzes = [
  {
    title: 'JS Basics #1',
    slug: 'js-basics-1',
    difficulty: 'easy',
    description: 'Predict the output of basic JavaScript snippets.',
    questions: [
      {
        language: 'javascript',
        snippet: `console.log(typeof null)`,
        choices: [
          { text: 'null' },
          { text: 'object' },
          { text: 'undefined' },
          { text: 'number' },
        ],
        answerIndex: 1,
        explanation: 'In JS, typeof null === "object" due to legacy reasons.'
      },
      {
        language: 'javascript',
        snippet: `let a = [1,2,3];
let b = a;
b.push(4);
console.log(a.length)`,
        choices: [ { text: '3' }, { text: '4' }, { text: 'Error' } ],
        answerIndex: 1,
        explanation: 'b references the same array as a; pushing affects both.'
      },
    ]
  },
  {
    title: 'Python Basics #1',
    slug: 'py-basics-1',
    difficulty: 'easy',
    description: 'Predict the output of basic Python snippets.',
    questions: [
      {
        language: 'python',
        snippet: `a = [[]]*3
a[0].append(1)
print(a)`,
        choices: [
          { text: '[[1], [], []]' },
          { text: '[[1], [1], [1]]' },
          { text: '[[1,1,1], [], []]' }
        ],
        answerIndex: 1,
        explanation: 'The inner list is the same object repeated; append appears in all.'
      },
      {
        language: 'python',
        snippet: `print(bool("False"))`,
        choices: [ { text: 'True' }, { text: 'False' } ],
        answerIndex: 0,
        explanation: 'Non-empty strings are truthy in Python.'
      }
    ]
  }
]

async function main(){
  await mongoose.connect(MONGO_URI)
  for (const q of quizzes){
    await Quiz.updateOne(
      { slug: q.slug },
      { $set: q },
      { upsert: true }
    )
    console.log('Upserted/Updated quiz', q.slug)
  }
  await mongoose.disconnect()
  console.log('Done')
}

main().catch(e => { console.error(e); process.exit(1) })
