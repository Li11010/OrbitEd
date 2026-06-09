const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

let state = 'normal';
let strChar = '';
let prev = 'normal';
let lineNum = 0;

for (let ln = 0; ln < lines.length; ln++) {
    let l = lines[ln];
    if (state === 'line_comment') state = 'normal';
    lineNum = ln + 1;
    
    for (let c = 0; c < l.length; c++) {
        let ch = l[c];
        
        if (state === 'string_single') {
            if (ch === '\\') { c++; continue; }
            if (ch === "'") { state = prev; }
            else if (ch === '\n') { state = prev; }
        } else if (state === 'string') {
            if (ch === '\\') { c++; continue; }
            if (ch === '"') { state = prev; }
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
            } else if (ch === '`') {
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
            }
        }
    }
    
    if (state === 'string_single' && prev === 'normal') {
        // Line ends inside a string - possible unescaped quote issue
        // Check if this line starts a string that doesn't close
        // This is normal for multiline strings
    }
}

// Now find all solution_c and solution_python lines and check them
let stringStartLine = 0;
state = 'normal';
prev = 'normal';

for (let ln = 0; ln < lines.length; ln++) {
    let l = lines[ln];
    if (state === 'line_comment') state = 'normal';
    
    for (let c = 0; c < l.length; c++) {
        let ch = l[c];
        
        if (state === 'string_single') {
            if (ch === '\\') { c++; continue; }
            if (ch === "'") { state = prev; }
        } else if (state === 'string') {
            if (ch === '\\') { c++; continue; }
            if (ch === '"') { state = prev; }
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
            if (ch === "'") {
                prev = state;
                state = 'string_single';
                stringStartLine = ln + 1;
            } else if (ch === '"') {
                prev = state;
                state = 'string';
            } else if (ch === '`') {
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
            }
        }
    }
}

console.log('Done checking. state=', state, 'prev=', prev);