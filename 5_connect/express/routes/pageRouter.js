const express = require('express');
const router = express.Router();
const path = require('path');
const filePath = path.join(__dirname, '..', 'public');

// 메인 페이지
router.get('/', (req, res) => {
  res.sendFile(path.join(filePath, 'index.html'));
});

module.exports = router;
