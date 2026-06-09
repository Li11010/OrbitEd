var fs = require('fs');
var path = 'c:/Users/LiYaoLing/Desktop/梦开始的地方/knowledge_data_english.js';
var content = fs.readFileSync(path, 'utf8');
var lines = content.split('\n');

// Check each line for single-quoted strings with unescaped single quotes
for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    // Simple check: find text between single quotes that contains an unescaped single quote
    // Look for patterns like: '...XX's...' or '...I'll...' etc.
    var inSingleQuote = false;
    var singleStart = -1;
    for (var j = 0; j < line.length; j++) {
        var ch = line[j];
        var prev = j > 0 ? line[j-1] : '';
        
        if (ch === "'" && prev !== '\\') {
            if (inSingleQuote) {
                inSingleQuote = false;
            } else {
                inSingleQuote = true;
                singleStart = j;
            }
        }
    }
    
    // If we ended while still in a single-quoted string, there's a broken escape
    if (inSingleQuote) {
        console.log('Line ' + (i+1) + ': UNTERMINATED single-quoted string');
        console.log('  Content: ' + line.substring(0, 100));
    }
}

// Also look for specific patterns: contractions inside single-quoted strings
var patterns = ["'s ", "'s)", "'s.", "'ll", "'t ", "'t)", "'t.", "'ve", "'re", "'d "];
patterns.forEach(function(p) {
    var re = new RegExp(p.replace(/'/g, "'"), 'g');
    var match;
    var count = 0;
    // Find occurrences and check if they're inside single-quoted strings
    content.split('\n').forEach(function(line, idx) {
        var re2 = new RegExp(p.replace(/'/g, "'"), 'g');
        while ((match = re2.exec(line)) !== null) {
            // Check if this position is inside a single-quoted string
            var before = line.substring(0, match.index);
            var singleCount = (before.match(/(?<!\\)'/g) || []).length;
            if (singleCount % 2 === 1) {
                console.log('Line ' + (idx+1) + ': Unescaped ' + p + ' at col ' + match.index + ': ...' + line.substring(Math.max(0,match.index-30), match.index+30) + '...');
                count++;
            }
        }
    });
});
console.log('Done scanning');