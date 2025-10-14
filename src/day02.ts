//배열타입
let books: string[] = [
  "혼모노",
  "안녕아빠",
  "나의오렌지와 빵칼",
  "20세기",
  "모던리액트/리덕스 프로그래밍",
];
console.log(books);

// 객체타입
type Book = {
  title: string;
  author: string;
  publicationYear: number;
  isAvailable: boolean | BookStatus;
};
let book1: Book = {
  title: "코어 자바스크립트",
  author: "정재남",
  publicationYear: 2024,
  isAvailable: true,
};
console.log(book1);

//함수타입
function UpdateAvailability(book: Book, isUpdatedAvailable: boolean) {
  book.isAvailable = isUpdatedAvailable;
  return book;
}
UpdateAvailability(book1, false);
console.log(book1);

//유니언 타입
type BookStatus = "available" | "checked" | "reserved";

function updateBookStatus(book: Book, newBookStatus: BookStatus) {
  book.isAvailable = newBookStatus;
  return book;
}
updateBookStatus(book1, "available");
console.log(book1);

//인터페이스
interface Library {
  books: Book;
  addBook(title: Book): void;
  removeBook(title: Book): void;
}

let library: Library = {
  books: book1,
  addBook(title: Book) {},
  removeBook(title: Book) {},
};

//튜플
type Title = string;
type Author = string;
type BookInfo = [Title, Author];
let bookTuple: BookInfo = ["모던 리액트/리덕스 프로그래밍", "한빛미디어"];
console.log(bookTuple);

//열거
enum Genre {
  Fiction = "Fiction",
  NonFiction = "NonFiction",
  Fantasy = "Fantasy",
  Biography = "Biography",
  ScienceFiction = "ScienceFiction",
  Romance = "Romance",
}

interface DetailedBook extends Book {
  genre: Genre;
}

let detailBook01: DetailedBook = {
  title: "처음 만난 리액트 ",
  author: "쏘플",
  publicationYear: 2022,
  isAvailable: false,
  genre: Genre.Fiction,
};
console.log(detailBook01);
