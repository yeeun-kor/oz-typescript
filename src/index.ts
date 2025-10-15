import Dice from "./util/dice";

const message = {
  btn: "주사위 굴려라~!🎲",
  result: "결과는 ?!?!?!?!? : ",
};

function main() {
  //DOM 요소 추가
  const btn = document.createElement("button");
  const resultDiv = document.createElement("div");

  btn.innerText = message.btn;

  //버튼의 자식 요소로 결과div 속해주기.
  document.body.append(btn, resultDiv);

  //DICE 클래스의 인스턴스 만들기 (주사위 눈금6개로)
  const dice = new Dice(6);

  //버튼 클릭시 버튼아래에 주사위 결과값이 랜더링 되게 요소 설정
  btn.addEventListener("click", () => {
    resultDiv.innerText = `${message.result}${dice.roll()}`;
  });
}

main();
