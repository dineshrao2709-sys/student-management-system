/**
 * Simple HTTP Server for Student Management System
 * Run this script using Node.js to access the website from mobile devices
 * 
 * To run: node server.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { networkInterfaces } = require('os');

const PORT = 8000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

function getLocalIP() {
    const nets = networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return '127.0.0.1';
}

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    // Default to index.html
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${error.code}`, 'utf-8');
            }
        } else {
            res.writeHead(200, {
                'Content-Type': contentType,
                'Cache-Control': 'no-store, no-cache, must-revalidate',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(content, 'utf-8');
        }
    });
});

const localIP = getLocalIP();

server.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('Student Management System Server');
    console.log('='.repeat(60));
    console.log(`\nServer is running on:`);
    console.log(`  Local:   http://localhost:${PORT}`);
    console.log(`  Network: http://${localIP}:${PORT}`);
    console.log(`\nTo access from mobile device:`);
    console.log(`  1. Make sure your mobile is on the same Wi-Fi network`);
    console.log(`  2. Open Chrome on your mobile`);
    console.log(`  3. Type this URL: http://${localIP}:${PORT}`);
    console.log(`\nPress Ctrl+C to stop the server`);
    console.log('='.repeat(60));
    
    // Open in default browser
    const { exec } = require('child_process');
    const command = process.platform === 'win32' ? `start http://localhost:${PORT}` :
                    process.platform === 'darwin' ? `open http://localhost:${PORT}` :
                    `xdg-open http://localhost:${PORT}`;
    exec(command);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.log(`\nError: Port ${PORT} is already in use!`);
        console.log(`Please close other applications using port ${PORT} or change the PORT number`);
    } else {
        console.log(`\nError: ${e.message}`);
    }
    process.exit(1);
});
