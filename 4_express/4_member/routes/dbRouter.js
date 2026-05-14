const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 회원가입
router.post('/register', (req, res)=>{
    const {id, pw, nick} = req.body;
    try{
        // 받아온 데이터를 DB에 추가
        // 1) DB 쿼리문(SQL) 작성
        // 2) 값이 필요한 경우, JS의 값 + SQL 합하기
        // 3) db객체를 통해서 쿼리문(SQL) 실행
        const sql = 'INSERT INTO TB_MEMBER (id, pw, nick) VALUES (?, ?, ?)';
        const params = [id, pw, nick];

        db.execute(sql, params, (err,result)=>{
            console.log(result);            
            if(result.affectedRows > 0){
                // 회원 가입 성공
                res.redirect('/');
            }else{
                // 회원 가입 실패
                res.redirect('/register');
            }
        });        
    } catch (e) {
        console.log(e);  
        res.status(500).json({success:false, error:'서버에러'});
    }
});
// 로그인
router.post('/login',(req,res)=>{
    const data = req.body;
    const sql = 'SELECT * FROM TB_MEMBER WHERE id = ? AND pw = ?';
    const params = [data.id, data.pw];

    db.execute(sql, params, (err, rows)=>{
        console.log(rows);        
        if(rows.length > 0){
            // 값이 존재한다! => 로그인 성공
            res.redirect('/');
        }else{
            // 값이 없다 => 로그인 실패
            res.redirect('/login');
        }
    })
});

// 회원정보 수정
router.post('/update',(req,res)=>{
    const data = req.body;
    const sql = 'UPDATE TB_MEMBER SET nick = ? WHERE id = ? AND pw = ?';
    const params = [ data.nick, data.id, data.pw];

    db.execute(sql, params, (err, result)=>{
        console.log(result);        
        if(result.affectedRows > 0){            
            res.redirect('/');
        }else{            
            res.redirect('/update');
        }
    });
});

// 회원탈퇴
router.post('/delete',(req,res)=>{
    const data = req.body;
    const sql = 'DELETE FROM TB_MEMBER WHERE id = ? AND pw = ?';
    const params = [data.id, data.pw];

    db.execute(sql, params, (err, result)=>{
        console.log(result);        
        if(result.affectedRows > 0){            
            res.redirect('/');
        }else{            
            res.redirect('/delete');
        }
    });
});


module.exports = router;