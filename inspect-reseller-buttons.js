const fs = require('fs');
const lines = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8').split('\n');

const lineNumbers = [347, 409, 444, 517, 626, 5821];
lineNumbers.forEach(ln => {
  console.log(`=== Around Line ${ln} ===`);
  for (let i = Math.max(0, ln - 3); i < Math.min(lines.length, ln + 4); i++) {
    console.log(`${i+1}: ${lines[i]}`);
  }
});
