const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '1234',
    database: 'nodejs'
});

db.getConnection((err, connection)=>{
    // early return pattern
    // 에러를 만났을 때 함수를 상단에서 조기 종료하는 패턴
    // 실제로는 if~else와 같은 효과
    if(err){
        console.log('db connection error', err.message);
        return;        
    }
    console.log('db connection success');
    connection.release();    
})

module.exports = db;