const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');

let state = 'normal';
let prev = 'normal';
let stringStartPos = -1;
let stringStartLine = -1;

for (let i = 0; i < js.length; i++) {
    const ch = js[i];
    const next = i + 1 < js.length ? js[i + 1] : '';
    const line = js.substring(0, i).split('\n').length;
    
    if (state === 'string_single') {
        if (ch === '\\') { i++; continue; }
        if (ch === "'") {
            console.log('LINE', line, ': string closes at pos', i, 'near:', JSON.stringify(js.substring(Math.max(0,i-10), Math.min(js.length,i+10))));
            state = prev;
            continue;
        }
        if (ch === '\n') {
            console.log('LINE', line, ': UNTERMINATED! started at line', stringStartLine, 'pos', stringStartPos);
            console.log('  near:', JSON.stringify(js.substring(Math.max(0,i-20), Math.min(js.length,i+5))));
            process.exit(1);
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
            stringStartPos = i;
            stringStartLine = line;
            console.log('LINE', line, ': string opens at pos', i, ':', JSON.stringify(js.substring(Math.max(0,i-15), Math.min(js.length,i+20))));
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

console.log('Final state:', state);