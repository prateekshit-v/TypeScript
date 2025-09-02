@firstDecorator
class Human {
  name: string = "Doe";
  gender: string = "M";

  constructor() {
    console.log("CONSTRUCTOR");
  }
}

function firstDecorator(value: Function) {
  value.prototype.age = 2;
}

const p1 = new Human();
console.log(p1);
console.log(Object.getPrototypeOf(p1));
