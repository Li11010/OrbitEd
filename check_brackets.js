const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

// Extract JS from script tags
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) { console.log('No script found'); process.exit(1); }
const js = scriptMatch[1];

// Check bracket balance
let depth = 0;
let inStr = false, strChar = '';
let inComment = false, commentType = '';
let inTemplate = false;
const lines = js.split('\n');

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        const next = line[j+1] || '';
        
        if (inComment) {
            if (commentType === '//') break; // rest of line
            if (commentType === '/*' && ch === '*' && next === '/') {
                inComment = false; commentType = ''; j++;
            }
            continue;
        }
        
        if (inStr) {
            if (ch === '\\') { j++; continue; }
            if (ch === strChar) { inStr = false; strChar = ''; continue; }
            continue;
        }
        
        if (inTemplate) {
            if (ch === '\\') { j++; continue; }
            if (ch === '`') { inTemplate = false; }
            if (ch === '$' && next === '{') { depth++; } // template literal interpolation
            continue;
        }
        
        if (ch === '/' && next === '/') { inComment = true; commentType = '//'; j++; continue; }
        if (ch === '/' && next === '*') { inComment = true; commentType = '/*'; j++; continue; }
        
        if (ch === '"' || ch === "'") { inStr = true; strChar = ch; }
        if (ch === '`') { inTemplate = true; }
        
        if (ch === '{') depth++;
        if (ch === '}') {
            depth--;
            if (depth < 0) {
                console.log(`EXTRA closing brace at line ${i+1}, col ${j+1}:`);
                console.log(`  ${line.substring(0, 100)}`);
            }
        }
        if (ch === '(') depth++;
        if (ch === ')') {
            depth--;
            if (depth < 0) {
                console.log(`EXTRA closing paren at line ${i+1}, col ${j+1}:`);
                console.log(`  ${line.substring(0, 100)}`);
            }
        }
    }
}

console.log(`\nFinal depth: ${depth}`);
if (depth === 0) {
    console.log('Brackets are BALANCED!');
} else if (depth > 0) {
    console.log(`MISSING ${depth} closing bracket(s)`);
} else {
    console.log(`EXTRA ${-depth} closing bracket(s)`);
}

// Also check just braces separately
let braceDepth = 0;
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let inS = false, sC = '', inC = false, cT = '', inT = false;
    for (let j = 0; j < line.length; j++) {
        const ch = line[j], nx = line[j+1] || '';
        if (inC) {
            if (cT === '//') break;
            if (cT === '/*' && ch === '*' && nx === '/') { inC = false; cT = ''; j++; }
            continue;
        }
        if (inS) {
            if (ch === '\\') { j++; continue; }
            if (ch === sC) { inS = false; sC = ''; }
            continue;
        }
        if (inT) {
            if (ch === '\\') { j++; continue; }
            if (ch === '`') inT = false;
            if (ch === '$' && nx === '{') braceDepth++;
            continue;
        }
        if (ch === '/' && nx === '/') { inC = true; cT = '//'; j++; continue; }
        if (ch === '/' && nx === '*') { inC = true; cT = '/*'; j++; continue; }
        if (ch === '"' || ch === "'") { inS = true; sC = ch; }
        if (ch === '`') inT = true;
        if (ch === '{') braceDepth++;
        if (ch === '}') {
            braceDepth--;
            if (braceDepth < 0) {
                console.log(`EXTRA } at line ${i+1}: ${line.substring(0, 100)}`);
                braceDepth = 0;
            }
        }
    }
}
console.log(`Final brace depth: ${braceDepth}`);