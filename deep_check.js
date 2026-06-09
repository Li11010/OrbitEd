const fs = require('fs');
const js = fs.readFileSync('_temp_check.js', 'utf-8');
const lines = js.split('\n');
const l = lines[175]; // line 176 (0-index)
console.log('Length:', l.length);

// Check for unusual characters
for (let i = 0; i < l.length; i++) {
    const code = l.charCodeAt(i);
    if (code < 32 && code !== 9 && code !== 10 && code !== 13) {
        console.log('CTRL CHAR at pos', i, ':', code.toString(16));
    }
    if (code === 0x200b || code === 0x200c || code === 0x200d || code === 0x200e || code === 0x200f) {
        console.log('INVISIBLE at pos', i, ':', code.toString(16));
    }
    if (code === 0xfeff) {
        console.log('BOM at pos', i);
    }
}

// Now try to parse just this one line as JS
try {
    new Function(l);
    console.log('Line parses OK');
} catch(e) {
    console.log('Line ERROR:', e.message);
}

// Try the line CONTENT as JS (wrapping in quotes)
try {
    // Extract the string content
    const idx = l.indexOf("solution_python:'");
    if (idx >= 0) {
        const content = l.substring(idx + "solution_python:'".length);
        console.log('Content length:', content.length);
        // Try evaluating just the string
        try {
            const result = eval("'"+content);
            console.log('String eval OK, first 80:', typeof result === 'string' ? result.substring(0,80) : result);
        } catch(e2) {
            console.log('String eval ERROR:', e2.message);
        }
    }
} catch(e) {
    console.log('Wrapper ERROR:', e.message);
}