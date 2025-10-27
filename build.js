import { build } from 'vite';
import { copyFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';

// Build the extension
async function buildExtension() {
  // Build with Vite
  await build();
  
  // Copy static files
  copyFileSync('manifest.json', 'dist/manifest.json');
  copyFileSync('content.css', 'dist/content.css');
  
  // Update popup.html to use the built popup.js
  const popupHtml = `
<!DOCTYPE html>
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
 SOURCEHUNTER>
  <script src="popup.js"></script>
</body>
</html>
  `.trim();
  
  const fs = await import('fs');
  fs.writeFileSync('dist/popup.html', popupHtml);
  
  console.log('Build complete!');
}

buildExtension().catch(console.error);

