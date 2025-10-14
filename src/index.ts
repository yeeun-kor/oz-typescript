//? DOM조작
// <a id="myLink" href="http://google.com"> google</a>

//- 1. DOM요소가 instance인지 확인
let link1 = document.getElementById("myLink");
if (link1 instanceof HTMLAnchorElement) {
  link1.href = "";
}

//- 2. DOM요소를 개발자가 타입 단언시켜.
let link2 = document.querySelector("#myLink") as HTMLAnchorElement;
link2.href = "";

//? 제네릭 DOM
const img = document.createElement("img");
img.src = "";

const anchor = document.createElement("a");
anchor.href = "";

//- dom선택
const div = document.querySelector("div");
const btns = document.querySelectorAll("button");
btns.forEach((btn) => {
  btn.click();
});

//- 이벤트 핸들링
//<div id="myDiv"></div>
const myDiv = document.getElementById("myDiv");
myDiv?.addEventListener("click", (e: Event) => {
  if (e instanceof MouseEvent) {
    const x = e.clientX;
    const y = e.clientY;
  }
  if (e instanceof KeyboardEvent) {
    console.log(e.code);
  }
});
