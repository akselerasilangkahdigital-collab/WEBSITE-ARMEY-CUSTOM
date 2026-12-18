const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

const start = content.indexOf('@keyframes mockupSlideLeft');
console.log(content.substring(start, start + 600));
