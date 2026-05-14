// http 모듈(내장모듈)
//  - 로컬로 간단한 서버를 제작할 때 사용 -> 요즘에는 거의 사용 안함
//  - 요즘에는 Express, Nest 등의 프레임워크를 사용
//  * 서버를 제작할 때, 반드시 포트 번호를 지정(중복x)
//  * 서버를 생성할 때, 콜백함수에 매개변수가 2개 필요
//      - req(request): 사용자가 보낸 데이터가 담김(ip, data등)
//      - res(response): 서버가 사용자에게 보낼 데이터를 담는 공간
//      * 주의점: 이름은 자유롭게 적되, 순서는 반드시 지켜야 한다!
//  * 서버에서 코드 수정 시, 반드시 서버 종료 후 재시작 필요!
const http = require('http');

const server = http.createServer((req, res) => {
    console.log("내가 접속했어요!!");    
});

server.listen(3000,()=>{
    console.log("Server listening on port 3000");    
});
