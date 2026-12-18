const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

const lines = content.split('\n');
lines.forEach((l, i) => {
  if (l.includes('id="modal-') || l.includes('id="spk-search-modal') || (l.includes('modal') && l.includes('<div id='))) {
    console.log(`L${i+1}: ${l.trim().slice(0, 120)}`);
  }
});
