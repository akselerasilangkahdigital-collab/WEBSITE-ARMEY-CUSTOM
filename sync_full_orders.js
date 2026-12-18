const fs = require('fs');
const https = require('https');
const path = require('path');
const vm = require('vm');

const websiteDataFile = path.join(__dirname, 'data', 'website-data.js');

https.get('https://app.armeycustom.my.id/api/orders', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(body);
      const orders = json.data || (Array.isArray(json) ? json : []);
      console.log(`Fetched ${orders.length} orders from live ERP.`);

      let fileContent = fs.readFileSync(websiteDataFile, 'utf8');
      const sandbox = { window: {} };
      vm.createContext(sandbox);
      vm.runInContext(fileContent, sandbox);

      const config = sandbox.ARMEY_DATA_CONFIG || sandbox.window.ARMEY_DATA_CONFIG;
      if (!config) {
        throw new Error('ARMEY_DATA_CONFIG not found in sandbox');
      }

      const spkOrdersMap = {};
      orders.forEach(o => {
        const spkKey = o.spkNumber || o.id;
        if (!spkKey) return;

        const photos = (o.progressPhotos || o.productionPhotos || []).map(p => ({
          id: p.id || '',
          stage: p.stage || '',
          stageLabel: p.stageLabel || p.stage || 'Update Workshop',
          photoUrl: p.photoUrl || '',
          caption: p.caption || '',
          timestamp: p.timestamp || '',
          operatorName: p.operatorName || ''
        }));

        spkOrdersMap[spkKey] = {
          spkNumber: o.spkNumber,
          quotationNumber: o.quotationNumber || '',
          id: o.id,
          customerName: o.customerName,
          organization: o.organization || '',
          clientName: `${o.customerName}${o.organization ? ` (${o.organization})` : ''}`,
          productType: o.productType || o.projectName || 'Apparel Konveksi',
          fabricType: o.fabricType || 'Standar Pabrik',
          fabricColor: o.fabricColor || '',
          projectName: o.projectName || `${o.productType} - ${o.fabricType}`,
          category: o.category || 'Konveksi Apparel',
          itemDetails: o.itemDetails || `${o.fabricType || ''} | ${o.applicationType || 'Bordir/Sablon'}`,
          quantity: `${o.totalQty || o.quantity || 0} Pcs`,
          orderDate: o.orderDate || '',
          targetDate: o.targetDate || o.deadline || '',
          picWorkshop: o.picWorkshop || o.salesPerson || 'Rapi Adriansyah, S.Sos (Marketing)',
          currentStatusIndex: o.productionStatus === 'QC_PACKING' ? 6 : o.productionStatus === 'SEWING' ? 5 : o.productionStatus === 'APPLICATION' ? 4 : o.productionStatus === 'CUTTING' ? 3 : 2,
          statusText: o.currentDepartmentNotice || `Pesanan sedang tahap ${o.productionStatus}`,
          progressPercent: o.productionStatus === 'QC_PACKING' ? 88 : o.productionStatus === 'SEWING' ? 78 : o.productionStatus === 'APPLICATION' ? 65 : 52,
          courierInfo: o.courierInfo || o.shippingCourier || 'Ambil ke Kantor',
          destinationAddress: o.destinationAddress || '',
          productionStatus: o.productionStatus,
          currentDepartmentNotice: o.currentDepartmentNotice || '',
          stageTimestamps: o.stageTimestamps || {},
          mockupUrl: o.mockupUrl || '',
          itemMockupUrl: (o.items && o.items[0] && o.items[0].mockupUrl) ? o.items[0].mockupUrl : (o.mockupUrl || ''),
          photos: photos
        };
      });

      config.spkOrders = spkOrdersMap;

      const newContent = `/**
 * WEBSITE-DATA.JS - PUSAT DATA RESMI ARMEY CUSTOM
 * TERSINKRONISASI REAL-TIME DENGAN ARMEY PRO ERP CLOUD
 * Last Sync: ${new Date().toISOString()}
 */
const ARMEY_DATA_CONFIG = ${JSON.stringify(config, null, 2)};

if (typeof window !== 'undefined') {
  window.ARMEY_DATA_CONFIG = ARMEY_DATA_CONFIG;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ARMEY_DATA_CONFIG;
}
`;

      fs.writeFileSync(websiteDataFile, newContent, 'utf8');
      console.log('✅ BERHASIL SINKRONISASI TOTAL! File data/website-data.js ter-update.');

      const najwa = spkOrdersMap['SPK-202610-008-F6LP'];
      if (najwa) {
        console.log('Najwa synced successfully:');
        console.log('Status:', najwa.productionStatus);
        console.log('Photos:', najwa.photos.length);
        console.log('Timestamps:', Object.keys(najwa.stageTimestamps));
      }
    } catch (e) {
      console.error('Error during sync:', e);
    }
  });
}).on('error', console.error);
