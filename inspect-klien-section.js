const fs = require('fs');
const lines = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8').split('\n');

for (let i = 3914; i < Math.min(lines.length, 4160); i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
