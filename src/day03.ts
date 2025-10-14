const someVal: unknown = "hello";
// someVal.length; //error TS2339: Property 'length' does not exist on type 'unknown'.
(someVal as string).length;

// const button = document.getElementById("button") as HTMLButtonElement;
// button.disabled = false;

// if (button instanceof HTMLButtonElement) {
//   button.disabled = false;
// }

// if (button) {
//   button.disabled = false;
// }

// let someValue: any = "this is a string";
// let num: number = someValue as number; // 런타임 오류 발생 가능

// console.log(num + 1);

// //! Class
// //- 클래스 인터페이스
// interface ContienetInterface {
//   getContinentName(): string;
// }

// // 대륙의 정보를 나타내는 클래스 ( 대륙이름 )
// class Contienet implements ContienetInterface {
//   protected continentName: string;

//   constructor(name: string) {
//     this.continentName = name;
//   }

//   getContinentName() {
//     return this.continentName;
//   }
// }

// //- 컨트리 클래스 인터페이스
// interface CountryInterface {
//   capital: string;
//   getInfo(): string;
// }
// // 국가 정보 클래스 ( 국가이름, 국가수도)
// class Country extends Contienet implements CountryInterface {
//   #name: string; //private접근제어자
//   capital: string;

//   constructor(continentName: string, name: string, capital: string) {
//     super(continentName);
//     this.#name = name;
//     this.capital = capital;
//   }
//   getInfo() {
//     return `${this.#name}, ${this.capital}, ${this.getContinentName()}`;
//   }
// }

// // 인스턴스 생성 후 호출
// let country = new Country("Asia", "South Korea", "Seoul");
// console.log(country.getInfo());

// //! 추상클래스
// abstract class AbstractCountry {
//   name: string;
//   capital: string;

//   constructor(name: string, capital: string) {
//     this.name = name;
//     this.capital = capital;
//   }

//   // 일반 메서드
//   setup(): void {
//     console.log("set Up");
//   }

//   // 추상 메서드 : 여기서 구현 못함
//   abstract displayInfo(): void;
// }

// class MyCountry extends AbstractCountry {
//   displayInfo() {
//     console.log("abstract 무조건 구현");
//   }
// }

// const myCountry = new MyCountry("Germany", "Berline");
// myCountry.setup();

// //! 제네릭 <T>
// // 많이 사용되는 제네릭타입
// Array<number>;
// Array<string>;

// // numbers 라는 배열 만들기
// let numbers: Array<number> = [1, 2, 3, 4, 5];
// let strings: Array<string> = ["hello", "yeeun"];

// // div 요소 가져 올래
// let div = document.querySelector<HTMLDivElement>("#div");
// let btn = document.querySelector<HTMLButtonElement>("#myButton");
// btn?.click();

// // 제네릭 함수 만들기
// function getFirstElement<T>(arr: T[]): T | undefined {
//   //배열이 비어있으면?
//   if (!arr.length) {
//     return undefined;
//   }
//   return arr[0];
// }

// //함수 사용하기
// const firstString = getFirstElement(strings);
// const firstNumber = getFirstElement(numbers);

// //! 인터페이스
// //- 오브젝트 생성 ( key:value 쌍으로 객체)
// interface strDict {
//   [key: string]: string;
// }

// interface numDict {
//   [key: string]: number;
// }

// //- 제네릭타입으로 인터페이스 만들기
// interface Dict<T> {
//   [key: string]: T;
// }

// //- 2개 타입 지정하는 제네릭 인터페이스 생성
// interface Entry<K, V> {
//   key: K;
//   value: V;
// }

// let entry01: Entry<string, number> = {
//   key: "age",
//   value: 20,
// };

// let entry02: Entry<number, string[]> = {
//   key: 20,
//   value: ["hello", "jung"],
// };

// let strObj: Dict<string> = {
//   name: "Odense",
// };

// let numObj: Dict<number> = {
//   age: 30,
// };

// //! 제네릭 클래스
// class Item<T> {
//   //private 속성 지정
//   //해당 속성 타입이 T아니면 null타입으로 들어온다.
//   #content: T | null;

//   constructor() {
//     this.#content = null;
//   }

//   //content값을 외부에서 받아와서 초기화 시키겠다.
//   setItem(val: T) {
//     this.#content = val;
//   }

//   // content을 내보내겠다 -> 반환타입은 초기#content타입과 동일함.
//   getItem(): T | null {
//     return this.#content;
//   }
// }

// //- 클래스의 숫자 인스턴스 생성
// const numberItem = new Item<number>();
// numberItem.setItem(20);
// numberItem.getItem(); //20반환

// const strItem = new Item<string>();
// strItem.setItem("jungYeeun");
// strItem.getItem();

//! 인터페이스와 클래스 동시 사용
//- 인터페이스
interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  price: number;
  name: string;
}

interface withId {
  id: number;
}

interface Store<T extends withId> {
  findById(id: number): T | undefined;
  save(user: T): void;
}

//- 클래스 유저
class UserRepository implements Store<User> {
  #users: User[] = [];

  //유저 id일치하는지 확인
  findById(id: number): User | undefined {
    return this.#users.find((user) => user.id === id);
  }

  //유저 정보 저장하기.
  save(user: User): void {
    this.#users.push(user);
  }
}

//- 클래스 상품
class ProductRepository implements Store<Product> {
  #products: Product[] = [];
  findById(id: number): Product | undefined {
    return this.#products.find((product) => product.id === id);
  }
  save(product: Product): void {
    this.#products.push(product);
  }
}

//- 클래스 사용 (유저 정보 저장하거나 찾기)
const userRepo = new UserRepository();
userRepo.save({
  id: 1,
  name: "YEEUN",
});
userRepo.save({
  id: 2,
  name: "JUNSEO",
});
console.log(userRepo.findById(2)); //{ id: 2, name: 'JUNSEO' } 출력

//- 클래스 사용 ( 상품 정보 저장하고 찾기)
const productRepo = new ProductRepository();
productRepo.save({
  id: 1,
  name: "i-phone17",
  price: 12300000,
});
productRepo.save({
  id: 2,
  name: "MacOs",
  price: 65645000,
});

console.log(productRepo.findById(2)); //{ id: 2, name: 'MacOs', price: 65645000 }
