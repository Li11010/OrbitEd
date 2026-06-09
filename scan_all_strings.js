const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');

let state = 'normal';
let prev = 'normal';
let errors = [];
let out = '';

for (let i = 0; i < js.length; i++) {
    const ch = js[i];
    const next = i + 1 < js.length ? js[i + 1] : '';
    const line = js.substring(0, i).split('\n').length;
    
    if (state === 'string_single') {
        if (ch === '\\') { i++; continue; }
        if (ch === "'") {
            state = prev;
            continue;
        }
        if (ch === '\n') {
            const lineStart = js.lastIndexOf('\n', i - 1) + 1;
            const lineText = js.substring(lineStart, i);
            const labelMatch = lineText.match(/(solution_[cp]|hint|desc):'/);
            errors.push(line + ': ' + (labelMatch ? labelMatch[1] : '?') + ' - ' + lineText.substring(0, 80));
            state = prev;
        }
    } else if (state === 'string_double') {
        if (ch === '\\') { i++; continue; }
        if (ch === '"') { state = prev; }
    } else if (state === 'template') {
        if (ch === '\\') { i++; continue; }
        if (ch === '`') { state = prev; }
    } else if (state === 'line_comment') {
        if (ch === '\n') { state = prev; }
    } else if (state === 'block_comment') {
        if (ch === '*' && next === '/') { i++; state = prev; }
    } else {
        if (ch === "'") {
            prev = state;
            state = 'string_single';
        } else if (ch === '"') {
            prev = state;
            state = 'string_double';
        } else if (ch === '`') {
            prev = state;
            state = 'template';
        } else if (ch === '/' && next === '/') {
            prev = state;
            state = 'line_comment';
            i++;
        } else if (ch === '/' && next === '*') {
            prev = state;
            state = 'block_comment';
            i++;
        }
    }
}

if (errors.length === 0) {
    out = 'ALL CLEAN - no unterminated strings\n';
} else {
    out = 'FOUND ' + errors.length + ' issues:\n' + errors.join('\n') + '\n';
}

fs.writeFileSync('scan_result.txt', out);
console.log('Results written to scan_result.txt');