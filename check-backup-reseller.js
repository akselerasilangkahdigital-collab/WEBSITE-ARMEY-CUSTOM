const fs = require('fs');
if (fs.existsSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html.bak-remove-sections')) {
  const content = fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/index.html.bak-remove-sections', 'utf8');
  console.log('Had reseller in backup?', content.includes('id="reseller"'));
} else {
  console.log('No backup file on disk');
}
