const express = require('express');
const app = express();
const PORT = 3000;
// 라우터 불러오기
const mainRouter = require('./routes/mainRouter');
const esportsRouter = require('./routes/esportsRouter')
// 미들웨어
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

app.use('/', mainRouter);
app.use('/esports', esportsRouter);

// app.get('/', (req, res) => {
//     res.sendFile(__dirname + '/public/main.html');
// });

// app.get('/baseball', (req, res) => {
//     res.sendFile(__dirname + '/public/baseball.html');
// });








app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});