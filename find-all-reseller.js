const fs = require('fs');
const path = require('path');

function searchDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git') {
        searchDir(fullPath);
      }
    } else if (entry.name.endsWith('.html') || entry.name.endsWith('.js')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n');
      lines.forEach((l, idx) => {
        if (/reseller/i.test(l)) {
          console.log(`${entry.name}:${idx + 1}: ${l.trim().slice(0, 100)}`);
        }
      });
    }
  }
}

searchDir('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website');
