const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');
const lines = js.split('\n');
console.log('Total lines:', lines.length);

// Binary search: find which half has the error
function testChunk(startLine, endLine) {
    const chunk = lines.slice(startLine, endLine).join('\n');
    // Wrap in function to make valid
    const wrapped = '(function(){\n' + chunk + '\n})';
    try {
        new Function(wrapped);
        return true;
    } catch(e) {
        return false;
    }
}

// Quick test: find the failing line by binary search
let lo = 0, hi = lines.length - 1;
while (lo < hi) {
    // First test lo..hi to confirm error exists here
    if (testChunk(lo, hi + 1)) {
        console.log('Chunk', lo, '-', hi, 'is OK');
        break;
    }
    let mid = Math.floor((lo + hi) / 2);
    if (!testChunk(lo, mid + 1)) {
        hi = mid;
        console.log('Error in first half:', lo, '-', hi);
    } else {
        lo = mid + 1;
        console.log('Error in second half:', lo, '-', hi);
    }
}

console.log('Error around line', lo);
// Show surrounding lines
for (let i = Math.max(0, lo - 3); i <= Math.min(lines.length - 1, lo + 3); i++) {
    console.log('Line', i+1 + ':', lines[i].substring(0, 120));
}