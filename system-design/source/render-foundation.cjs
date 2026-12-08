const fs = require('node:fs');
const { marked } = require('marked');
const text = fs.readFileSync(0, 'utf8')
  .replaceAll('../labs/', 'labs/')
  .replace(/```mermaid[\s\S]*?```/g, '');
process.stdout.write(marked.parse(text));
