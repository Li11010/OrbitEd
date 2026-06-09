const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');
let depth = 0;
let state = 'normal';
let prev = 'normal';
let strChar = '';
const lines = js.split('\n');

for (let ln = 0; ln < 65; ln++) {
    if (state === 'line_comment') state = 'normal';
    let l = lines[ln];
    for (let c = 0; c < l.length; c++) {
        let ch = l[c];
        if (state === 'string') {
            if (ch === '\\') { c++; continue; }
            if (ch === strChar) { state = prev; }
        } else if (state === 'string_single') {
            if (ch === '\\') { c++; continue; }
            if (ch === "'") { state = prev; }
        } else if (state === 'template') {
            if (ch === '\\') { c++; continue; }
            if (ch === '`') { state = prev; }
        } else if (state === 'line_comment') {
            break;
        } else if (state === 'block_comment') {
            if (ch === '*' && c + 1 < l.length && l[c + 1] === '/') {
                state = prev;
                c++;
            }
        } else {
            if (ch === "'" && (c === 0 || l[c - 1] !== '\\')) {
                prev = state;
                state = 'string_single';
                strChar = "'";
            } else if (ch === '"' && (c === 0 || l[c - 1] !== '\\')) {
                prev = state;
                state = 'string';
                strChar = '"';
            } else if (ch === '`' && (c === 0 || l[c - 1] !== '\\')) {
                prev = state;
                state = 'template';
            } else if (ch === '/' && c + 1 < l.length && l[c + 1] === '/') {
                prev = state;
                state = 'line_comment';
                break;
            } else if (ch === '/' && c + 1 < l.length && l[c + 1] === '*') {
                prev = state;
                state = 'block_comment';
                c++;
            } else if (ch === '{') {
                depth++;
            } else if (ch === '}') {
                depth--;
                if (depth < 0) {
                    console.log('NEGATIVE at JS' + (ln + 1) + ' col' + (c + 1) + ': ' + l.substring(0, 150));
                    process.exit(1);
                }
            } else if (ch === '[') {
                depth++;
            } else if (ch === ']') {
                depth--;
                if (depth < 0) {
                    console.log('NEGATIVE at JS' + (ln + 1) + ' col' + (c + 1) + ': ' + l.substring(0, 150));
                    process.exit(1);
                }
            }
        }
    }
    if (ln < 70 || depth !== (ln > 0 ? 0 : 0)) {
        console.log('JS' + (ln + 1) + ': d=' + depth + ' s=' + state + ' | ' + lines[ln].substring(0, 80));
    }
}
console.log('Final:', depth);