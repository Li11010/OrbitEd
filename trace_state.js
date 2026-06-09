const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

let braceDepth = 0;
let state = 'normal';
let escapeNext = false;

for (let lineNum = 0; lineNum <= 60; lineNum++) {
    let line = lines[lineNum];
    let lineBraceDelta = 0;
    let startState = state;
    let startDepth = braceDepth;
    
    for (let col = 0; col < line.length; col++) {
        let ch = line[col];
        
        if (state === 'string_single' || state === 'string_double') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if ((state === 'string_single' && ch === "'") || (state === 'string_double' && ch === '"')) { state = 'normal'; }
            continue;
        }
        if (state === 'template') {
            if (escapeNext) { escapeNext = false; continue; }
            if (ch === '\\') { escapeNext = true; continue; }
            if (ch === '`') { state = 'normal'; continue; }
            if (ch === '$' && line[col+1] === '{') { braceDepth++; lineBraceDelta++; col++; continue; }
            continue;
        }
        if (state === 'comment_line') continue;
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
        else if (ch === '}') { braceDepth--; lineBraceDelta--; }
    }
    
    if (state === 'comment_line') state = 'normal';
    
    if (lineNum >= 53 || state !== 'normal' || lineBraceDelta !== 0) {
        console.log(`L${lineNum+1}: startSt=${startState} endSt=${state} depth=${startDepth}->${braceDepth} delta=${lineBraceDelta} | ${line.substring(0, 150)}`);
    }
}