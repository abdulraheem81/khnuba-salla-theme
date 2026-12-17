import fs from 'fs';
import path from 'path';

const requiredFiles = [
  'twilight.json',
  'src/views/layouts/master.twig',
  'src/views/pages/index.twig',
  'src/views/pages/cart.twig',
  'src/views/pages/page-single.twig',
  'src/assets/styles/app.css',
  'src/assets/js/app.js',
];

let hasError = false;
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(process.cwd(), file))) {
    console.error(`❌ Missing required file: ${file}`);
    hasError = true;
  }
}

try {
  JSON.parse(fs.readFileSync('twilight.json', 'utf8'));
  console.log('✅ twilight.json is valid JSON');
} catch (err) {
  console.error('❌ twilight.json is invalid JSON:', err.message);
  hasError = true;
}

if (hasError) process.exit(1);
console.log('✅ All theme structure checks passed!');
