// import { add } from "./1_add_module.js";
const {add} = require("./1_add_module");
console.log(add);

// 모듈: 필요한 기능별로 모아둔 코드 조각(퍼즐) -> 라이브러리
/* 모듈 3가지
    1. 내장 모듈: 기본적으로 nodejs에 설치된 모듈
    2. 사용자 정의 모듈: 내가 직접 만든 모듈
    3. 외장 모듈: 다른 사람들이 만들어 놓은 모듈 -> 설치 필요
*/

// 모듈의 사용: require를 이용해서 모듈을 불러온다.
//  => CommonJS 방식

// 자주 쓰는 터미널 명령어
// 1) 파일 조회: ls, dir
// 2) 경로 변경: cd 경로 / cd.. (상위폴더로 이동)