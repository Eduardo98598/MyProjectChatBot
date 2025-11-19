const http = require('http');
const fs = require('fs');
const path = require('path');
require('dotenv').config(); // Load environment variables from .env file

const hostname = 'mmdly.com';
const port = 3000;

const server = http.createServer((req, res) => {
  console.log(`Request for ${req.url} received.`);
  if (req.url === '/') {
    fs.readFile(path.join(__dirname, '/public/index.html'), (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Server Error');
      } else {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(data);
      }
    });
  } else if (req.url === '/chatbot.js') {
    fs.readFile(path.join(__dirname, '/public/chatbot.js'), (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Server Error');
      } else {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/javascript');
        res.end(data);
      }
    });
  } else if (req.url.startsWith('/env/')) {
    const variableName = req.url.substring(5); // Extract variable name from URL
    const variableValue = process.env[variableName];

    if (variableValue !== undefined) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain');
      res.end(variableValue);
    } else {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Variable not found');
    }
  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Not Found');
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});