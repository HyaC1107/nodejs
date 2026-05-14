const express = require('express');
const router = express.Router();
const path = require('path');

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'../public/esports.html'));
});

router.get('/lol', (req, res) => {
    res.sendFile(path.join(__dirname,'../public/lol.html'));
});

router.get('/valorant', (req, res) => {
    res.sendFile(path.join(__dirname,'../public/valorant.html'));
});

// 라우터를 만들면 반드시 exports해주기!
module.exports = router;

