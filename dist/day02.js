//배열타입
let books = [
    "혼모노",
    "안녕아빠",
    "나의오렌지와 빵칼",
    "20세기",
    "모던리액트/리덕스 프로그래밍",
];
console.log(books);
let book1 = {
    title: "코어 자바스크립트",
    author: "정재남",
    publicationYear: 2024,
    isAvailable: true,
};
console.log(book1);
//함수타입
function UpdateAvailability(book, isUpdatedAvailable) {
    book.isAvailable = isUpdatedAvailable;
    return book;
}
UpdateAvailability(book1, false);
console.log(book1);
function updateBookStatus(book, newBookStatus) {
    book.isAvailable = newBookStatus;
    return book;
}
updateBookStatus(book1, "available");
console.log(book1);
let library = {
    books: book1,
    addBook(title) { },
    removeBook(title) { },
};
let bookTuple = ["모던 리액트/리덕스 프로그래밍", "한빛미디어"];
console.log(bookTuple);
//열거
var Genre;
(function (Genre) {
    Genre["Fiction"] = "Fiction";
    Genre["NonFiction"] = "NonFiction";
    Genre["Fantasy"] = "Fantasy";
    Genre["Biography"] = "Biography";
    Genre["ScienceFiction"] = "ScienceFiction";
    Genre["Romance"] = "Romance";
})(Genre || (Genre = {}));
let detailBook01 = {
    title: "처음 만난 리액트 ",
    author: "쏘플",
    publicationYear: 2022,
    isAvailable: false,
    genre: Genre.Fiction,
};
console.log(detailBook01);
export {};
