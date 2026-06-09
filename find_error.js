const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const js = scriptMatch[1];
const lines = js.split('\n');

// Try to find the exact error position using acorn-style approach
// Let's try progressively larger parts
function tryParse(code) {
    try { new Function(code); return true; } catch(e) { return false; }
}

// Binary search for error position
let lo = 0, hi = lines.length;
while (lo < hi - 1) {
    let mid = Math.floor((lo + hi) / 2);
    if (tryParse(lines.slice(0, mid).join('\n'))) {
        lo = mid;
    } else {
        hi = mid;
    }
}
console.log('Binary search result: OK up to line', lo, ', fails at line', hi);

// Now search within the failing line to find column position
if (hi < lines.length) {
    console.log('Failing line:', lines[hi].substring(0, 200));
    
    // Check the context around this line
    for (let c = Math.max(0, hi-5); c <= Math.min(lines.length-1, hi+5); c++) {
        console.log((c === hi ? '>>> ' : '    ') + 'L' + (c+1) + ': ' + lines[c].substring(0, 150));
    }
    
    // Try to find column within the line
    const failLine = lines[hi];
    let lo2 = 0, hi2 = failLine.length;
    while (lo2 < hi2 - 1) {
        let mid = Math.floor((lo2 + hi2) / 2);
        let testCode = lines.slice(0, hi).join('\n') + '\n' + failLine.substring(0, mid);
        if (tryParse(testCode)) {
            lo2 = mid;
        } else {
            hi2 = mid;
        }
    }
    console.log('\nError at column', hi2, 'of line', hi);
    console.log('Around error:', failLine.substring(Math.max(0, hi2-30), Math.min(failLine.length, hi2+30)));
}