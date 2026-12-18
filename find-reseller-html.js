const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

function searchPhrase(p) {
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (new RegExp(p, 'i').test(l)) {
      console.log(`L${i+1}: ${l.trim().slice(0, 120)}`);
    }
  });
}

searchPhrase('reseller-form');
searchPhrase('modal-reseller');
searchPhrase('openReseller');
searchPhrase('app.armeycustom.my.id');
searchPhrase('id="reseller"');
