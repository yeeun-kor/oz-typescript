//배열
let nums = [1, 2, 3, 4, 5];
let strs = ["hello", "yeeun"];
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
let apiConfig;
// 타입 별칭 사용
let user1 = {
    id: "1",
    name: "yeeun",
    age: 28,
};
let user2 = {
    id: "2",
    name: "junseo",
    age: 26,
};
const payload = {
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
function addToCart(name, price, quantity = 10) {
    return console.log(`${name} ,${price}, ${quantity}`);
}
addToCart("iphone", 1500000); //iphone ,1500000 10
addToCart("laptop", 20000, 5); //laptop ,20000 5
// optional 함수 활용
function addToCart2(name, price, quantity) {
    if (quantity) {
        return console.log(`${name} ,${price}, ${quantity}`);
    }
    else
        console.log("quantity가 비어있습니다!");
}
addToCart2("iphone", 1500000); //iphone ,1500000, undefined
addToCart2("laptop", 20000, 5); //laptop ,20000,5
// Contextual Typing
const numbers = [1, 2, 3, 4, 5];
const letter = ["a", "b", "c", "d"];
numbers.map((elm) => elm.toFixed());
letter.map((elm) => elm.toLowerCase());
// return
function addTwoValues(x, y) {
    return `${x}+${y}`; //반환값이 string이니깐 , 리터럴타입으로 반환 시키기
}
function addTwoNumbers(x, y) {
    return x + y; // 반환값이 number 타입이라 그대로 number 형태로
}
//두개의 합이 10인지 아닌지 판별하는 함수 -> return값은 판별이니깐 boolean타입
function isTen(x, y) {
    return x + y === 10;
}
function printUserID(id) {
    console.log(id);
}
printUserID(1);
printUserID("123");
function proccessValue(value) {
    if (typeof value === "string") {
        return console.log(value.toUpperCase());
    }
    return console.log(value.toString().toUpperCase());
}
proccessValue("hello"); //HELLO
proccessValue("name0501"); //NAME0501
proccessValue(232); //
let mixedValues = [];
mixedValues.push("hello");
mixedValues.push(13);
mixedValues.push(true);
// 리터럴과 유니언 타입 사용
const toggle = (option) => {
    return console.log(option);
};
toggle("on");
toggle("off");
// 사이즈를 사용하는 변수
let tShirtSize;
// 티셔츠 사이즈가 가질 수 있는 사이즈 값들은 위에 5개가 전부임
tShirtSize = "xs";
tShirtSize = "s";
function setSize(size) {
    switch (size) {
        case "xs":
        case "s":
        case "m":
        case "l":
        case "xl":
    }
}
// 우리가 응답받은 코드는 위에 둘 중 하나!
let responseCode;
responseCode = 200; //200 정상처리
responseCode = 500; //500에 러!
const student = {
    name: "yeeun",
    age: 28,
    studentNumber: 123,
};
const user01 = {
    id: 123,
    name: "yeeun",
    hello(message) {
        return `${message} ${this.name}`;
    },
};
user01.hello("hello");
let myTuple;
myTuple = ["yeeun", 12, true];
function getUserInfo() {
    return ["jung", 123];
}
const [userName, userId] = getUserInfo();
// 변수에 저장
let choco = ["엄마는외계인", 3400];
let coords = [];
coords.push([12, 45]);
coords.push([34, -23]);
coords.push([-83, -93]);
for (const [Lat, Lng] of coords) {
    console.log(Lat, Lng);
}
var PlayerStatus;
(function (PlayerStatus) {
    PlayerStatus[PlayerStatus["Buffering"] = 0] = "Buffering";
    PlayerStatus[PlayerStatus["Playing"] = 1] = "Playing";
    PlayerStatus[PlayerStatus["Paused"] = 2] = "Paused";
    PlayerStatus[PlayerStatus["Seeking"] = 3] = "Seeking";
})(PlayerStatus || (PlayerStatus = {}));
let currentPlayerStatus;
currentPlayerStatus = PlayerStatus.Buffering;
currentPlayerStatus = PlayerStatus.Playing;
export {};
