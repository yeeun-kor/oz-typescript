//배열
let nums: number[] = [1, 2, 3, 4, 5];
let strs: Array<String> = ["hello", "yeeun"];

nums.push(6);
nums.push(7);
// nums.push("8");
// nums[0] = "1";

// 객체
let monitor = {
  brand: "LG",
  price: 120,
};

// 옵셔널
// let user: {
//   id: number;
//   name: string;
//   age?: number; //age값을 받아도 되고 안받아도 되고 ~
// };

// user = {
//   id: 1234,
//   name: "yeeun",
// };

let apiConfig: {
  readonly clientKey: string;
  readonly url: string;
};

// 타입 별칭
type UserType = {
  id: string;
  name: string;
  age: number;
};

// 타입 별칭 사용
let user1: UserType = {
  id: "1",
  name: "yeeun",
  age: 28,
};

let user2: UserType = {
  id: "2",
  name: "junseo",
  age: 26,
};

type PayloadType = {
  timestamp: number;
  type: string;
  user: UserType & { isActive?: boolean; email: string[] };
};

const payload: PayloadType = {
  timestamp: 123456789,
  type: "payment",
  user: {
    id: "1",
    name: "yeeun",
    age: 28,
    // isActive: true,
    email: ["yeeun@naver.com", "yeeun@gmaiol.com"],
  },
};

// 함수
function addToCart(name: string, price: number, quantity: number = 10) {
  return console.log(`${name} ,${price}, ${quantity}`);
}
addToCart("iphone", 1500000); //iphone ,1500000 10
addToCart("laptop", 20000, 5); //laptop ,20000 5

// optional 함수 활용
function addToCart2(name: string, price: number, quantity?: number) {
  if (quantity) {
    return console.log(`${name} ,${price}, ${quantity}`);
  } else console.log("quantity가 비어있습니다!");
}
addToCart2("iphone", 1500000); //iphone ,1500000, undefined
addToCart2("laptop", 20000, 5); //laptop ,20000,5

// Contextual Typing
const numbers: number[] = [1, 2, 3, 4, 5];
const letter: string[] = ["a", "b", "c", "d"];

numbers.map((elm) => elm.toFixed());
letter.map((elm) => elm.toLowerCase());

// return
function addTwoValues(x: number, y: number): string {
  return `${x}+${y}`; //반환값이 string이니깐 , 리터럴타입으로 반환 시키기
}
function addTwoNumbers(x: number, y: number): number {
  return x + y; // 반환값이 number 타입이라 그대로 number 형태로
}

//두개의 합이 10인지 아닌지 판별하는 함수 -> return값은 판별이니깐 boolean타입
function isTen(x: number, y: number): boolean {
  return x + y === 10;
}

function printUserID(id: number | string) {
  console.log(id);
}
printUserID(1);
printUserID("123");

function proccessValue(value: number | string) {
  if (typeof value === "string") {
    return console.log(value.toUpperCase());
  }
  return console.log(value.toString().toUpperCase());
}

proccessValue("hello"); //HELLO
proccessValue("name0501"); //NAME0501
proccessValue(232); //

let mixedValues: (string | number | boolean)[] = [];
mixedValues.push("hello");
mixedValues.push(13);
mixedValues.push(true);

// 리터럴과 유니언 타입 사용
const toggle = (option: "on" | "off") => {
  return console.log(option);
};
toggle("on");
toggle("off");

// 타입별칭에 리터럴 설정
type Size = "xs" | "s" | "m" | "l" | "xl";

// 사이즈를 사용하는 변수
let tShirtSize: Size;

// 티셔츠 사이즈가 가질 수 있는 사이즈 값들은 위에 5개가 전부임
tShirtSize = "xs";
tShirtSize = "s";

function setSize(size: Size) {
  switch (size) {
    case "xs":
    case "s":
    case "m":
    case "l":
    case "xl":
  }
}

// HTTP 가 응답해주는 코드들의 종류
type SuccessCode = 200 | 201 | 202;
type ErrorCode = 500 | 501 | 503;

// 우리가 응답받은 코드는 위에 둘 중 하나!
let responseCode: SuccessCode | ErrorCode;
responseCode = 200; //200 정상처리
responseCode = 500; //500에 러!

interface Person {
  name: string;
  age: number;
}

interface Student extends Person {
  studentNumber: number;
}

const student: Student = {
  name: "yeeun",
  age: 28,
  studentNumber: 123,
};

interface User {
  readonly id: number; //읽기 전용
  name: string;
  isPrimium?: boolean;
  hello(message: string): string;
}

const user01: User = {
  id: 123,
  name: "yeeun",
  hello(message: string) {
    return `${message} ${this.name}`;
  },
};

user01.hello("hello");

let myTuple: [string, number, boolean];
myTuple = ["yeeun", 12, true];

function getUserInfo(): [string, number] {
  return ["jung", 123];
}

const [userName, userId] = getUserInfo();

type Flavr = string;
type Price = number;

// 아이스크림의 요소는 튜플타입을 가진다
type IceCream = [Flavr, Price];

// 변수에 저장
let choco: IceCream = ["엄마는외계인", 3400];

type Lat = number;
type Lng = number;

type Coord = [Lat, Lng];

let coords: Coord[] = [];

coords.push([12, 45]);
coords.push([34, -23]);
coords.push([-83, -93]);

for (const [Lat, Lng] of coords) {
  console.log(Lat, Lng);
}

enum PlayerStatus {
  Buffering, //0
  Playing, //1
  Paused, //2
  Seeking, //3
}

let currentPlayerStatus: PlayerStatus;
currentPlayerStatus = PlayerStatus.Buffering;
currentPlayerStatus = PlayerStatus.Playing;

//! 함수
function func(a: number, b: number) {
  return a + b;
}
