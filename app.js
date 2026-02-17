import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const server = http.createServer(async (req, res) => {
    let fileName = '';

    if (req.url === '/' || req.url === '/home') {
        fileName = 'home.html';
    } else if (req.url === '/contact') {
        fileName = 'contact.html';
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Сторінку не знайдено');
        return;
    }

    // ТУТ ЗМІНА: прибираємо 'pages', бо файли лежать поруч із app.js
    const filePath = path.join(__dirname, fileName);

    try {
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Помилка: файл ${fileName} не знайдено в папці з сервером`);
    }
});

server.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}/home`);
});