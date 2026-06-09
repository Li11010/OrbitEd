const fs = require('fs');
const html = fs.readFileSync('knowledge.html', 'utf-8');

// Extract everything inside <script> ... </script>
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) {
    console.log('No <script> tag found!');
    process.exit(1);
}

const js = scriptMatch[1];

// Write to temp file for Node --check
fs.writeFileSync('_temp_check.js', js);

// Now do a quick bracket check specifically within practiceQuestions and keyPoints
const codeLines = js.split('\n');

// Also try to validate with new Function
try {
    new Function(js);
    console.log('VALID');
} catch(e) {
    console.log('ERROR:', e.message);
    // Find the error location
    const errMatch = e.message.match(/at position (\d+)/);
    if (!errMatch) {
        const stackLines = e.stack ? e.stack.split('\n') : [];
        for (const s of stackLines) console.log(s);
    }
}