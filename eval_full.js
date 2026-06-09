const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');

try {
    new Function(js);
    console.log('PASSED');
} catch (e) {
    console.log('ERROR:', e.message);
    // Extract line and column from stack
    console.log('Stack:');
    const stackLines = e.stack ? e.stack.split('\n') : [];
    stackLines.forEach(l => console.log(l));
}