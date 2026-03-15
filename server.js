const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const host = 'localhost';

const server = http.createServer((req, res) => {
    let url = req.url;
    let filePath = '';

    // Roteamento de Páginas HTML
    if (url === '/' || url === '/inicial') {
        filePath = './html/inicial.html';
        res.statusCode = 200;
    } else if (url === '/animais') {
        filePath = './html/animais.html';
        res.statusCode = 200;
    } else if (url === '/ciencia') {
        filePath = './html/ciencia.html';
        res.statusCode = 200;
    } 
    // Servir arquivos estáticos (CSS e Imagens)
    else {
        filePath = '.' + url;
    }

    // Descobrir a extensão para definir o Content-Type correto
    const extname = path.extname(filePath);
    let contentType = 'text/html';

    switch (extname) {
        case '.css': contentType = 'text/css'; break;
        case '.jpg': case '.jpeg': contentType = 'image/jpeg'; break;
        case '.png': contentType = 'image/png'; break;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (contentType === 'text/html') {
                fs.readFile('./html/404.html', (err404, data404) => {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(data404);
                });
            } else {
                res.writeHead(404);
                res.end();
            }
        } else {
            res.writeHead(res.statusCode || 200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
});

server.listen(port, host,()=>{
    console.log('Servidor está no ar!!!')
});
