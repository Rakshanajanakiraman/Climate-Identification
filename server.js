const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
    // Default to index.html
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);

    // Get file extension
    const ext = path.extname(filePath);

    // Read and serve the file
    fs.readFile(filePath, 'utf8', (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 - File Not Found</h1><p>Path: ' + req.url + '</p>');
            return;
        }

        let contentType = 'text/html';
        if (ext === '.css') contentType = 'text/css';
        if (ext === '.js') contentType = 'text/javascript';
        if (ext === '.json') contentType = 'application/json';
        if (ext === '.png') contentType = 'image/png';
        if (ext === '.jpg') contentType = 'image/jpeg';
        if (ext === '.gif') contentType = 'image/gif';
        if (ext === '.svg') contentType = 'image/svg+xml';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });
});

server.listen(PORT, HOST, () => {
    console.log(`
╔════════════════════════════════════════╗
║     🌾 AgroShield Server Started 🌾    ║
╚════════════════════════════════════════╝

✅ Server is running!

📍 Open your browser and go to:
   👉 http://localhost:${PORT}

📁 Serving files from:
   ${__dirname}

🛑 To stop the server:
   Press Ctrl + C

✨ Happy farming! 🌾
    `);
});
