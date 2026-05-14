const http = require('http');
const url = require('url');
const fs = require('fs').promises;

http.createServer(async(req,res)=>{
    // 실습
    // 사용자가 로그인 페이지에서 id, pw를 서버에 전달
    // 서버는 사용자가 보낸 id가 "admin"이고, pw=1234일때 로그인 성공 페이지 응답
    // id, pw 둘 중에 하나라도 틀리면 로그인 실패 페이지 응답

    // 1. url로부터 data를 가져오는 방법(string -> object)
    const data = url.parse(req.url, true).query;

    // 2. async, await 사용해서 파일 읽기
    const successPage = await fs.readFile('login_success.html');
    const failedPage = await fs.readFile('login_failed.html');

    // 3. 조건문, &&
    if(data.id == 'admin' && data.pw == 1234){
        // 4. res.write사용해서 응답
        res.write(successPage);
    }else{
        res.write(failedPage);        
    }
    // 5. res.end 사용해서 응답 종료
    res.end();

}).listen(3000,()=>{
    console.log("Server ON! port 3000");    
})