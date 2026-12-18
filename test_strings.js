const fs = require('fs');

const buf = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/scratch-ig-sample.mp4');
const str = buf.toString('latin1');
const matches = str.match(/[\w\s]{4,30}/g) || [];
console.log('Strings in scratch-ig-sample:', matches.slice(0, 30));
