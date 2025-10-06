// Importar los módulos nativos de Node.js
const http = require('http');
const fs = require('fs');
const path = require('path');

// Definir el puerto
const PORT = 3000;

// Crear el servidor
const server = http.createServer((req, res) => {
  // Ruta base de tus archivos
  const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  
  // Determinar tipo de contenido
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  switch (ext) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
  }

  // Leer y servir el archivo
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Página no encontrada</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Error del servidor: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// Iniciar el servidor
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
