import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreInterviewAnswer, buildInterviewReport } from '../frontend/src/utils/interviewRubric.js';
import { createInterviewQuestions, getRoleQuestionSet } from '../frontend/src/services/interviewService.js';

test('role matching selects Java question bank', () => {
  assert.equal(getRoleQuestionSet('Java Developer').role, 'Java Developer');
  assert.match(getRoleQuestionSet('Java Developer').questions[0][1], /==/);
});

test('full mock creates HR, technical, follow-up and project questions', () => {
  const questions = createInterviewQuestions({ role: 'Java Developer', mode: 'Full mock', difficulty: 'Beginner' });
  assert.equal(questions.length, 5);
  assert.equal(questions[0].type, 'HR');
  assert.ok(questions.some(q => q.type === 'Technical'));
  assert.ok(questions.some(q => q.type === 'Follow-up'));
  assert.ok(questions.some(q => q.type === 'Project'));
});

test('mode and difficulty change question selection', () => {
  assert.equal(createInterviewQuestions({role:'Python Developer',mode:'HR'}).length, 2);
  assert.equal(createInterviewQuestions({role:'Python Developer',mode:'Technical',difficulty:'Advanced'}).length, 3);
  assert.match(createInterviewQuestions({role:'Python Developer',mode:'Technical',difficulty:'Advanced'})[0].question, /trade-offs/);
});

test('rubric awards points for structured answers with examples', () => {
  const strong = scoreInterviewAnswer({ answer: 'First, in my project I implemented the API using prepared statements because user input must remain data. For example, I tested valid and invalid inputs. Finally, the result was safer database access and clearer error handling.' });
  const weak = scoreInterviewAnswer({ answer: 'I know it.' });
  assert.ok(strong.score > weak.score);
  assert.equal(weak.score, 0);
  assert.equal(strong.criteria.reduce((n,c)=>n+c.weight,0),100);
});

test('report averages question scores and identifies improvement areas', () => {
  const report = buildInterviewReport([
    {assessment:{score:80,strengths:['Relevance','Explanation','Practical evidence','Structure and clarity']}},
    {assessment:{score:60,strengths:['Relevance','Practical evidence']}}
  ]);
  assert.equal(report.score,70);
  assert.ok(report.improvements.length > 0);
});
