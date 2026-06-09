const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const lines = html.split('\n');
const ln = 579; // line 580 (0-indexed = 579)
console.log('Line', ln+1, 'length:', lines[ln].length);
// Find the pairs= part
const idx = lines[ln].indexOf('pairs=');
if (idx >= 0) {
    const sub = lines[ln].substring(idx, idx + 60);
    console.log('pairs excerpt:');
    for (let i = 0; i < sub.length; i++) {
        console.log(i, sub.charCodeAt(i).toString(16), sub[i]);
    }
}