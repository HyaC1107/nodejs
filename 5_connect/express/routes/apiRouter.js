const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 회원가입
router.post('/members', (req, res) => {
    const { id, pw, nick } = req.body;

    const sql = 'INSERT INTO TB_MEMBER (id, pw, nick) VALUES (?, ?, ?)';
    const params = [id, pw, nick];

    db.execute(sql, params, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows > 0) {
            // 회원 가입 성공
            res.json({
                success: true,
                message: "회원가입 성공!"
            });
        } else {
            // 회원 가입 실패
            res.json({
                success: false,
                message: "회원가입 실패..."
            });
        }
    });
});

// 로그인
router.post('/login', (req, res) => {
    const { id, pw } = req.body;

    const sql = 'SELECT * FROM TB_MEMBER WHERE id = ? AND pw = ?';
    const params = [id, pw];

    db.execute(sql, params, (err, rows) => {
        if (rows.length > 0) {
            // 로그인 성공
            res.json({
                success: true,
                message: "로그인 성공",
                user: { id: rows[0].id, nick: rows[0].nick }
            });
        } else {
            // 로그인 실패
            res.json({
                success: false,
                message: "로그인 실패"
            })
        }
    });
});

// 회원정보 수정
router.patch('/members', (req, res) => {
    const { id, pw, nick } = req.body;
    // console.log(req.headers);

    const sql = 'UPDATE TB_MEMBER SET nick = ? WHERE id = ? AND pw = ?';
    const params = [nick, id, pw];

    db.execute(sql, params, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows > 0) {
            // 업데이트 성공
            res.json({
                success: true,
                message: "회원정보 수정 완료"
            })
        } else {
            // 업데이트 실패
            res.json({
                success: false,
                message: "회원정보 수정 실패"
            });
        }
    });
});

module.exports = router;
