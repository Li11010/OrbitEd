const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');
const lines = js.split('\n');
const l = lines[175]; // line 176
console.log('Line 176 length:', l.length);

// Find pairs=
const idx = l.indexOf('pairs=');
if (idx >= 0) {
    // Print hex for chars around pairs=...\'
    const start = idx;
    const end = Math.min(idx + 50, l.length);
    for (let i = start; i < end; i++) {
        console.log(i.toString().padStart(3), l.charCodeAt(i).toString(16).padStart(4), l[i] === '\n' ? '\\n' : l[i]);
    }
}