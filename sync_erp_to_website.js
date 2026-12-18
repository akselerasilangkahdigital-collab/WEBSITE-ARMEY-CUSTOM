const fs = require('fs');
const https = require('https');
const path = require('path');

const websiteDataFile = path.join(__dirname, 'data', 'website-data.js');

https.get('https://app.armeycustom.my.id/api/orders', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(body);
      const orders = json.data || (Array.isArray(json) ? json : []);
      console.log(`Fetched ${orders.length} orders from live ERP.`);

      // Baca website-data.js
      let content = fs.readFileSync(websiteDataFile, 'utf8');

      // Ambil SPK-202610-008-F6LP (Najwa)
      const najwa = orders.find(o => (o.spkNumber && o.spkNumber.includes('F6LP')) || (o.customerName && o.customerName.includes('Najwa')));
      if (najwa) {
        console.log('Najwa live status:', najwa.productionStatus);
        console.log('Najwa timestamps:', najwa.stageTimestamps);
      }

      // Bangun map spkOrders lengkap dari live ERP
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

      // Update spkOrders di dalam website-data.js
      const regex = /spkOrders:\s*\{[\s\S]*?\},?\s*\/\/\s*6\./;
      const newSpkOrdersCode = `spkOrders: ${JSON.stringify(spkOrdersMap, null, 2)},\n\n  // 6.`;

      if (regex.test(content)) {
        content = content.replace(regex, newSpkOrdersCode);
        fs.writeFileSync(websiteDataFile, content, 'utf8');
        console.log('✅ Berhasil update spkOrders di data/website-data.js!');
      } else {
        console.log('Regex match failed, trying alternative pattern...');
        const altRegex = /spkOrders:\s*\{[\s\S]*?\n  \}/;
        if (altRegex.test(content)) {
          content = content.replace(altRegex, `spkOrders: ${JSON.stringify(spkOrdersMap, null, 2)}`);
          fs.writeFileSync(websiteDataFile, content, 'utf8');
          console.log('✅ Berhasil update spkOrders (alt pattern)!');
        }
      }
    } catch (e) {
      console.error('Error syncing orders:', e);
    }
  });
}).on('error', console.error);
