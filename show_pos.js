const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];

const pos = 35509;
const beforeLines = js.substring(0, pos).split('\n');
const lineNum = beforeLines.length;
const colNum = beforeLines[beforeLines.length-1].length;

console.log(`Position ${pos} = JS line ${lineNum}, col ${colNum+1}`);
console.log(`File line = ${405 + lineNum}`);

// Show surrounding lines
const lines = js.split('\n');
for (let i = Math.max(0, lineNum - 5); i < Math.min(lines.length, lineNum + 3); i++) {
    let marker = i === lineNum - 1 ? '>>> ' : '    ';
    let content = lines[i];
    if (content.length > 200) {
        // Show the area around colNum
        let start = Math.max(0, colNum - 50);
        let end = Math.min(content.length, colNum + 50);
        content = '...' + content.substring(start, end) + '...';
    }
    console.log(`${marker}JS${i+1} (file${405+i+1}): ${content}`);
}