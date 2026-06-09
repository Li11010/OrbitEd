const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];

const lines = js.split('\n');

// Character-by-character scan tracking context
let braceDepth = 0;
let state = 'normal';
let escapeNext = false;

for (let lineNum = 0; lineNum < Math.min(lines.length, 220); lineNum++) {
    let line = lines[lineNum];
    let startDepth = braceDepth;
    
    for (let col = 0; col < line.length; col++) {
        let ch = line[col];
        
        if (state === 'string_single') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === "'") { state = 'normal'; }
            continue;
        }
        if (state === 'string_double') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === '"') { state = 'normal'; }
            continue;
        }
        if (state === 'template') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === '`') { state = 'normal'; continue; }
            if (ch === '$' && line[col+1] === '{') { braceDepth++; col++; continue; }
            continue;
        }
        if (state === 'comment_line') {
            continue;
        }
        if (state === 'comment_block') {
            if (ch === '*' && line[col+1] === '/') { state = 'normal'; col++; }
            continue;
        }
        
        // Normal state
        if (ch === "'") { state = 'string_single'; continue; }
        if (ch === '"') { state = 'string_double'; continue; }
        if (ch === '`') { state = 'template'; continue; }
        if (ch === '/' && line[col+1] === '/') { state = 'comment_line'; col++; continue; }
        if (ch === '/' && line[col+1] === '*') { state = 'comment_block'; col++; continue; }
        
        if (ch === '{') {
            braceDepth++;
        } else if (ch === '}') {
            braceDepth--;
            if (braceDepth < 0) {
                console.log(`DEPTH ERROR at line ${lineNum+1}, col ${col+1}: depth ${braceDepth}`);
                console.log(`  Start depth: ${startDepth}`);
                console.log(`  Line: ${line.substring(0, 200)}`);
                console.log(`  Context: "${line.substring(Math.max(0, col-30), Math.min(line.length, col+30))}"`);
                braceDepth = 0;
            }
        }
    }
    
    // Print depth at the end of specific lines
    if (lineNum < 40 || (lineNum >= 200 && lineNum <= 220)) {
        // Print if there are { or } in the line
        let hasBrace = line.indexOf('{') !== -1 || line.indexOf('}') !== -1;
        if (hasBrace) {
            console.log(`L${lineNum+1} depth=${braceDepth} | ${line.substring(0, 120)}...`);
        }
    }
}

console.log(`\nFinal depth after line 220: ${braceDepth}`);
console.log(`State: ${state}`);