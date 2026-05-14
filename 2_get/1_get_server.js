// 목표: login.html에서 보낸 데이터를 서버에서 조회
// * 포인트: get방식의 조회 학습 -> url에 데이터가 담긴다!
const http = require('http');
// url 모듈: url로부터 데이터를 객체로 변환 -> get방식과 세트
const url = require('url');

http.createServer((req, res)=>{
    // get 방식으로 보낸 데이터 확인 -> req.url
    // 문제점: 넘어온 데이터가 string(문자열) -> 특정값 접근 힘듦
    // 해결책: 따로따로 접근할 수 있도록 문자열에서 객체로 변환 필요
    const data = url.parse(req.url,true).query;
    console.log(`안녕하세요 당신의 ID는 ${data.id}입니다.`);
    console.log(`당신의 PW는 ${data.pw}입니다.`);    
}).listen(3000, ()=>{
    console.log("Server ON!😎");    
})

/* 총정리!!
    1) get방식의 데이터 처리법
      - 특징: 데이터를 url에 담아 보낸다.
      - 클라이언트에서는 queryString의 방식으로 데이터를 전송
    2) 서버의 역할
      - 특징: 서버는 클라이언트가 보낸 데이터를 req에 저장.
      - 조회: req.url로 조회(queryString)
      - 주의점: url 데이터는 문자 형태의 데이터 -> 하나하나 접근 어려움
      - 해결책: url 모듈을 통해서 문자를 객체로 변환(parser)
      - 최종 사용법: 객체로 변환된 데이터는 .key로 각각의 값에 접근 가능
*/
