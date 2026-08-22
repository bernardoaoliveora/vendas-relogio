const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

// Handler universal compatível com Vercel Serverless Function e Node HTTP
function handler(req, res) {
  let reqUrl = req.url.split('?')[0];
  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  }

  // Normaliza caminho e remove leading slash
  let cleanUrl = decodeURIComponent(reqUrl).replace(/^(\.\.[\/\\])+/, '').replace(/^\/+/, '');
  
  // Tenta localizar o arquivo relativo ao diretório atual ou __dirname
  let filePath = path.join(process.cwd(), cleanUrl);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(__dirname, cleanUrl);
  }

  // Se for diretório, busca index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Fallback para index.html na raiz caso não encontre
  if (!fs.existsSync(filePath)) {
    let fallbackPath = path.join(process.cwd(), 'index.html');
    if (!fs.existsSync(fallbackPath)) {
      fallbackPath = path.join(__dirname, 'index.html');
    }
    if (fs.existsSync(fallbackPath)) {
      filePath = fallbackPath;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404 - Página Não Encontrada</h1>');
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('500 Internal Server Error');
  }
}

// Inicia servidor HTTP caso executado localmente via "node server.js"
if (require.main === module || !process.env.VERCEL) {
  const server = http.createServer(handler);
  server.listen(PORT, () => {
    console.log(`\n=================================================`);
    console.log(`🚀 Servidor Titan Pro rodando com sucesso!`);
    console.log(`👉 Acesse no seu navegador: http://localhost:${PORT}`);
    console.log(`=================================================\n`);
  });
}

// Exporta o handler para a Vercel Serverless Function
module.exports = handler;
