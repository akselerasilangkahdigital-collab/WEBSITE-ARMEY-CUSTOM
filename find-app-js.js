const fs = require('fs');
const path = require('path');

function search(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules') search(p);
    else if (f.name === 'app.js') console.log('Found app.js at:', p);
  }
}
search('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website');
