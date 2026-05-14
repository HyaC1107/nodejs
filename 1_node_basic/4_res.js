const http = require('http');

http.createServer((req, res)=>{
    res.writeHead(200,{
        'Content-Type': 'text/html; charset=utf-8'
    });
    res.write(`
        <html>
            <body>
                <h1>ㅇ_ㅇ...?</h1>
            </body>
        </html>
    `);
    res.end();
}).listen(3000,()=>{
    console.log("Server is listening on port 3000"); 
});

// 현재 서버의 문제점 2가지!
//  1) 한글을 미지원
//      : 한글로 작성되었다는 정보를 알려준다!
//      : head에 해당 정보를 담아서 보내준다. 
//      : res.writeHead()로 작성, 무조건 res.write위에 있어야 한다!
//  2) 서버 로딩이 무한으로 진행
//      : 응답 종료가 필요!
//      : res.end()로 작성, 2번 사용금지!!