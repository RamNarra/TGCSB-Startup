const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3002;
const HTML_FILE = path.join(__dirname, "index.html");
const IMAGES_DIR = path.join(__dirname, "..", "old-angular");

const server = http.createServer((req, res) => {
  const url = req.url === "/" ? "/index.html" : req.url;

  if (url === "/index.html") {
    fs.readFile(HTML_FILE, (err, content) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal Server Error");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(content);
      }
    });
  } else if (
    url === "/internet.png" ||
    url === "/social.png" ||
    url === "/facebook.png" ||
    url === "/instagram.png"
  ) {
    const imgPath = path.join(IMAGES_DIR, url.substring(1));
    fs.readFile(imgPath, (err, content) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
      } else {
        res.writeHead(200, { "Content-Type": "image/png" });
        res.end(content);
      }
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`Original site server is running at http://localhost:${PORT}`);
});
