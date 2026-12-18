const fs = require('fs');
const path = require('path');

function searchAll(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== '.git') {
      searchAll(p);
    } else if (f.name.endsWith('.html') || f.name.endsWith('.js') || f.name.endsWith('.json')) {
      const c = fs.readFileSync(p, 'utf8');
      if (c.includes('reseller-form') || c.includes('id="reseller"')) {
        console.log('Found in:', p);
      }
    }
  }
}

searchAll('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch');
