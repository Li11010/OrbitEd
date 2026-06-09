const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');
const lines = js.split('\n');

// Line 175 (0-indexed) = line 176 in editor
console.log('=== LINE 175 ===');
console.log(lines[174]);
console.log('');
console.log('=== LINE 176 ===');
console.log(lines[175]);
console.log('');
console.log('=== LINE 177 ===');
console.log(lines[176]);
console.log('');

// Check if line 175 single-quote string closes properly
// The line starts with ,solution_c:'...
const l = lines[174];
let inStr = false, escaped = false;
for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (escaped) { escaped = false; continue; }
    if (ch === '\\') { escaped = true; continue; }
    if (ch === "'" && inStr) {
        // Check if this is a property name context
        // solution_c:' opens the string, we need to find where it closes
        inStr = false;
        console.log('String closes at pos', i, 'char after:', l.substring(i, i+5));
    } else if (ch === "'" && !inStr) {
        inStr = true;
        console.log('String opens at pos', i, 'char before:', l.substring(Math.max(0,i-15), i));
    }
}
console.log('Line 175 inStr at end:', inStr);