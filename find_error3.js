const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

// Find knowledgeDetails start
let kdStart = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('var knowledgeDetails={')) {
        kdStart = i;
        break;
    }
}

// Find the matching closing brace
// Line kdStart has "var knowledgeDetails={"
let objStart = lines[kdStart].indexOf('{');
let remaining = lines[kdStart].substring(objStart + 1);

// Build the full object content
let allLines = [remaining];
let braceDepth = 1;
let kdEnd = -1;
for (let i = kdStart + 1; i < lines.length; i++) {
    let line = lines[i];
    for (let j = 0; j < line.length; j++) {
        let ch = line[j];
        if (ch === '{') braceDepth++;
        if (ch === '}') braceDepth--;
        if (braceDepth === 0) {
            // We found the closing brace
            let content = line.substring(0, j + 1);
            allLines.push(content);
            kdEnd = i;
            break;
        }
    }
    if (braceDepth === 0) break;
    if (braceDepth > 0) allLines.push(line);
}

console.log('knowledgeDetails: lines', kdStart+1, 'to', kdEnd+1);
let objContent = allLines.join('\n');

// Try to parse the object literal as an expression
try {
    let result = eval('(' + objContent + ')');
    console.log('Object literal: VALID');
    console.log('Keys:', Object.keys(result).length);
} catch(e) {
    console.log('Object literal ERROR:', e.message);
    
    // Binary search within the object
    let objLines = objContent.split('\n');
    let lo = 0, hi = objLines.length;
    while (lo < hi - 1) {
        let mid = Math.floor((lo + hi) / 2);
        let test = '(' + objLines.slice(0, mid).join('\n') + ')';
        try { eval(test); lo = mid; } catch(e) { hi = mid; }
    }
    console.log('Error in object at line', hi);
    if (hi < objLines.length) {
        console.log('Problem line:', objLines[hi].substring(0, 200));
        for (let c = Math.max(0, hi-3); c <= Math.min(objLines.length-1, hi+3); c++) {
            console.log((c === hi ? '>>> ' : '    ') + 'O' + (c+1) + ': ' + objLines[c].substring(0, 150));
        }
    }
}