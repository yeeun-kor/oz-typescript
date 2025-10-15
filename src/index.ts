//! 에러처리
//- 기본 사용법
// try {
//   function methodName(arguments) {
//     //여기서 에러 발생하면 throw new Error("somthing...")
//   }
// } catch (error) {
//   console.log(error.message);
// }finally{
//   //항상 실행
// }

//- 숫자가0보다 큰지 체크하는 함수 에러처리
function chechPositiveNumber(num: number) {
  if (num < 0) {
    throw new CustomError("number는 0보다 커야합니다.");
  }
  console.log(`${num}은 0보다 큽니다 ㅎㅎ`);
}

// try {
//   chechPositiveNumber(100);
//   chechPositiveNumber(-100);
// } catch (error: unknown) {
//   if (error instanceof Error) {
//     console.log(error.message);
//   }
// }

//- 커스텀 에러 클래스
class CustomError extends Error {
  constructor(message: string) {
    //기존Error 객체의 message인스턴스는 그대로 유지.
    super(message);

    //내가 만든 커스텀 에러 클래스의 이름을 바꿀 예정
    this.name = "0보다큰지 확인하는 에러";
  }
}

try {
  chechPositiveNumber(100);
  chechPositiveNumber(-100);
} catch (error) {
  if (error instanceof CustomError) {
    console.log(error.message, error.name);
  }
}
//! 비동기
