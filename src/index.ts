//! 타임심화
//? 유틸리티 타입
//- Partial<T>
type User = {
  id: number;
  name: string;
  email: string;
};
type Product = {
  id: number;
  name: string;
  price: number;
  unicode: number;
};

type PartialUser = Partial<User>;
type PartialProduct = Partial<Product>;

//- ReadOnly
type ReadOnlyUser = Readonly<User>;
type ReadOnlyProduct = Readonly<Product>;

//- Pick<T,K>
type UserWithNameOnly = Pick<User, "name">;

//- Omit<T,K>
type ProductWithoutName = Omit<Product, "price" | "unicode">;

//- Record<K,T>
type Country = "South Korea" | "USA" | "UK";
type Capital = string;
type CountryCapital = Record<Country, Capital>;

const capital: CountryCapital = {
  "South Korea": "Seoul",
  USA: "Washington, D.C.",
  UK: "London",
};

type CountryInfo = {
  population: number;
  capital: string;
  continent: string;
};

type CountryInfoMap = Record<Country, CountryInfo>;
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

//- Parameters<T>
//function(p1,p2)의 매개변수인 p1,p2를 추출하여 타입으로 변환
type SaveUser = (id: number, name: string) => void;
type Params = Parameters<SaveUser>; // [number]
function saveUser(...params: Params) {
  //구조분해할당
  const [id, name] = params;
}
saveUser(1, "Lee");
