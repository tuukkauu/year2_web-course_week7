// Regular function
const sayHelloArrow = () => "Hello, world!";

const doubleArrow = x => x * 2;

// Regular function
const addArrow = (x, y) => x + y;



// Regular function
const personArrow = {
    name: "Alice",
    sayHi: () => "Hi, " + this.name + "!"
};

const numbers = [1, 2, 3, 4, 5];
const doubled = [];

numbers.forEach(num =>  doubled.push(num * 2));



const doubleAnswer = console.log(doubleArrow(5)); // 10

const greet = console.log(sayHelloArrow()); // "Hello, world!"

const personGreet = console.log(personArrow.sayHi()); // "Hi, undefined!"