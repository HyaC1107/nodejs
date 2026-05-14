const express = require('express');
const app = express();
const PORT = 3000;
const path = require('path');
const db = require("./config/db");

const logger = require('./middlewares/logger');

const pageRouter = require('./routes/pageRouter');
const apiRouter = require('./routes/apiRouter');
const aiRouter = require('./routes/aiRouter');

/* 미들웨어 설정 */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use(logger);

// 미들웨어 전역 사용 방법
// 내가 생성한 미들웨어를 라우터 위쪽에 app.use를 통해서 적용하면
// 해당 미들웨어 하단의 모든 라우터에 미들웨어가 적용된다!

/* 라우터 설정 */
app.use('/', pageRouter);
app.use('/api', apiRouter);
app.use('/ai', aiRouter);

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});

/*
    Node.js <-> FastAPI 서버 연결하기
        1. 기존 학습 내용
          - node.js를 이용해서 RESTAPI 서버 구축
          - express.js를 기반으로 회원 CRUD 기능
          - 클라이언트(HTML)에서 fetch함수를 이용해서 node.js서버와 통신
        
        2. Node.js(express)와 FastAPI 연동
          1) 클라이언트(HTML) -> Node.js(express) -> FastAPI
             클라이언트는 Node.js 서버에 요청
             Node.js서버는 FastAPI서버에 요청
             FastAPI서버는 모델 추론 후 결과를 Node.js서버에 전달
             Node.js서버는 클라이언트에 결과 전달
          2) Node.js의 역할
             인증, 권한관리, 사용자 관리 등 API 서버 역할
             클라이언트(HMTL)의 요청을 FastAPI서버로 중계
          3) FastAPI의 역할
             AI모델 추론(YOLO 등)
             Node.js 서버의 요청을 처리하는 AI모델 서버의 역할
          4) 해당 구조의 장점
             Node.js서버는 인증, 권한 관리, 사용자 관리 등 API서버 역할에 집중
             FastAPI서버는 모델 추론에 집중
             클라이언트는 직접 모델 서버와 통신하지 않음으로써 보안 강화
             각 서버가 독립적으로 개발, 배포가 가능
             확장성이 용이(새로운 모델 서버 추가 가능)
          5) 주요개념
             Node.js서버는 FastAPI서버에 대한 클라이언트 역할 

*/