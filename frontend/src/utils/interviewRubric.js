const WORDS = /\b\w+[+#.]*(?:[’'-]\w+)?\b/g;
const countWords = (value = '') => (String(value).match(WORDS) || []).length;
const has = (text, patterns) => patterns.some(pattern => pattern.test(text));

export function scoreInterviewAnswer({ answer = '', questionType = 'Technical', difficulty = 'Beginner' }) {
  const text = String(answer).trim();
  const lower = text.toLowerCase();
  const words = countWords(text);
  const criteria = [
    { name: 'Relevance', weight: 20, pass: words >= 12 && !/i don't know|no idea|not sure/i.test(lower), note: 'Answer the exact question before adding background.' },
    { name: 'Explanation', weight: 20, pass: words >= 30 && has(lower, [/because/, /therefore/, /this means/, /so that/, /the reason/]), note: 'Explain why your approach or concept works.' },
    { name: 'Practical evidence', weight: 25, pass: has(lower, [/for example/, /for instance/, /in my project/, /i built/, /i developed/, /i implemented/, /i tested/, /i worked/, /during my/, /such as/]), note: 'Add a specific project, code, task or real scenario.' },
    { name: 'Structure and clarity', weight: 20, pass: words >= 35 && words <= 180 && has(lower, [/first/, /then/, /finally/, /because/, /the result/, /situation/, /task/, /action/, /result/]), note: 'Organise the response into clear steps; STAR is useful for experience questions.' },
    { name: 'Completeness', weight: 15, pass: words >= (difficulty === 'Advanced' ? 65 : difficulty === 'Intermediate' ? 45 : 30) && (questionType !== 'Project' || has(lower, [/challenge/, /result/, /contribution/, /role/, /problem/])), note: 'Cover the important parts and finish with an outcome or takeaway.' }
  ];
  const earned = criteria.reduce((sum, item) => sum + (item.pass ? item.weight : 0), 0);
  const feedback = criteria.filter(item => !item.pass).map(item => item.note);
  if (words < 18) feedback.unshift('This answer is very short. Add enough detail to show your understanding.');
  if (words > 180) feedback.push('Consider making this more concise and leading with the main point.');
  return { score: earned, wordCount: words, criteria: criteria.map(({name,weight,pass}) => ({name,weight,earned:pass?weight:0})), feedback: [...new Set(feedback)], strengths: criteria.filter(item=>item.pass).map(item=>item.name) };
}

export function buildInterviewReport(transcript = []) {
  const total = transcript.length || 1;
  const score = Math.round(transcript.reduce((sum, item) => sum + (item.assessment?.score || 0), 0) / total);
  const allCriteria = ['Relevance','Explanation','Practical evidence','Structure and clarity','Completeness'];
  const strengths = allCriteria.filter(name => transcript.filter(item => item.assessment?.strengths?.includes(name)).length >= Math.ceil(total * .6));
  const improvements = allCriteria.filter(name => transcript.filter(item => !item.assessment?.strengths?.includes(name)).length >= Math.ceil(total * .4));
  return { score, summary: score >= 80 ? 'Strong practice performance. Keep answers specific and concise.' : score >= 55 ? 'A useful baseline. Strengthen explanations and support them with evidence.' : 'Use this attempt as a baseline. Practise structured answers and concrete examples.', strengths: strengths.length ? strengths : ['You completed the practice session.'], improvements: improvements.length ? improvements : ['Practise delivering answers naturally without memorising them.'] };
}
