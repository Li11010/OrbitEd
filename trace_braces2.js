const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];

const lines = js.split('\n');

let braceDepth = 0;
let state = 'normal';
let escapeNext = false;
let lastState = 'normal';

for (let lineNum = 0; lineNum < Math.min(lines.length, 220); lineNum++) {
    let line = lines[lineNum];
    let lineBraceDelta = 0;
    let errorOnLine = false;
    
    for (let col = 0; col < line.length; col++) {
        let ch = line[col];
        
        if (state === 'string_single') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === "'") { state = 'normal'; continue; }
            continue;
        }
        if (state === 'string_double') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === '"') { state = 'normal'; continue; }
            continue;
        }
        if (state === 'template') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === '`') { state = 'normal'; continue; }
            if (ch === '$' && line[col+1] === '{') { braceDepth++; lineBraceDelta++; col++; continue; }
            continue;
        }
        if (state === 'comment_line') {
            continue;
        }
        if (state === 'comment_block') {
            if (ch === '*' && line[col+1] === '/') { state = 'normal'; col++; }
            continue;
        }
        
        if (ch === "'") { state = 'string_single'; continue; }
        if (ch === '"') { state = 'string_double'; continue; }
        if (ch === '`') { state = 'template'; continue; }
        if (ch === '/' && line[col+1] === '/') { state = 'comment_line'; col++; continue; }
        if (ch === '/' && line[col+1] === '*') { state = 'comment_block'; col++; continue; }
        
        if (ch === '{') { braceDepth++; lineBraceDelta++; }
        else if (ch === '}') { 
            braceDepth--; 
            lineBraceDelta--;
            if (braceDepth < 0) {
                console.log(`*** NEGATIVE DEPTH at line ${lineNum+1}, col ${col+1} ***`);
                console.log(`  Previous state: ${lastState}, current state before error: ${state}`);
                console.log(`  braceDepth before line: ${braceDepth + 1}`);
                console.log(`  Line content: ${line.substring(0, 200)}`);
                console.log(`  Around char: "${line.substring(Math.max(0, col-40), Math.min(line.length, col+40))}"`);
                errorOnLine = true;
                // Don't reset - let's see the cascade
            }
        }
    }
    
    // End of line handling
    if (state === 'comment_line') {
        state = 'normal';
    }
    
    // Track lines where depth changes abnormally
    if (lineBraceDelta !== 0 || errorOnLine) {
        console.log(`L${lineNum+1}: delta=${lineBraceDelta}, finalDepth=${braceDepth}, endState=${state}, prevState=${lastState}`);
        if (state !== 'normal') {
            console.log(`  *** NON-NORMAL STATE: ${state} ***`);
        }
    }
    
    lastState = (errorOnLine) ? state : lastState;
}