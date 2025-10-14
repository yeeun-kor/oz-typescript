## 1️⃣ DOM

### DOM이란?

문서 객체 모델 이며 → `HTML` 요소에 **직접 접근하기** 위해 타입스크립는 이 `HTML` 요소의 타입 지정 해줘야한다.

안그러면 **타입스크립트는 몰러 !** HTML 요소가 어떤건지 몰러 ㅎ

### 타입스크립트의 DOM이란?

기본적으로 타입스크립트는 자바스크립트의 상위집합

→ 그래서 **자바스크립트가 제공하는 DOM API** 그대로 사용 가능

타입스크립트에선 DOM 요소를 `HTMLElement` 라는 인터페이스에 포함 되어 있다.

### 기본 예시

```html
<a id="myLink" href="http://google.com"> google</a>
```

위와 같은 html 요소가 있다고 하자

타입스크립트에선 이 a 태그를 어떻게 접근 할까?

```tsx
let link1 = document.getElementById("myLink");
let link2 = document.querySelector("#myLink");
```

아마도 우리는 위와 같이 `document` 를 통하여 접근 할 것이다.

**그러나 타입스크립트에서는 에러 발생**

왜냐하면 아래와 같이, 타입추론을 하지만 `null` 도 포함이 되어 있기 때문이지.

그래서 우리는 **해당 DOM에 접근하여** , 요소의 속성을 사용하려면 ? **타입지정이 필요하다.**

![`let link1: *HTMLElement* | *null` 일 수도 있기 때문에 타입에러 발생*](attachment:cb78dbea-b36c-4dbc-bbf9-b963ba45ec75:스크린샷_2025-10-14_오전_11.27.28.png)

`let link1: *HTMLElement* | *null` 일 수도 있기 때문에 타입에러 발생\*

### 해결방법 2가지

그러면 어떻게 하면 `a` 태그의 `href` 속성을 쓸 수 있을까?

두가지 방법이 있다.

1. **if 조건문 `HTMLElement` 인스턴스 인지 확인**

   ```tsx
   if (link1 instanceof HTMLAnchorElement) {
     link1.href = "";
   }
   ```

   1. 위에서 언급하다시피 타입스크립트에서 DOM 접근은 **인스턴스인** `*HTMLElement` 을 기본으로 작동이 된다.\*
   2. 그래서? `a` 태그가 `HTMLAnchorElement` 에 속해있는지? 분기 처리를 해주면 된다.

2. **타입 단언 ( as키워드 )**

   ```
   let link2 = document.querySelector("#myLink") as HTMLAnchorElement;
   link2.href = "";
   ```

### `createElement`

만약 html요소에 접근하여 새로운 요소를 만들고 싶다?

`document.createElement()`를 활용해서 제네릭 타입을 적용하여 새로운 태그를 만들 수 있는데,

예를들어 `img` 태그를 만들다고 가정하자.

```tsx
const 변수명 = document.createElement("태그이름");
const img = document.createElement("img");
```

![스크린샷 2025-10-14 오후 12.02.34.png](attachment:03e04a83-c6f0-4d5c-a2cb-4c8d76966ea3:스크린샷_2025-10-14_오후_12.02.34.png)

`createElement` 만 했을 뿐인데, 자동으로 타입이 `*HTMLImageElement`\* 으로 추론되어 있어서 아주 편하다.

**<a>태그**

```tsx
const anchor = document.createElement("a");
anchor.href = "";
```

![image.png](attachment:1163b73a-370a-4b87-aa6c-9e74ade0c15c:image.png)

동일하게 anchor 태그도 자동으로 타입이 `*HTMLAnchorElement*` 으로 추론되었음을 확인 할 수 있다.

### DOM 선택

**<이벤트 핸들링 기본>**

```jsx
<div id="myDiv"> </div>;
const myDiv = document.getElementById("myDiv");

//핸들러 등록
myDiv?.addEventListener("click", () => {
  //로직 구현
});
```

1. `div` 태그를 만들어서 → `getElementById` 로 요소 선택함.
2. 이벤트 핸들러 등록(`addEventListener`) → 물음표는 무슨 의미?

   ![스크린샷 2025-10-14 오후 12.17.01.png](attachment:c9ce3baf-2d3a-4ca3-a2c2-196a1af122ad:스크린샷_2025-10-14_오후_12.17.01.png)

   1. 타입추론을 `null` 로도 하고 있어서, **존재 여부를 확인**해야함.
   2. 존재하면? 클릭 이벤트 실행 하겠다.

**<이벤트 핸들링 심화>**

```
myDiv?.addEventListener("click", (e: MouseEvent | KeyboardEvent) => {
  if (e instanceof MouseEvent) {
    const x = e.clientX;
    const y = e.clientY;
  }
  if (e instanceof KeyboardEvent) {
    console.log(e.code);
  }
});
```

1. 이벤트 객체의 여러 이벤트를 사용하겠다? **유니온 타입**으로 설정 해야함.
   1. 예를들어 `*MouseEvent*` | `*KeyboardEvent*` 동시에 사용하고 싶어?
   2. 그럼 각각 타입 지정 해야함.
2. `MouseEvent` 인 경우 분기 처리

   ```
     if (e instanceof MouseEvent) {
       const x = e.clientX;
       const y = e.clientY;
     }
   ```

3. `KeyboardEvent` 인 경우 분기 처리

   ```
     if (e instanceof KeyboardEvent) {
       console.log(e.code);
     }
   ```

<aside>
🚧

이벤트 객체 타입을 유니온 타입이 아닌, 넓은 범위인 **\*Event** 인터페이스 사용 가능* (`*e*: *Event\*) => {..}`

</aside>

**<div>**

만약 div태그를 선택한다고 해보자?

⚡`querySelector(””)` 에 css선택자가 아닌 태그이름 그대로 넣을 경우 해당 요소의 타입이 추론된다.

⚡그러나 `null`값도 포함이 되는 유니온타입이니, **div의 존재 여부를 꼭 체크 해야한다.**

![스크린샷 2025-10-14 오후 12.06.25.png](attachment:ad4ac519-9828-4545-9ad3-34a36ab9a2d5:스크린샷_2025-10-14_오후_12.06.25.png)

**<button> 다수의 DOM**

```tsx
const btns = document.querySelectorAll("button");
//const btns: NodeListOf<HTMLButtonElement>
```

여러개의 버튼요소들을 한방에 선택한다면? → `querySelectorAll` 사용하자.

그러면 `NodeListOf`의 **리스트타입**으로 받게 된다.

**즉 리스트 메서드 사용 가능**

![스크린샷 2025-10-14 오후 12.11.09.png](attachment:c90fc55c-2e69-4882-b975-a8db4fe3c7d3:스크린샷_2025-10-14_오후_12.11.09.png)

- length, forEach() 등등 사용 가능

```
btns.forEach((btn) => {
  btn.click();
});
```
