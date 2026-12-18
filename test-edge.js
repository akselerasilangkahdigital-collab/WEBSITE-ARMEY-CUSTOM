const { spawn } = require('child_process');
const http = require('http');

async function main() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const proc = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--no-first-run',
    '--no-default-browser-check',
    'https://www.armeycustom.com/event-sponsorship.html'
  ]);

  await new Promise(r => setTimeout(r, 3000));

  // Get WebSocket URL from http://127.0.0.1:9222/json
  http.get('http://127.0.0.1:9222/json', (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', async () => {
      const tabs = JSON.parse(data);
      console.log('Tabs:', tabs.map(t => ({ title: t.title, url: t.url, ws: t.webSocketDebuggerUrl })));
      const tab = tabs[0];
      if (!tab || !tab.webSocketDebuggerUrl) {
        proc.kill();
        return;
      }

      // Connect via WebSocket
      const WebSocket = require('stream'); // wait, do we have ws?
      // Let's use simple node script with chrome-devtools-frontend or fetch
      console.log('WS url:', tab.webSocketDebuggerUrl);
      proc.kill();
    });
  }).on('error', e => {
    console.error('Error connecting to Edge CDP:', e);
    proc.kill();
  });
}

main().catch(console.error);
