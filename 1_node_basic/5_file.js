const http = require("http");
const fs = require("fs").promises;

http.createServer(async(req, res)=>{
    // html 파일 응답
    const html = await fs.readFile("return.html");
    res.write(html);
    res.end();
}).listen(3000, ()=>{
    console.log("Server(Port:3000) 시작 ^~^");    
})