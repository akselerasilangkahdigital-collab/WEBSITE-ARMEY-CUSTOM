/**
 * ARMEY CUSTOM - Real-Time Visitor Telemetry & Analytics Beacon
 * 100% Lightweight, Asynchronous, Zero-Lag
 * Terkoneksi Real-Time ke Dashboard Owner, Admin & Marketing ERP ARMEY
 */
(function() {
  'use strict';

  // 1. Dapatkan atau buat Unique Visitor ID permanen di browser
  var STORAGE_KEY_VID = 'armey_visitor_uid';
  var visitorId = '';
  try {
    visitorId = localStorage.getItem(STORAGE_KEY_VID);
    if (!visitorId) {
      visitorId = 'arm-' + Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 7);
      localStorage.setItem(STORAGE_KEY_VID, visitorId);
    }
  } catch (e) {
    visitorId = 'temp-' + Math.random().toString(36).substr(2, 9);
  }

  // 2. Deteksi Device & Screen
  var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  var isTablet = /iPad|Tablet/i.test(navigator.userAgent) || (isMobile && window.innerWidth >= 768);
  var deviceType = isTablet ? 'tablet' : (isMobile ? 'mobile' : 'desktop');

  // 3. Deteksi Referrer
  var referrer = document.referrer || '';

  // 4. Endpoint Collector ERP
  // Prioritaskan endpoint domain ERP aktif
  var COLLECTOR_URLS = [
    'https://app.armeycustom.my.id/api/analytics/track',
    'https://app.armeycustom.com/api/analytics/track',
    '/api/analytics/track'
  ];

  function sendTelemetry(isHeartbeat) {
    var fullPath = window.location.pathname + (window.location.search || '') + (window.location.hash || '');
    var payload = {
      visitorId: visitorId,
      path: fullPath,
      url: window.location.href,
      pageTitle: document.title || 'ARMEY CUSTOM - Official Website',
      referrer: referrer,
      device: deviceType,
      screen: window.innerWidth + 'x' + window.innerHeight,
      userAgent: navigator.userAgent || '',
      isHeartbeat: !!isHeartbeat,
      timestamp: Date.now()
    };

    var payloadJson = JSON.stringify(payload);

    // Kirim telemetri: Utamakan navigator.sendBeacon (zero-delay, non-blocking di background browser)
    if (navigator.sendBeacon) {
      try {
        var blob = new Blob([payloadJson], { type: 'text/plain' });
        if (navigator.sendBeacon(COLLECTOR_URLS[0], blob)) {
          return;
        }
      } catch (e) {}
    }

    if (window.fetch) {
      fetch(COLLECTOR_URLS[0], {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: payloadJson,
        mode: 'no-cors',
        keepalive: true
      }).catch(function() {});
    }
  }

  // Kirim event kunjungan langsung saat halaman dibuka (300ms)
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(sendTelemetry, 300);
  } else {
    window.addEventListener('DOMContentLoaded', function() {
      setTimeout(sendTelemetry, 300);
    });
  }

  // Heartbeat ping berkala setiap 60 detik jika pengunjung masih membaca / aktif di website
  setInterval(function() {
    if (!document.hidden) {
      sendTelemetry(true);
    }
  }, 60000);

  // Expose ke global jika perlu dipanggil saat user klik CTA penting (WhatsApp / Katalog)
  window.__armeyTrackEvent = function(eventName, extraData) {
    try {
      var eventPayload = JSON.stringify({
        visitorId: visitorId,
        path: (window.location.pathname + window.location.hash) + ' [' + eventName + ']',
        pageTitle: (document.title || '') + ' - ' + eventName,
        referrer: referrer,
        device: deviceType,
        extra: extraData,
        timestamp: Date.now()
      });
      if (window.fetch) {
        fetch(COLLECTOR_URLS[0], {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: eventPayload,
          mode: 'cors',
          keepalive: true
        }).catch(function() {});
      }
    } catch (e) {}
  };
})();
