const express = require('express');
const router = express.Router();
const path = require('path');
const FILE_PATH = path.join(__dirname,'../public');

router.get('/',(req,res)=>{
    res.sendFile(path.join(FILE_PATH, 'main.html'));    
});
// 회원가입 페이지
router.get('/register', (req,res)=>{
    res.sendFile(path.join(FILE_PATH, 'register.html'));
});
// 로그인 페이지
router.get('/login',(req,res)=>{
    res.sendFile(path.join(FILE_PATH, 'login.html'));    
});
// 회원정보 수정 페이지
router.get('/update',(req,res)=>{
    res.sendFile(path.join(FILE_PATH, 'update.html'));    
});
// 회원탈퇴 페이지
router.get('/delete',(req,res)=>{
    res.sendFile(path.join(FILE_PATH, 'delete.html'));    
});


module.exports = router;