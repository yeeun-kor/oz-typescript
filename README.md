## 1️⃣ 고급 타입

### 교차타입

```tsx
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
```

- 속성이 전혀 다른 타입을 교집합처럼 합치는 기능
- Person 타입은 A & B 타입의 속성을 모두 가지고 있어야함
  - 그래서 name,age 모두 갖고 있어야함.

### 조건부 타입

삼항 연산자를 통해 조건부로 타입 지정 가능하다

이 타입이 어떤 타입인지 모를때? → 조건부로 지정하여 해당 타입을 재정의 할 수 있다.

```tsx
type ConditionalType = T extends U ? X : Y;
```

- T 타입이 U타입을 확장하면? X가 선택된다.
- T 타입이 U타입을 확장하지 않으면? Y가 선택된다.

```tsx
//1. Number타입인지 확인하는 로직
type IsNumber<T> = T extends number ? "Yes" : "No";
type Result01 = IsNumber<number>; // "Yes"반환
```

- 예를들어, **제네릭으로 받아온** `<T>`가 `IsNumber<T>` 타입에 number가 할당이 가능한지 판별 하는 것.

```tsx
//2. json OR Text
type JsonOrText<T extends "json" | "text"> = T extends "json" ? object : string;
type JsonResponse = JsonOrText<"json">;
type TextResponse = JsonOrText<"text">;
```

- 이 타입은 제네릭으로 `json` 이나 `text` 타입으로 온다 (유니온타입)
- 제네릭타입이 `json` 이면? `JsonResponse` 의 타입은 `object` 타입 이다.
- 제네릭타입이 `text` 이면? `TextResponse` 의 타입은 `string` 타입 이다.

### keyof연산자타입

`type`내에 생성한 `key:value`의 쌍객체에서 키 값을 `union` 타입으로 추출 하는 방법

```tsx
type MyObject = {
  a: string;
  b: number;
  c: boolean;
};

// MyObject 의 키 (a,b,c)를 union타입으로 추출함.
type Keys = keyof MyObject;
```

- `keyof` MyObject → `"a"|"b"|"c"`로 추출 된다.


- 이미지와 같이 obj를 생성하였고, getProp 함수에 해당 객체를 넘기면
- keyof 를 통해 key값들을 리터럴 유니언타입으로 추출 가능
- _obj_[*key*] = 곧 obj[z] 로 반환이 가능하여 value값을 알 수 있다.

### 매핑타입

기존 타입을 반복하여 새로운 타입으로 만듦

```tsx
type Mapped<T> = {
  [P in keyof T]: T[P];
};
```

1. T 속하는 key값들을 유니언타입으로 빼둠
2. 이걸 P타입으로 저장함
3. T[key값=P]을 통하여 새로운 타입 정의

```tsx
type OptionalType<T> = {
  //옵셔널로 타입 만듦
  [P in keyof T]?: T[P];
};

type ReadOnlyType<T> = {
  //readOnly 타입 만듦
  readonly [P in keyof T]: T[P];
};
```

- 제네릭 타입을 통하여, 타입의 타입을 정하는 타입을 구현하였다.
- 옵셔널타입<T> 는 해당 타입을 사용하면 해당 타입은 모두 옵셔널 타입이다.

```tsx
type UserType = {
  id: number;
  name: string;
  age: number;
  email: string;
};

type OptionalUserType = OptionalType<UserType>;
type ReadOnlyUserType = ReadOnlyType<UserType>;
```

- UserType의 모든속성(id,name,age,email)이 선택적으로 변환 됨
- UserType의 모든속성(id,name,age,email)이 readOnly로 변환 됨.
