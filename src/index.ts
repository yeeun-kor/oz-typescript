//? 타입 심화
//! 고급 타입
//- 교차타입
type A = {
  name: string;
};

type B = {
  age: number;
};
type Person = A & B;

const person: Person = {
  name: "JungYeeun",
  age: 28,
};

// 회원 테이블 생성
type UserBase = {
  id: number;
};
type WithName = {
  name: string;
};
type WithEmail = {
  email: string;
};
type WithAge = {
  age: number;
};

type GuestUser = UserBase & WithName;
type User = UserBase & WithAge & WithEmail & WithName;

const gueset: GuestUser = {
  id: 1,
  name: "yeeun",
};

const user: User = {
  id: 123,
  name: "jung",
  age: 24,
  email: "test@email.com",
};

//- 조건부 타입
//1. Number타입인지 확인하는 로직
type IsNumber<T> = T extends number ? "Yes" : "No";
type Result01 = IsNumber<number>; // "Yes"반환

//2. json OR Text
type JsonOrText<T extends "json" | "text"> = T extends "json" ? object : string;
type JsonResponse = JsonOrText<"json">;
type TextResponse = JsonOrText<"text">;

//- keyOf 연산자
type MyObject = {
  a: string;
  b: number;
  c: boolean;
};

// MyObject 의 키 (a,b,c)를 union타입으로 추출함.
type Keys = keyof MyObject;
// "a"|"b"|"c"로 추출된다.

//제네릭으로 활용 가능
// key값을 인수로 넘기면 -> 그에 해당하는 value값 불러오는 함수
function getProp<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}
const obj = { x: 10, y: 30, z: 15 };
const value = getProp(obj, "z"); //15반환

//- 매핑타입
type Mapped<T> = {
  [P in keyof T]: T[P];
};

type OptionalType<T> = {
  //옵셔널로 타입 만듦
  [P in keyof T]?: T[P];
};
type ReadOnlyType<T> = {
  //readOnly 타입 만듦
  readonly [P in keyof T]: T[P];
};

type UserType = {
  id: number;
  name: string;
  age: number;
  email: string;
};

// UserType의 모든속성(id,name,age,email)이 선택적으로 변환 됨.
type OptionalUserType = OptionalType<UserType>;
// UserType의 모든속성(id,name,age,email)이 readOnly로 변환 됨.
type ReadOnlyUserType = ReadOnlyType<UserType>;
