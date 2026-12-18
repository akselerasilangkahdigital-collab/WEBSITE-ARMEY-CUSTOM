const fs = require('fs');

// Check transcripts or scratch files
const dir = 'C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website';
for (const f of fs.readdirSync(dir)) {
  if (f.includes('bak') || f.includes('sticky') || f.includes('mobile')) {
    console.log('Found file:', f);
  }
}
