import { copyFileSync, writeFileSync, existsSync } from 'fs';

console.log('Copying static files...');

// Copy manifest
copyFileSync('manifest.json', 'dist/manifest.json');
console.log('✓ Copied manifest.json');

// Copy CSS
copyFileSync('content.css', 'dist/content.css');
console.log('✓ Copied content.css');

// Create popup.html
const popupHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>YouTube Outlier Filter</title>
  <style>
    body {
      width: 280px;
      padding: 16px;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="popup.js"></script>
</body>
</html>`;

writeFileSync('dist/popup.html', popupHtml);
console.log('✓ Created popup.html');

// Create placeholder icon
const createIcon = (size, outputPath) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="${size}" height="${size}" fill="#065fd4"/>
    <text x="50%" y="50%" font-family="Arial" font-size="${size * 0.4}" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">YO</text>
  </svg>`;
  writeFileSync(outputPath, svg);
};

const createIconPng = (size, outputPath) => {
  // For now, just create the SVG and note that user needs to create PNG icons
  createIcon(size, outputPath);
};

createIconPng(16, 'dist/icon16.png');
createIconPng(48, 'dist/icon48.png');
createIconPng(128, 'dist/icon128.png');

console.log('✓ Created placeholder icons (SVG format - replace with PNG for best results)');
console.log('\nBuild complete!');
console.log('\nTo load the extension:');
console.log('1. Open Chrome and go to chrome://extensions/');
console.log('2. Enable "Developer mode"');
console.log('3. Click "Load unpacked"');
console.log('4. Select the dist folder');
