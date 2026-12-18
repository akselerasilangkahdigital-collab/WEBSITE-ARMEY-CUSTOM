const fs = require('fs');
const cat = JSON.parse(fs.readFileSync('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-custom-erp/generated_catalogs.json', 'utf8'));

const jsContent = `/**
 * KATALOG 50 BAHAN RESMI ARMEY CUSTOM
 * Tersinkronisasi Otomatis dengan ERP (app.armeycustom.my.id/katalog)
 */
const OFFICIAL_ERP_FABRICS = ${JSON.stringify(cat.fabric, null, 2)};

if (typeof window !== 'undefined') {
  window.OFFICIAL_ERP_FABRICS = OFFICIAL_ERP_FABRICS;
}
if (typeof module !== 'undefined') {
  module.exports = { OFFICIAL_ERP_FABRICS };
}
`;

fs.writeFileSync('data/fabric-catalog.js', jsContent, 'utf8');
console.log('Successfully wrote data/fabric-catalog.js with', cat.fabric.length, 'fabrics!');
