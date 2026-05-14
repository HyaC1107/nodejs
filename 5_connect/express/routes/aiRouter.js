const express = require('express');
const router = express.Router();
const db = require('../config/db');
const FormData = require('form-data');
const fetch = require('node-fetch');
const multer = require('multer'); // 파일확인
const upload = multer();  // multer 미들웨어 설정(메모리 저장소 사용)
const FASTAPI_BASE = "http://127.0.0.1:8000" // FastAPI 주소


// JSON 요청
router.post("/predict", upload.single("file"), (req,res)=>{
    // FormData 객체 생성
    // FastAPI에 파일 전송 시, multipart/form-data 사용
    // node.js 환경에서 form-data 모듈을 사용해서 FormData 객체 생성
    const formData = new FormData();
    formData.append("file", req.file.buffer,{
        filename: req.file.originalname,
        contentType: req.file.mimetype
    });

    // FastAPI 서버에 POST요청
    // fetch를 사용하여
    fetch(`${FASTAPI_BASE}/predict`,{
        method: "POST",
        headers: formData.getHeaders(),
        body: formData
    }).then((res)=>{
        return res.json();
    }).then((data)=>{
        console.log(data);       
        res.json({
            success: true,
            message: "FastAPI 처리 성공",
            data: data
        });
    }).catch((err)=>{
        console.log(err);        
        res.status(500).json({
            success:false,
            message: "FastAPI 연결 실패"
        });
    })
});

// 이미지 요청
router.post("/predict/image", upload.single("file"),(req,res)=>{
    // FormData 객체 생성
    // FastAPI에 파일 전송 시, multipart/form-data 사용
    // node.js 환경에서 form-data 모듈을 사용해서 FormData 객체 생성
    const formData = new FormData();
    formData.append("file", req.file.buffer,{
        filename: req.file.originalname,
        contentType: req.file.mimetype
    });

    // FastAPI 서버에 POST요청
    // fetch를 사용하여
    fetch(`${FASTAPI_BASE}/predict/image`,{
        method: "POST",
        headers: formData.getHeaders(),
        body: formData
    }).then((data)=>{
        console.log(res);
        // FastAPI에서 이미지 스트림을 받아다가 그대로 전송
        res.set("Content-Type","image/jpeg");
        data.body.pipe(res);
    }).catch((err)=>{
        console.log(err);        
        res.status(500).json({
            success:false,
            message: "FastAPI 연결 실패"
        });
    })
});


module.exports = router;