const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];

// Character-by-character scan tracking context
let braceDepth = 0;
let state = 'normal'; // normal, string_single, string_double, template, comment_line, comment_block, regex
let strDelim = '';
let escapeNext = false;
let errors = [];

const lines = js.split('\n');
let lineNum = 0, colNum = 0;

for (let i = 0; i < js.length; i++) {
    let ch = js[i];
    
    // Track line/col
    if (ch === '\n') {
        lineNum++;
        colNum = 0;
        if (state === 'comment_line') {
            state = 'normal';
        }
        continue;
    }
    colNum++;
    
    if (state === 'string_single' || state === 'string_double') {
        if (escapeNext) { escapeNext = false; continue; }
        if (ch === '\\') { escapeNext = true; continue; }
        if ((state === 'string_single' && ch === "'") || (state === 'string_double' && ch === '"')) {
            state = 'normal';
        }
        continue;
    }
    
    if (state === 'template') {
        if (escapeNext) { escapeNext = false; continue; }
        if (ch === '\\') { escapeNext = true; continue; }
        if (ch === '`') { state = 'normal'; continue; }
        if (ch === '$' && js[i+1] === '{') { braceDepth++; i++; continue; }
        continue;
    }
    
    if (state === 'comment_line') {
        continue;
    }
    
    if (state === 'comment_block') {
        if (ch === '*' && js[i+1] === '/') { state = 'normal'; i++; }
        continue;
    }
    
    // Normal state
    if (ch === "'") { state = 'string_single'; continue; }
    if (ch === '"') { state = 'string_double'; continue; }
    if (ch === '`') { state = 'template'; continue; }
    if (ch === '/' && js[i+1] === '/') { state = 'comment_line'; i++; continue; }
    if (ch === '/' && js[i+1] === '*') { state = 'comment_block'; i++; continue; }
    
    if (ch === '{') {
        braceDepth++;
    } else if (ch === '}') {
        braceDepth--;
        if (braceDepth < 0) {
            errors.push({
                pos: i,
                line: lineNum + 1,
                col: colNum,
                msg: `EXTRA closing brace! Depth became ${braceDepth}`,
                context: js.substring(Math.max(0, i-80), Math.min(js.length, i+80))
            });
            braceDepth = 0;
        }
    }
}

console.log(`Scanned ${js.length} characters, ${lines.length} lines`);
console.log(`Final brace depth: ${braceDepth}`);
console.log(`Errors found: ${errors.length}`);

errors.forEach(e => {
    console.log(`\n=== Error at position ${e.pos} (line ${e.line}, col ${e.col}) ===`);
    console.log(e.msg);
    // Show file context
    let startLine = Math.max(0, e.line - 5);
    for (let l = startLine; l < Math.min(lines.length, e.line + 3); l++) {
        let marker = l === e.line - 1 ? '>>> ' : '    ';
        console.log(marker + 'L' + (l+1) + ': ' + lines[l].substring(0, 150));
    }
});