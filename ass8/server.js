const http = require('http');

const server = http.createServer((req, res) => {

    // Allow CORS
    res.setHeader("Access-Control-Allow-Origin", "*");

    if (req.url === '/data') {

        res.writeHead(200, { 'Content-Type': 'text/plain' });

        res.end("Data received successfully using AJAX!");
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});