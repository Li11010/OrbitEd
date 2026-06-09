const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

// Try to find the first line of knowledgeDetails 
let kdStart = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('var knowledgeDetails={')) {
        kdStart = i;
        break;
    }
}
console.log('knowledgeDetails starts at line', kdStart + 1);

// Test: code before knowledgeDetails
let prefix = lines.slice(0, kdStart).join('\n');
try {
    new Function(prefix);
    console.log('Prefix (before knowledgeDetails): VALID');
} catch(e) {
    console.log('Prefix ERROR:', e.message);
}

// Test: prefix + knowledgeDetails closing
// Find where knowledgeDetails ends (search for final };)
let kdEnd = -1;
for (let i = kdStart; i < lines.length; i++) {
    // Look for a line that's just "};" or ends with "};" after the object
    if (/^\s*\};\s*$/.test(lines[i]) && i > kdStart + 100) {
        // Check if this could be the end of knowledgeDetails
        // Verify by checking the next few lines
        let nextLine = i + 1 < lines.length ? lines[i+1] : '';
        if (nextLine.includes('function') || nextLine.includes('var ') || 
            nextLine.includes('// =====') || nextLine.trim() === '') {
            kdEnd = i;
            break;
        }
    }
}
console.log('Potential knowledgeDetails end at line', kdEnd + 1);

// Now search within knowledgeDetails by splitting it
// Find all }, pairs within the object (property separators)
let depth = 0;
let badLines = [];
for (let i = kdStart; i <= (kdEnd || lines.length - 1); i++) {
    let line = lines[i];
    // Track blocks
    for (let j = 0; j < line.length; j++) {
        let ch = line[j];
        if (ch === '{') depth++;
        if (ch === '}') depth--;
    }
}

// Now try to find the real error by testing from both ends
// Test: wrap the whole knowledgeDetails in a function
let testCode = prefix + ';\nfunction test() {\nreturn ' + lines.slice(kdStart, kdEnd + 1).join('\n') + ';\n}\ntest();';
try {
    new Function(testCode);
    console.log('Full test: VALID');
} catch(e) {
    console.log('Full test ERROR:', e.message);
}

// Less aggressive: just try to parse the data part as a JS value
// Wrap in parentheses to make it an expression
let dataCode = '(' + lines.slice(kdStart, kdEnd + 1).join('\n') + ')';
try {
    // Can't use new Function directly, use eval on string
    eval(dataCode);
    console.log('Data block: VALID');
} catch(e) {
    console.log('Data block ERROR:', e.message);
    // Try to locate within the data
    let dlines = lines.slice(kdStart, kdEnd + 1);
    let lo = 0, hi = dlines.length;
    while (lo < hi - 1 && hi - lo > 1) {
        let mid = Math.floor((lo + hi) / 2);
        let test = '(' + dlines.slice(0, mid).join('\n') + ')';
        try { eval(test); lo = mid; } catch(e) { hi = mid; }
    }
    console.log('Data error around line', kdStart + hi + 1);
    if (hi < dlines.length) {
        console.log('Error line:', dlines[hi].substring(0, 200));
        for (let c = Math.max(0, hi-3); c <= Math.min(dlines.length-1, hi+3); c++) {
            console.log((c === hi ? '>>> ' : '    ') + 'D' + (c+1) + ': ' + dlines[c].substring(0, 150));
        }
    }
}