// app.js -> Express의 핵심 파일 => 서버 생성, 업무 분배 등

// 1. express 버전으로 서버 생성
// * 앞으로는 서버에 관련된 모든 업무는 app 변수를 통해서 진행
const express = require('express');
const app = express();
// 정적인 파일을 public을 통해서 받아오도록 세팅
app.use(express.static('public'));

// 2. 서버를 생성(경로 지정)
// get, post -> 각각의 요청에 맞는 서버(경로) 제작 필요
// ("/경로", 실행 함수)
app.get('/', (req, res) => {
    // console.log("서버 생성 완료!");    
    // express에서는 writeHead + write + end => send로 사용
    // res.send("Hello Express!");

    // express로 파일 전송
    // res.sendFile('index.html');  // 절대 경로가 아니라서 사용 불가
    // res.sendFile('C:/Users/smhrd/Desktop/nodejs/4_express/1_basic/index.html');  // 정답이 아님

    // 문제점: 사용자의 환경마다 절대경로가 다르다.
    // 해결책: 바뀌는 절대경로를 컴퓨터(express)가 알아서 가져오도록 설정
    console.log(__dirname);
    res.sendFile(__dirname + '/index.html');
});


app.listen(3000, () => {
    console.log("Express Server linstening on port 3000");
});

