const path = require('path');
const fs = require('fs');

const erpModules = 'C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-custom-erp/node_modules';
const postcss = require(path.join(erpModules, 'postcss'));
const tailwindcss = require(path.join(erpModules, 'tailwindcss'));

const websiteDir = 'C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website';

const tailwindConfig = {
  content: [
    path.join(websiteDir, 'index.html'),
    path.join(websiteDir, 'js', '*.js'),
    path.join(websiteDir, 'data', '*.js'),
    path.join(websiteDir, 'css', '*.css')
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7c3aed',
          purpledark: '#5b21b6',
          purpledeep: '#4c1d95',
          indigo: '#4f46e5',
          dark: '#0f172a',
          amber: '#f59e0b',
          gold: '#d97706'
        }
      }
    }
  },
  corePlugins: {
    preflight: true
  }
};

const inputCss = `
@tailwind base;
@tailwind components;
@tailwind utilities;
`;

async function build() {
  console.log('Compiling Tailwind CSS statically...');
  const result = await postcss([
    tailwindcss(tailwindConfig)
  ]).process(inputCss, {
    from: undefined
  });

  const outPath = path.join(websiteDir, 'css', 'tailwind.min.css');
  fs.writeFileSync(outPath, result.css, 'utf8');
  console.log('Tailwind compiled successfully! Size:', (result.css.length / 1024).toFixed(1), 'KB');
}

build().catch(err => {
  console.error('Tailwind build error:', err);
});
