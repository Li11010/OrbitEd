const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');

// Check around pos 30060-30075
console.log('Position 30056-30075:');
for (let i = 30056; i <= 30075; i++) {
    console.log(i, js.charCodeAt(i).toString(16), JSON.stringify(js[i]));
}

// Also check: is there a backslash before the quote at 30066?
console.log('\nChar at 30065:', JSON.stringify(js[30065]), 'code:', js.charCodeAt(30065).toString(16));
console.log('Char at 30066:', JSON.stringify(js[30066]), 'code:', js.charCodeAt(30066).toString(16));
console.log('Char at 30067:', JSON.stringify(js[30067]), 'code:', js.charCodeAt(30067).toString(16));

// Show surrounding context
console.log('\nContext:');
console.log(js.substring(30050, 30080));