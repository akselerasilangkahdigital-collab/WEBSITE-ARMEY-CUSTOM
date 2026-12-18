const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

function findMatches(pattern) {
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (pattern.test(line)) {
      console.log(`Line ${idx + 1}: ${line.trim().slice(0, 120)}`);
    }
  });
}

console.log('--- Search reseller form / handlers ---');
findMatches(/reseller/i);
