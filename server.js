const http = require('http');
const fs = require('fs');
const path = require('path');

const base = 'c:\\Users\\Administrator\\Desktop\\test';

const types = {
  '.html': 'text/html;charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

http.createServer((req, res) => {
  let url = req.url.split('?')[0];
  const fp = path.join(base, url === '/' ? 'preview.html' : decodeURIComponent(url));
  const ext = path.extname(fp);
  fs.readFile(fp, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found: ' + fp);
    } else {
      res.writeHead(200, {
        'Content-Type': types[ext] || 'application/octet-stream',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(data);
    }
  });
}).listen(8080, () => console.log('Server running on http://localhost:8080'));
