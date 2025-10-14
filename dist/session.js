const student = {
    name: "jane",
    age: 22,
    isStudent: true,
    residentId: 123123123,
};
//PersondWithAddress 은 Person 객체와 address에는 Address 타입을 만족 해야한다.
const studentWithAddress = {
    name: "yeeun",
    age: 20,
    address: {
        street: "Avenue",
        city: "suwon",
        country: "korea",
    },
};
function greet(name) {
    return `Hello , ${name}`;
}
const logMessage = () => { };
const greeter = (name) => {
    return `HELLO ${name}`;
};
greeter.language = "Korea";
//비동기 함수
const getTodos = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/3");
    const data = await response.json();
    return data;
};
getTodos().then((data) => console.log(data)); //데이터 체크하기
function Test(name) {
    return name;
}
Test("yeeun");
export {};
