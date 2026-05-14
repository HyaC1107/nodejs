const express = require('express');
const router = express.Router();
const path = require('path');

// 라우터: 사용자가 보낸 요청에 관련된 업무를 담당하는 파일
// 주의점: 절대경로의 위치가 바뀜 -> 파일 호출에서 문제가 발생할 확률 높음
// 해결책: path.join을 사용한다.
router.get('/', (req, res) => {
    // console.log("메인 페이지");
    // 현재의 위치가 app.js와 달라져서 기존 방식 사용 불가능!
    // => 해결을 위해서 path모듈 사용
    res.sendFile(path.join(__dirname, '../public/main.html'));
});

router.get('/baseball', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/baseball.html'));    
});

router.get('/basketball', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/basketball.html'));
}); 

router.get('/soccer', (req, res) => {
    res.sendFile(path.join(__dirname,'../public/soccer.html'));
});


// 라우터를 만들면 반드시 exports해주기!
module.exports = router;

