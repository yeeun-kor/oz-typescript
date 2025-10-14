// Type-Alias 로 타입 정의
type StudentType = {
  name: string;
  age: number;
  isStudent?: boolean; //옵셔널임
  readonly residentId: number; //추가 변경은 안된다.
};

const student: StudentType = {
  name: "jane",
  age: 22,
  isStudent: true,
  residentId: 123123123,
};

// 중첩 객체
type Address = {
  street: string;
  city: string;
  country: string;
};
type Person = {
  name: string;
  age: number;
};

//! 인터섹션 타입 (좌변과 우변 모두 만족)
type PersondWithAddress = Person & {
  address: Address; //중첩객체
};
//PersondWithAddress 은 Person 객체와 address에는 Address 타입을 만족 해야한다.
const studentWithAddress: PersondWithAddress = {
  name: "yeeun",
  age: 20,
  address: {
    street: "Avenue",
    city: "suwon",
    country: "korea",
  },
};

function greet(name: string): string {
  return `Hello , ${name}`;
}

//화살표함수
// 타입선언
type logType = (message: string) => void;
const logMessage: logType = () => {};

//call signature
type Greeter = {
  (name: string): string;
  language: string;
};

const greeter: Greeter = (name) => {
  return `HELLO ${name}`;
};
greeter.language = "Korea";

type Todo = {
  title: string;
  completed: boolean;
};
//비동기 함수
const getTodos = async (): Promise<Todo[]> => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/3");
  const data = await response.json();
  return data;
};

getTodos().then((data) => console.log(data)); //데이터 체크하기

function Test(name: string) {
  return console.log(name);
}

Test("yeeun");

type StringMap = {
  [key: string]: string;
};

type User = {
  id: number;
  name: string;
};

//만약 id값이 number가 아니라 string으로 바뀌게 되면?
//얼마나 편하노 유지보수가 진짜 편하다.
function findUserById(users: User[], id: User["id"]) {
  return users.find((user) => user.id === id);
}
