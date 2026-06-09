const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

for (let i = 54; i <= 65; i++) {
    let line = lines[i];
    let braces = (line.match(/\{/g)||[]).length + ' {' + ' ' + (line.match(/\}/g)||[]).length + ' }';
    console.log(`JS L${i+1}: ${braces} | ${line.substring(0, 200)}`);
}