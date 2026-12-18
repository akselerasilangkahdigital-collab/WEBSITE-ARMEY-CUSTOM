const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

const m = content.match(/@keyframes mockupSlideLeft[\s\S]*?}/);
if (m) console.log(m[0]);
