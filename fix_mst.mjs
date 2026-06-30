import fs from 'fs';

const path = 'src/pages/AlgoMinimumSpanningTreesLessonPage.jsx';
let content = fs.readFileSync(path, 'utf8');

const oldSnippet = '\', "?" — the same question."],';
const newSnippet = '\', "?\\" — the same question."],';

if (!content.includes(oldSnippet)) {
  console.error('OLD SNIPPET NOT FOUND');
  process.exit(1);
}
content = content.replace(oldSnippet, newSnippet);
fs.writeFileSync(path, content, 'utf8');
console.log('Fixed successfully');
