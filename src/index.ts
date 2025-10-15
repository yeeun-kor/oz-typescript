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
//- 간단예제
// 동기 함수
const syncFn = () => {
  console.log("동기 작업");
};

// 비동기 함수 (호출시 then으로 체이닝 필요 , 결과값 확인)
const asyncFn = () => {
  return new Promise((resolve) => {
    resolve("비동기 작업 성공");
  });
};

//실행 함수
function main() {
  syncFn();
  asyncFn().then((val) => console.log(val));
  syncFn();
  syncFn();
}

main();
/* 호출 결과
동기 작업
동기 작업
동기 작업
비동기 작업 성공
 */

//- 제네릭 프로미스 (타입기대)
//비동기 함수 생성
const fetchData = (): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    //간단예시
    const success = false;
    if (success) {
      resolve("Data fetch success");
    } else {
      reject("Data fetch faild");
    }
  });
};

// fetchData()
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

//- async/await
async function doFetch() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

doFetch();

//- 기대하는 Promise타입 지정
interface TodoType {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const fetchTodo = async (api: string): Promise<TodoType> => {
  const res = await fetch(api);
  //통신오류발생
  if (!res.ok) {
    throw new Error(`네트워크 오류발생 : ${res.status}`);
  }
  const data = await res.json();
  return data;
};

const getTodo = async (api: string) => {
  try {
    //성공한 데이터 결과값 받기
    const data = await fetchTodo(api);
    console.log("받아온 Todo:", data);
    //받아온 TODO아이템들을 리액트 컴포넌트에서 활용하여 사용
  } catch (error: unknown) {
    //? 에러처리
    if (error instanceof Error) {
      console.error("Todo 불러오기 실패:", error.message);
    } else {
      console.error("알 수 없는 에러 발생:", error);
    }
  }
};
getTodo("https://jsonplaceholder.typicode.com/todos/3");
getTodo("https://jsonplaceholder.typicode.com/todos/4");
getTodo("https://jsonplaceholder.typicode.com/todos/5");

//- 유틸리타입 타입과 비동기 처리
type Config = Record<string, string>;

async function loadConfig(): Promise<Config> {
  const response = await fetch("/api/config");
  const configData: Config = await response.json();
  return configData;
}

async function fetchData2<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data = await response.json();
  return data as Promise<T>;
}
