const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

for (let i = 96; i <= 110; i++) {
    let line = lines[i];
    console.log(`JS L${i+1} (${line.length} chars): state before processing unknown`);
    console.log(`  CONTENT: ${line.substring(0, 300)}`);
    console.log(`  BRACES:  { count=${(line.match(/\{/g)||[]).length}  } count=${(line.match(/\}/g)||[]).length}`);
    console.log('');
}