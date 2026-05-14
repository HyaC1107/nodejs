const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 회원가입
// 1. url: /api/members
// 2. method: POST
router.post('/members',(req, res)=>{
    const data = req.body;
    const sql = 'INSERT INTO TB_MEMBER (id, pw, nick) VALUES (?,?,?)';
    const params = [data.id, data.pw, data.nick];

    db.execute(sql, params, (err, result)=>{
        // 에러 처리
        if (err) {
            // 에러 응답
            res.status(500).json({
                success: false,
                meesage: err.message
            });
            return;
        }
        if(result.affectedRows > 0){
            // 회원 가입 성공
            res.json({
                success: true,
                message: "회원가입 성공!"
            })
        }else{
            // 회원 가입 실패
            res.json({
                success: false,
                message: "회원가입 실패!"
            })
        }
    });
});
// 로그인
// 1. url: /api/login
// 2. method: POST
router.post('/login',(req, res)=>{
    const data = req.body;
    const sql = 'SELECT * FROM TB_MEMBER WHERE id = ? AND pw = ?';
    const params = [data.id, data.pw];

    db.execute(sql, params, (err, rows)=>{
        // 에러 처리
        if (err) {
            // 에러 응답
            res.status(500).json({
                success: false,
                meesage: err.message
            });
            return;
        }
        if(rows.length > 0){
            console.log(rows[0]);
            if(data.pw == rows[0].pw){
                res.json({
                    nick: rows[0].nick,
                    success: true,
                    message: "로그인 성공!"
                })
            }else{
                res.json({
                    success: false,
                    message: "로그인 실패!"
                })
            }
        }else{
            res.json({
                success: false,
                message: "로그인 실패!"
            })
        }
         
    });
});
// 회원정보 수정
// 1. url: /api/members
// 2. method: PATCH
router.patch('/members',(req, res)=>{
    const data = req.body;
    const sql = 'UPDATE TB_MEMBER SET nick = ? WHERE id = ? AND PW = ?';
    const params = [data.nick, data.id, data.pw];
    console.log(data);
    
    db.execute(sql, params, (err, result)=>{
        // 에러 처리
        if (err) {
            // 에러 응답
            res.status(500).json({
                success: false,
                meesage: err.message
            });
            return;
        }
        if(result.affectedRows > 0){
            res.json({
                success: true,
                message: "닉네임 변경 성공!"
            })
        }else{            
            res.json({
                success: false,
                message: "닉네임 변경 실패!"
            })
        }
    });
});
// 회원탈퇴
// 1. url: /api/members
// 2. method: DELETE
router.delete('/members',(req, res)=>{
    const data = req.body;
    const sql = 'DELETE FROM TB_MEMBER WHERE id = ? AND pw = ?';
    const params = [data.id, data.pw];

    db.execute(sql, params, (err, result)=>{
        // 에러 처리
        if (err) {
            // 에러 응답
            res.status(500).json({
                success: false,
                meesage: err.message
            });
            return;
        }
        if(result.affectedRows > 0){
            res.json({
                success: true,
                message: "탈퇴 성공!"
            })
        }else{            
            res.json({
                success: false,
                message: "탈퇴 실패!"
            })
        }
    });
});
module.exports = router;

/*
    REST API
     : 자원(Resource)을 주소(URL)로 표시하고 HTTP Method로 행위로 표현하는 API 규칙

     - 자원(Resource): 데이터의 단위(테이블 이름)를 의미, 명사형 작성, 복수형 작성
     - 행위(Action): 클라이언트가 서버의 자원에 대해 어떠한 작업을 요청했는지 의미(CRUD)
       Create   : POST
       Read     : GET
       Update   : PUT, PATCH
       Delete   : DELETE

    HTTP Status Code : 서버가 클라이언트에게 응답을 보내줄 때 사용하는 코드
     - 1xx : 정보 전달, 거의 사용하지 않음
     - 2xx : 요청이 정상적으로 성공
       200(OK) : 가장 일반적인 성공 응답
       201(Created) : 자원 생성 성공 응답
       204(No Contents) : 성공했으나 응답 보낼 내용이 없음
     - 3xx : Redirect
     - 4xx : 클라이언트 에러
       400(Bad Request) : 잘못된 값을 입력, 형식 오류
       401(Unauthorized) : 인증 실패
       403(Forbidden) : 권한 없음
       404(Not Found) : 자원 없음, 경로를 잘못씀
     - 5xx : 서버 에러
       500(Internal Server Error) : 일반적인 서버 에러(DB에러)
       502(Bad Gateway) : 게이트웨이/프록시 에러
       503(Service Unavailable) : 서비스 제공 안함, 서버 점검

*/