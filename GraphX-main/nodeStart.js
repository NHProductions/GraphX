import { createServer } from 'node:http';
import http from 'node:http'
import fs from 'node:fs/promises';
import path from 'node:path';
// the IP will be in the form of IP:Port, so something like 127.0.0.1:3000
const hostname = '127.0.0.1'; // Change this to whatever you want your server's hostname to be (the address you type in to get to the node server.)
const port = 3000;

// Creates the server via createServer() and collects graphing.js, index.html, and publicAPI.js into the following format:
/*
<head> . . . Header stuff that index.html uses . . . </head>
<body> 
<script>
. . . API functions . . .
. . . Graphing Backend . . .
</script>
<script> 
. . . Graphing frontend . . .
</script>
. . . Rest of index.html . . .
</body>
*/
const server = createServer(async (req, res) => {
    const html = await fs.readFile("./index.html");
    const graphingFunctions = await fs.readFile("./graphing.js");
    const APIFunctions = await fs.readFile("publicAPI.js");
    var content = `<script> ${APIFunctions+graphingFunctions}</script>`+html;
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8'});
    res.end(content);
    
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});