## 2️⃣ 타입 좁히기

### 동일성 좁히기

```
type Option = "on" | "off";

//함수 생성
function power(option: Option) {
  if (option === "on") {
    console.log("power On");
  } else {
    console.log("power Off");
  }
}
power("on");
power("off");

```

- 타입이 리터럴타입으로 유니온 타입이다? → 동일성 좁히기 가능
- if조건문 분기에 `===` **동등 연산자**를 사용하여 동일성 좁히기
- 즉 ⚠️값 그대로 동등한지 확인 하는 것.

### in 키워드

```
type Ios = {
  iMessage: () => void;
};
type Android = {
  message: () => void;
};
```

먼저 타입 2개를 만들어주었고, 이 두개의 타입은 1개의 void를 반환하는 메서드를 가지고 있다.

```tsx
function sendMessage(os: Ios | Android) {
  //iMessage 호출하는 타입 좁히기
  if ("iMessage" in os) {
    os.iMessage();
  } else {
    os.message();
  }
}
```

그리고 매개변수로 들어오는 OS 에 맞게 OS 가 보유하고 있는 메서드(`iMessage`,`message` 인지 ) 를 호출하는 함수를 만들 것이다.

```tsx
// 함수 호출하여 메서드 생성하기.
sendMessage({ 함수명: () => {} });

sendMessage({
  iMessage: () => {
    console.log("IOS 입니다.");
  },
}); //ios 메서드 생성
sendMessage({
  message: () => {
    console.log("Android 입니다.");
  },
}); //Android 메서드 생성
```

실행시킬때, 함수를 호출 할 때 `iMessage`객체를 넣어서 메서드 사용해주자!

이때, 우리는 화살표 함수를 통해 메서드 생성해야함.

### instanceof 좁히기

보통 API 요청과 응답케이스에서 많이 사용한다.

성공상태와 에러상태를 instanceof 통해 타입 좁히기가 가능하다.

```tsx
class ApiResponse {
  data: any;
}
class ErrorResponse {
  message: string;
}
const apiResponse = new ApiResponse();
const errorResponse = new ErrorResponse();
```

- `ApiResponse` 에는 데이터 요청에 대한 응답 데이터가 들어있다.
- `ErrorResponse` 에는 요청응답 상태가 에러인 데이터객체가 들어있다.

```tsx
async function handleApiResponse(response: any) {
  //타입좁히기 들어간다.
}
handleApiResponse(apiResponse);
handleApiResponse(errorResponse);
```

- 함수인 `handleApiResponse` 에 위에서 인스턴스 만들었던, `apiResponse`, `errorResponse` 가 들어 갈 수 있다.
- 타입에 따라 `handleApiResponse` 의 처리를 다르게 진행하려고 한다
- 분기처리를 `instanceOf` 로 처리 해보자 ( 왜냐하면 클래스 타입으로 만들었으니깐 = 객체니깐 )

```tsx
async function handleApiResponse(response: any) {
  //타입좁히기 들어간다.
  if (response instanceof ApiResponse) {
    //데이터 처리
    console.log();
  } else if (response instanceof ErrorResponse) {
    //에러 처리
    console.log();
  }
}
```

- 위와 같이 **인스턴스를 분기 처리**하여 로직 처리를 할 수 있다.

### 타입가드

```tsx
function 함수이름(매개변수: 타입): 매개변수 is 타입 {
  //함수 구현
}
```

기본 타입 가드 사용법

**함수의 반환값**을 **사용자가 원하는 타입으로 지정**하는 걸 타입가드라고 한다.

```tsx
function isErrorReponse(
  response: ApiResponse | ErrorResponse
): response is ErrorResponse {
  return (response as ErrorResponse).message !== undefined;
}
```

예를들어, 이 함수는 **`에러객체만`** 반환되는 함수이다.

- `response: ApiResponse | ErrorResponse`
  - 매개변수는 **성공객체랑** **에러객체** 둘다 올 수 있다.
  - 왜냐하면 성공인지 에러인지 확인이 필요하니깐.
  - 그래서 **유니온 타입으로 설정**하였다.
- `response is ErrorResponse`
  - 매개변수 값을 토대로 , 타입가드를 통한 타입 좁히기를 통하여 `ErrorResponse` 타입을 반환 하려고 한다.

```tsx
function isErrorReponse(
  response: ApiResponse | ErrorResponse
): response is ErrorResponse {
  return (response as ErrorResponse).message !== undefined;
}
```

- 타입 가드를 통하여`isErrorReponse` 에 인자를 전달하면? `true/false` 를 반환하는 boolean타입이 된다.
  - `isErrorReponse` 에 전달한 인자가 에러객체라면? `message`접근이 가능하니 `undefined` 가 아니겠지요 ?

```tsx
//만약 에러가 맞다면?
const response = { message: "에러입니다." };
if (isErrorReponse(response)) {
  //에러케이스
  console.log(response.message);
}
```

- ErrorResponse 의 클래스에 message 필드값이 존재
- message: "에러입니다." 를 전달하게되면?
- isErrorReponse 에서는 ErrorResponse 라고 인식함
- 그래서 true 이기 때문에, 콘솔값 출력 된다.

### 식별 가능한 유니언 타입

```tsx
type SuccessResponseType = {
  **type: "success";**
  data: any;
};
type ErrorResponseType = {
  **type: "error";**
  message: string;
};

type ApiResponseType = SuccessResponseType | ErrorResponseType;
```

- 성공 상태를 나타내는 타입과, 에러 상태를 나타내는 타입 두가지 존재
  - 이때, 각자 타입은 **`동일한 type 속성`**을 가지고 있다.
- API요청을 하게 되면 응답 상태는 ⇒ 성공타입 | 에러타입
