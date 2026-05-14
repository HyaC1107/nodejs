const express = require('express');
const app = express();
const PORT = 3000;

/* 미들웨어(middleware)
    - 요청(req)과 응답(res) 사이에서 실행되는 함수
    - 공통된 작업을 처리하거나, 요청을 가공해서 다음 단계로 전달
    - next()를 호출해야만 다음 단계로 이동 가능
*/

// 미들 웨어 선언
// 요청 body 파서 (미들웨어)
//  - form data(x-www-form-urlencoded) 처리
app.use(express.urlencoded({ extended: true }));
//  - json 데이터 처리
app.use(express.json());
// 정적 파일 설정 (미들웨어)
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

// get방식 로그인
app.get('/login', (req, res) => {
    // console.log("/login 주소로 접근");    
    console.log(req.query);
    // express에서는 get방식의 데이터를 꺼낼 때 따로 변환이 필요없다.
    // req.query에서 get방식 데이터 조회 가능
    const data = req.query;
    if(data.id == 'user' && data.pw == '1234'){
        // 로그인 성공
        // sendFile의 문제점: 단순하게 파일만 바꿔치기 -> url은 그대로
        // 해결책: 사이트가 변할 때 url도 바꿔치기 -> redirect()
        // res.sendFile(__dirname + '/public/login_success.html')
        // redirect를 사용해서 파일을 전송 => 파일 경로가 그대로 노출!
        // 해결책: redirect 라우팅! => 보내줄 곳을 만들어야 한다!
        // res.redirect('login_success.html');
        res.redirect('/login-success');
        
    }else{
        // 로그인 실패
        // res.sendFile(__dirname + '/public/login_failed.html');
        res.redirect('/login-failed');
    }
});

// POST방식 로그인
app.post('/login', (req, res) => {
    // 최종 로그인 로직 추가
    const data = req.body;
    if(data.id == 'user' && data.pw == '1234'){
        res.redirect('/login-success');        
    }else{
        res.redirect('/login-failed');
    }
});

app.get('/login-success', (req, res) => {
    res.sendFile(__dirname + '/public/login_success.html');
});
app.get('/login-failed', (req, res) => {
    res.sendFile(__dirname + '/public/login_failed.html');
});


app.listen(PORT, () => {
  console.log(`Server on PORT ${PORT} 😎`);
});