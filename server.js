/**
 * Simple Node.js server for serving the KODAK Lenses Interactive Demo
 * This server serves static files and can be run with the portable Node.js installation
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

// Server configuration
const PORT = 3000;
const HOST = 'localhost';

// MIME types for different file extensions
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Create the server
const server = http.createServer((req, res) => {
    // Parse URL and decode it to handle spaces and special characters
    let filePath = decodeURIComponent(req.url);
    
    // Default to index.html for root path
    if (filePath === '/') {
        filePath = '/index.html';
    }
    
    // Build full file path
    const fullPath = path.join(__dirname, filePath);
    
    // Get file extension
    const extname = path.extname(filePath).toLowerCase();
    
    // Get content type based on file extension
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    // Read and serve the file
    fs.readFile(fullPath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // File not found
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>404 - File Not Found</title>
                        <style>
                            body {
                                font-family: Arial, sans-serif;
                                text-align: center;
                                padding: 50px;
                                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                                color: white;
                            }
                            h1 { font-size: 48px; margin-bottom: 20px; }
                            p { font-size: 18px; }
                            a { color: white; text-decoration: underline; }
                        </style>
                    </head>
                    <body>
                        <h1>404</h1>
                        <p>File not found: ${req.url}</p>
                        <p><a href="/">Return to Home</a></p>
                    </body>
                    </html>
                `);
            } else {
                // Server error
                res.writeHead(500);
                res.end(`Server Error: ${error.code}`);
            }
        } else {
            // Success - serve the file
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-cache' // Disable caching for development
            });
            res.end(content, 'utf-8');
        }
    });
});

// Start the server
server.listen(PORT, HOST, () => {
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                                                            ║');
    console.log('║     KODAK Lenses Interactive Demo Server                  ║');
    console.log('║                                                            ║');
    console.log('╠════════════════════════════════════════════════════════════╣');
    console.log('║                                                            ║');
    console.log(`║     Server running at: http://${HOST}:${PORT}/              ║`);
    console.log('║                                                            ║');
    console.log('║     Press Ctrl+C to stop the server                       ║');
    console.log('║                                                            ║');
    console.log('╠════════════════════════════════════════════════════════════╣');
    console.log('║                                                            ║');
    console.log('║     Keyboard shortcuts in the demo:                       ║');
    console.log('║     • G - Toggle grid overlay                             ║');
    console.log('║     • L - Switch lens type                                ║');
    console.log('║     • Arrow Up/Down - Change prescription                 ║');
    console.log('║                                                            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('Server logs:');
});

// Handle server errors
server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`\n❌ Error: Port ${PORT} is already in use.`);
        console.error('Please close any other servers running on this port or choose a different port.\n');
    } else {
        console.error('\n❌ Server error:', error.message);
    }
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down server gracefully...');
    server.close(() => {
        console.log('✅ Server closed successfully.\n');
        process.exit(0);
    });
});
