const fs = require('fs');
let content = fs.readFileSync('js/prompts.js', 'utf-8');
const lines = content.split('\n');
// Fix lines 3013-3026 (0-indexed: 3012-3025) - escape ${...} in template literal
for (let i = 3012; i <= 3025; i++) {
    if (i < lines.length) {
        // Only escape ${ that are not already escaped (not preceded by \)
        // and not ${...} JS template expressions that are meant to be template-embedded
        lines[i] = lines[i].replace(/(?<!\\)\$\{/g, '\\${');
    }
}
fs.writeFileSync('js/prompts.js', lines.join('\n'));
console.log('Fixed Shell variable escaping in linux_vars prompt');