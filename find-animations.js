const fs = require('fs');
const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html', 'utf8');

const styleMatch = content.match(/<style>([\s\S]*?)<\/style>/g);
if (styleMatch) {
  console.log(`Found ${styleMatch.length} style tags`);
  styleMatch.forEach((s, idx) => {
    if (s.includes('@keyframes') || s.includes('animation')) {
      console.log(`Style tag #${idx} has animations`);
      const lines = s.split('\n');
      lines.forEach(l => {
        if (l.includes('@keyframes') || l.includes('animation:')) {
          console.log('  ', l.trim());
        }
      });
    }
  });
}
