const http = require('http');
const qs = require('querystring');

http.createServer((req,res)=>{
    // 1. post로 받아온 데이터는 buffer데이터(bytes)
    // body라는 공간에 담겨서 보내진다.
    // buffer 데이터를 string으로 변환
    let body = "";
    req.on("data",(data)=>{         
        body += data;
        console.log(body);  
    })
    // 2. string으로 변환된 데이터를 객체로 변환
    req.on("end",()=>{
        let data = qs.parse(body);
        console.log(data);        
    })
}).listen(3000,()=>{
    console.log("Server ON! port 3000 😎");    
})
/*
    GET vs POST
    1. GET 방식
      - 데이터를 url에 동반해서 보낸다.
      - 보안에 취약하다 -> 보안이 필요 없을 때 사용
      - 데이터의 처리: string -> object
      - 사용처: db에서 변화가 없을 때 -> 데이터의 조회
      - 보낼 수 있는 데이터의 양이 적다.
    
    2. POST 방식
      - 데이터를 body에 동반해서 보낸다.
      - 데이터가 숨어서 넘어간다 -> 보안에 조금 더 유리
      - 데이터 처리: buffer -> string -> object
      - 사용처: db에서 변화가 발생할 때 -> 데이터의 삽입, 갱신, 삭제  
*/