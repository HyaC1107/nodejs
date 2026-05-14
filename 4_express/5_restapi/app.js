const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./config/db');
// 라우터 불러오기
const pageRouter = require('./routes/pageRouter');
const apiRouter = require('./routes/apiRouter');

// 미들웨어 설정
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static('public'));

// 라우터 연결
app.use('/',pageRouter);
app.use('/api',apiRouter);


// listen
app.listen(PORT,()=>{
    console.log(`SERVER ON! http://localhost:${PORT}`);    
})