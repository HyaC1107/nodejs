const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'nodejs',
    port: 3306
});

// DB 연결확인
db.getConnection((err, connection)=>{
    if(err){
        console.log("db connection error", err.message);
        return;        
    }
    console.log("db connection success");    
    connection.release(); // 풀에 반환
});

module.exports = db;

