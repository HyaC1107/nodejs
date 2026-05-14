// 내가 서버를 열어서 내 컴퓨터에 접속한 사람의 ip를 출력
const http = require('http');
const req_ip = require('request-ip')

http.createServer((req, res)=>{
    // 접속한 사람의 ip출력
    const ip = req_ip.getClientIp(req);
    console.log(ip);    
}).listen(3000,()=>{
    console.log("Server is listening on port 3000"); 
});