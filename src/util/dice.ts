export default class Dice {
  constructor(private sides: number) {}
  // 주사위를 굴리는 메서드
  roll(): number {
    let number = Math.floor(Math.random() * this.sides) + 1;
    return number;
  }
}
