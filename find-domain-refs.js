const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

const lines = content.split('\n');
lines.forEach((l, i) => {
  if (/armeycustom\.my\.id/i.test(l)) {
    console.log(`L${i+1}: ${l.trim().slice(0, 120)}`);
  }
});
