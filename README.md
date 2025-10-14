## 3️⃣ 상수 단언

객체나 배열의 속성 값들이 변하지 않도록 상수 처리 하는 것

`as const` 키워드로 변수 초기화시 선언해주면 된다.

> 타입의 의도를 분명하게 하는 것 !

### 객체

```tsx
const book = {
  title: "typescript",
  pages: 300,
} as const;
/*
const book: {
    readonly title: "typescript";
    readonly pages: 300;
}
*/
```

- 이로 인하여 타입을 `readonly`가 되기 때문에 직접 접근이 불가하다.

### 백앤드 네트워크 요청

```tsx
export const statusCodeMap = {
  101: "Continue",
  200: "OK",
  404: "Not Found",
  500: "Internal Server Error",
} as const;
```

- `as const` 추가함으로써 → `statusCodeMap` 객체를 리터럴 타입으로 설정함.
- `export` 를 사용하여 , 외부 파일에서도 사용 하게끔 설정함.
- 그러면 우리는 번호에 따라 상태값을 알 수 있음
  - 101번이면 → “Continue”

```tsx
export type StatusCode = keyof typeof statusCodeMap;
//type StatusCode = 101 | 200 | 404 | 500
```

- 상수화 시킨 객체인 `statusCodeMap` 을 `keyof typeof` 를 통하여 새로운 타입을 만들었음
- 해당 타입의 키 값을 **유니온타입으로** 추출해낸 걸 확인 할 수 있음.
- 그래서 이 **유니온** 타입을 통하여, 상태메세지를 접근 하기가 수월함

```tsx
function handleStatusCode(code: StatusCode) {
  const message = statusCodeMap[code];
  console.log(message);
}

handleStatusCode(200); //Ok
```

- handleStatusCode() 함수에 200을 넣는다면?
- statusCodeMap[200] → 200: "OK" 를 찾게된다.
