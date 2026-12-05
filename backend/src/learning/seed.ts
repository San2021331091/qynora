import { DataSource } from 'typeorm';
import { Question, Topic } from './entities';

type Q = [prompt: string, options: string[], correct: number, hint: string, explanation: string, difficulty: number];

const TOPICS: { id: string; title: string; description: string; questions: Q[] }[] = [
  {
    id: 'fractions',
    title: 'Fractions',
    description: 'Add, simplify and multiply fractions.',
    questions: [
      ['What is 1/2 + 1/4?', ['1/6', '3/4', '2/6', '1/8'], 1, 'Make the denominators the same first.', '1/2 = 2/4, so 2/4 + 1/4 = 3/4.', 1],
      ['Which fraction is equivalent to 6/8?', ['2/3', '3/4', '4/5', '5/6'], 1, 'Divide the top and bottom by the same number.', 'Dividing 6 and 8 by 2 gives 3/4.', 2],
      ['What is 2/3 × 9/10?', ['3/5', '11/13', '2/5', '27/20'], 0, 'Multiply the numerators, multiply the denominators, then simplify.', '18/30 simplifies to 3/5.', 3],
    ],
  },
  {
    id: 'decimals',
    title: 'Decimals',
    description: 'Work with decimal places, multiplication and division.',
    questions: [
      ['What is 0.5 + 0.25?', ['0.30', '0.75', '0.80', '0.525'], 1, 'Line up the decimal points.', '0.50 + 0.25 = 0.75.', 1],
      ['What is 3.6 × 10?', ['0.36', '36', '360', '3.60'], 1, 'Multiplying by 10 moves the decimal point one place right.', '3.6 × 10 = 36.', 2],
      ['What is 4.2 ÷ 0.6?', ['0.7', '7', '70', '2.5'], 1, 'Multiply both numbers by 10 to remove the decimals.', '42 ÷ 6 = 7.', 3],
    ],
  },
  {
    id: 'percentages',
    title: 'Percentages',
    description: 'Find percentages, discounts and percentage change.',
    questions: [
      ['What is 50% of 80?', ['30', '40', '50', '25'], 1, '50% means half.', 'Half of 80 is 40.', 1],
      ['A 200 tk item is 15% off. How much is the discount?', ['15 tk', '20 tk', '30 tk', '170 tk'], 2, 'Find 10%, then 5%, and add them.', '10% = 20 tk and 5% = 10 tk, so the discount is 30 tk.', 2],
      ['A price rises from 80 to 100. What is the percentage increase?', ['20%', '25%', '80%', '125%'], 1, 'Divide the increase by the original price.', 'The increase is 20, and 20 ÷ 80 = 0.25, which is 25%.', 3],
    ],
  },
  {
    id: 'algebra-basics',
    title: 'Algebra basics',
    description: 'Substitute, simplify and expand expressions.',
    questions: [
      ['If x = 3, what is x + 5?', ['8', '15', '35', '2'], 0, 'Replace x with 3.', '3 + 5 = 8.', 1],
      ['Simplify 3x + 2x.', ['5x', '6x', '5x²', 'x'], 0, 'Add the coefficients of like terms.', '3x + 2x = 5x.', 2],
      ['Expand 2(x + 4).', ['2x + 4', '2x + 8', 'x + 8', '2x + 6'], 1, 'Multiply every term inside the bracket by 2.', '2 × x = 2x and 2 × 4 = 8.', 3],
    ],
  },
  {
    id: 'linear-equations',
    title: 'Linear equations',
    description: 'Solve one-variable equations step by step.',
    questions: [
      ['Solve x + 7 = 12.', ['x = 5', 'x = 19', 'x = 7', 'x = 4'], 0, 'Subtract 7 from both sides.', '12 − 7 = 5.', 1],
      ['Solve 3x = 18.', ['x = 15', 'x = 6', 'x = 21', 'x = 54'], 1, 'Divide both sides by 3.', '18 ÷ 3 = 6.', 2],
      ['Solve 2x + 3 = 11.', ['x = 4', 'x = 7', 'x = 5', 'x = 3'], 0, 'Subtract 3 first, then divide by 2.', '2x = 8, so x = 4.', 3],
    ],
  },
];

export async function seedContent(ds: DataSource) {
  const topics = ds.getRepository(Topic);
  if ((await topics.count()) > 0) return;
  const questions = ds.getRepository(Question);
  for (const [i, t] of TOPICS.entries()) {
    await topics.save(topics.create({ id: t.id, title: t.title, subject: 'Mathematics', description: t.description, order: i + 1 }));
    for (const [prompt, options, correctIndex, hint, explanation, difficulty] of t.questions) {
      await questions.save(questions.create({ topicId: t.id, prompt, options, correctIndex, hint, explanation, difficulty }));
    }
  }
}
