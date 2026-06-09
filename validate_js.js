const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

// Extract JS from script tags
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) { console.log('No script found'); process.exit(1); }
const js = scriptMatch[1];

// Try Function constructor approach
console.log('Trying Function constructor...');
try {
    new Function(js);
    console.log('OK - Function constructor passed');
} catch(e) {
    console.log('Function constructor FAILED:', e.message);
}

// Try vm.Script if available  
try {
    const vm = require('vm');
    const script = new vm.Script(js);
    console.log('OK - vm.Script passed');
} catch(e) {
    console.log('vm.Script FAILED:', e.message);
}

// Count actual braces
let openBraces = 0, closeBraces = 0;
for (let i = 0; i < js.length; i++) {
    if (js[i] === '{') openBraces++;
    if (js[i] === '}') closeBraces++;
}
console.log(`\nRaw brace count: { = ${openBraces}, } = ${closeBraces}`);
if (openBraces === closeBraces) {
    console.log('Braces are balanced!');
} else {
    console.log(`Braces UNBALANCED! Diff: ${openBraces - closeBraces}`);
}