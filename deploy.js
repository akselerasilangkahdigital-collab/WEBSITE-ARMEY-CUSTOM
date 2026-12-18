const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const ACCOUNT_ID = 'c8193de53a00ec7b6bdfb34e77f5feb6';
const PROJECT_NAME = 'armeycustom';

const srcDir = path.resolve(__dirname);
const deployDir = path.resolve(__dirname, '..', 'cloudflare-deploy');

console.log('🔄 Menyinkronkan file ke folder deploy (kecualikan file >25MB)...');

function copyFiltered(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(file => {
      copyFiltered(path.join(src, file), path.join(dest, file));
    });
  } else {
    // Jangan copy file .mov atau file > 25MB
    if (src.endsWith('.mov') || stat.size > 25 * 1024 * 1024) {
      return;
    }
    fs.copyFileSync(src, dest);
  }
}

// Sinkronkan aset web
['index.html', 'katalog.html', 'pemesanan.html', 'portofolio.html', 'cara-order.html', 'lacak-spk.html', 'kontak.html', 'event-sponsorship.html', 'favicon.ico', 'favicon.png', 'googlecc626b9007b2e658.html', 'robots.txt', 'sitemap.xml', 'css', 'js', 'data', 'images', 'audio', 'videos', 'models', '_headers', 'functions', 'docs'].forEach(item => {
  copyFiltered(path.join(srcDir, item), path.join(deployDir, item));
});

// Pastikan file .mov tidak ada di folder deploy
const movInDeploy = path.join(deployDir, 'videos', 'hero-armey.mov');
if (fs.existsSync(movInDeploy)) fs.unlinkSync(movInDeploy);

console.log('🚀 Menjalankan deploy otomatis ke Cloudflare Pages...');

try {
  const env = {
    ...process.env,
    CLOUDFLARE_API_TOKEN: API_TOKEN,
    CLOUDFLARE_ACCOUNT_ID: ACCOUNT_ID,
    NODE_OPTIONS: '--max-old-space-size=4096'
  };

  const output = execSync(`npx.cmd wrangler pages deploy "${deployDir}" --project-name ${PROJECT_NAME} --branch=main --commit-dirty=true`, {
    env,
    encoding: 'utf8',
    stdio: 'inherit',
    shell: true
  });

  console.log('✅ BERHASIL! Website www.armeycustom.com telah ter-update otomatis.');
} catch (err) {
  console.error('❌ Gagal deploy:', err.message);
  process.exit(1);
}
