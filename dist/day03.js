const someVal = "hello";
// someVal.length; //error TS2339: Property 'length' does not exist on type 'unknown'.
someVal.length;
//- 클래스 유저
class UserRepository {
    #users = [];
    //유저 id일치하는지 확인
    findById(id) {
        return this.#users.find((user) => user.id === id);
    }
    //유저 정보 저장하기.
    save(user) {
        this.#users.push(user);
    }
}
//- 클래스 상품
class ProductRepository {
    #products = [];
    findById(id) {
        return this.#products.find((product) => product.id === id);
    }
    save(product) {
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
export {};
