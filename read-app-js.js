const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/js/app.js', 'utf8');
const lines = content.split('\n');

console.log('Lines 2530-2580 of js/app.js:');
for (let i = 2530; i < Math.min(lines.length, 2580); i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}
