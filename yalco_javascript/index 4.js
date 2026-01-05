// 1. 함수의 의미와 사용법

/*
- 반복될 수 있는 작업을 정의
- input을 받아 output을 반환하는 작업
*/

function add(a, b) {
  return a + b;
}

let a = 1, b = 3;
add(a, b);


function isOdd(num) { // is가 앞에 붙는 함수는, 해당 함수가 어떤 조건을 만족하는지 판단하는 함수
  return !!(num % 2); // 논리 연산자를 두 번 사용해서 값을 boolean으로 반환
  // 두 번 사용하는 이유: 0은 falsy이지만, 0을 boolean으로 반환하면 true가 되기 때문에, 두 번 사용해서 0을 false로 반환
}

let num = 12;
console.log(`${num}은(는) ${isOdd(num) ? "홀수" : "짝수"} 입니다.`); // isOdd(12)는 falsy이기 때문에, 짝수
