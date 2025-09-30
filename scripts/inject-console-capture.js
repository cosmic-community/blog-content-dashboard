const fs = require('fs');
const path = require('path');

const script = fs.readFileSync(path.join(__dirname, '../public/dashboard-console-capture.js'), 'utf8');

function injectScript(htmlPath) {
  let html = fs.readFileSync(htmlPath, 'utf8');
  
  if (html.includes('dashboard-console-capture.js')) {
    console.log(`Skipping ${htmlPath} - script already present`);
    return;
  }
  
  const scriptTag = `<script>${script}</script>`;
  
  if (html.includes('</head>')) {
    html = html.replace('</head>', `${scriptTag}</head>`);
  } else if (html.includes('<body>')) {
    html = html.replace('<body>', `<body>${scriptTag}`);
  } else {
    console.log(`Skipping ${htmlPath} - no suitable injection point`);
    return;
  }
  
  fs.writeFileSync(htmlPath, html);
  console.log(`Injected script into ${htmlPath}`);
}

const outDir = path.join(__dirname, '../out');

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

if (fs.existsSync(outDir)) {
  walkDir(outDir);
  console.log('Console capture script injection complete');
} else {
  console.log('Out directory not found - skipping injection');
}