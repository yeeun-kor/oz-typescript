## 2️⃣ 유틸리티 타입

### Partial<T> 모든걸 옵셔널

```tsx
type User = {
  id: number;
  name: string;
  email: string;
};
type Product = {
  id: number;
  name: string;
  price: number;
};

type PartialUser = Partial<User>;

type PartialProduct = Partial<Product>;
```

- 타입 생성후 Partial 키워드만 붙이고 제네릭으로 <타입> 을 설정하게 되면?
- 해당 제네릭 타입<타입>의 속성들이 모두 옵셔널하게 변환된다.
    - 아래 처럼 타입이 옵셔널로 변환된다.

        ```tsx
        type PartialUser = {
            id?: number | undefined;
            name?: string | undefined;
            email?: string | undefined;
        }
        ```


### *Readonly*<T> 모든걸 리드온리

```tsx
type ReadOnlyUser = Readonly<User>;
type ReadOnlyProduct = Readonly<Product>;
```

- Partial<T>과 동일하게 Readonly<T> 로 변환 가능
    - 아래 처럼 `readOnly`타입 속성을 가지고 있음.

        ```tsx
        type ReadOnlyUser = {
            readonly id: number;
            readonly name: string;
            readonly email: string;
        }
        ```


### Pick<T,K> 특정 속성만 추출하여 새로운 타입 변환

```tsx
//- Pick<T,K>
type User = {
  id: number;
  name: string;
  email: string;
};
type UserWithNameOnly = Pick<User, "name">;
```

- Pick T타입에서 **추출하고 싶은 속성을** K자리에 두면 된다.
- 그러면 `UserWithNameOnly` 의 타입에는 `User` 타입에서 **추출한** `name` 속성을 가진 새로운 타입이 만들어지게 된다.

    ```tsx
    type UserWithNameOnly = {
        name: string;
    }
    ```


### Omit <T,K> 특정 속성만 제외한 나머지 속성으로 새로운 타입 변환

```tsx
type Product = {
  id: number;
  name: string;
  price: number;
  unicode: number;
};
type ProductWithoutName = Omit<Product, "price"|"unicode">;
```

- Omit T 타입에서 **추출하고 싶은 속성을** K자리에 두면 된다.
- 그러면 `*ProductWithoutName*` 의 타입에는 `*Product*` 타입에서 **추출한** `price`와  `unicode` 속성을 제외한 새로운 타입이 만들어지게 된다.

    ```tsx
    type ProductWithoutName = {
        name: string;
        id: number;
    }
    ```


### Record<K,T> 키-값 쌍 → 모든 키=같은값

```tsx
type Country = "South Korea" | "USA" | "UK";
type Capital = string;
type CountryCapital = Record<Country, Capital>;
```

- 모든 키의 값들이 같은 값을 갖도록 설정하는 로직
- `Country` 의 키값인 `"South Korea"` 의 `value`타입을 `Capital` 의 타입으로 설정하겠다 라는 의미임.

    ```tsx
    type CountryCapital = {
        "South Korea": string;
        USA: string;
        UK: string;
    }
    ```


```tsx
type CountryInfo = {
  population: number;
  capital: string;
  continent: string;
};
type CountryInfoMap = Record<Country, CountryInfo>;
/*type CountryInfoMap = {
    "South Korea": CountryInfo;
    USA: CountryInfo;
    UK: CountryInfo;
}
*/

```

- 중첩객체로 일괄 적용할 수 있는데,
- `Country`의 리터럴객체 키값을 `value`값을 **객체타입으로 설정** 할 수 있다.
    - 그러면 값을 할당 할 때 → 아래처럼 할당 해주면 된다.

        ```tsx
        const countryInfo: CountryInfoMap = {
          "South Korea": {
            population: 51780579,
            capital: "Seoul",
            continent: "Asia",
          },
          USA: {
            population: 331893745,
            capital: "Washington, D.C.",
            continent: "North America",
          },
          UK: {
            population: 67886011,
            capital: "London",
            continent: "Europe",
          },
        };
        ```



### Parameters<T>

`function(p1,p2)`의 매개변수인 p1,p2를 추출하여 **타입으로 변환**

```tsx
type SomeFuncType = (id: number) => void;
type Params = Parameters<SomeFuncType>;
// [number]
```

- 함수의 매개변수 타입을 `[ id:number ]` 라고 정의함 → 객체 그대로 값을 타입으로 저장함.

```tsx
type SaveUser = (id: number, name: string) => void;
type Params = Parameters<SaveUser>;
function saveUser(...params: Params) {
  //구조분해할당
  const [id, name] = params;
}
saveUser(1, "Lee");
```

- 이렇듯, `Parameters<T>`를 통하여 인자로 들어오는 객체값을 타입으로 정의함.
- 구조분해 할당을 통해 로직 처리 가능하다.