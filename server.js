const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;

http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  const ficheiros = {
    '/':                  'VantageApp.html',
    '/VantageApp.html':   'VantageApp.html',
    '/VantageAdmin.html': 'VantageAdmin.html',
  };

  const ficheiro = ficheiros[url];

  if (!ficheiro) {
    res.writeHead(302, { Location: '/' });
    return res.end();
  }

  const filePath = path.join(__dirname, ficheiro);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Ficheiro nao encontrado');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log('Vantage Web a correr em http://localhost:' + PORT);
});
