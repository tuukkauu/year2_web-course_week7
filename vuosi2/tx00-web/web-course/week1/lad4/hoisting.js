// 1.
const cube = function(x) {
    return x * x * x;
};

// 2.
const fullName = function (firstName, lastName) {
    return `${firstName} ${lastName}`;
};

// 3.
const power = function(base, exp) {
    if (exp === 0) {
        return 1;
    }
    return base * power(base, exp - 1);
}

// 4.
const sumCubes = function(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = total + cube(numbers[i]);
      }
    return total;
}


{/*

1. 

console.log(message);
var message = 'Hi there!';
    
This doesn't work because the var statment is hoisted to the top of the function 
scope, but the assignment happens at the line where it is defined. Therefore, when 
you try to log `message`, it is `undefined` because the assignment hasn't happened 
yet. Besically:

var message; // Hoisted declaration
console.log(message); // Logs undefined
message = 'Hi there!'; // Assignment happens here
    
    
    

2.

console.log(message);

let message = 'Hi there!';

This doesn't work because `let` declarations are not hoisted in the same way as `var`.
JavaScript does hoist the let and const but does not let to use them before they are defined.



3.

console.log(showMessage());

const showMessage = function(){
  return 'Hi there!';
};

This doesn't work because `const` declarations are also not hoisted in the same way as `var`.
JavaScript does hoist the const but does not let to use them before they are defined.
Now tryinc to console log but the function is not defined yet, so it throws an error.



4. Why does JavaScript not throw any errors when the following code is executed?

console.log(showMessage());

function showMessage(){
  return 'Hi there!';
}

This works because function declarations are hoisted to the top of their scope,

*/}





// Step 3.

// 1.
/*
for(let i = 0; i < values.length; i++){
    console.log(values[i]);
  }
  
  let values = [10, 20, 30];
*/

let values = [10, 20, 30];

for(let i = 0; i < values.length; i++) {
    console.log(values[i]);
};



// 2.
/*
console.log(welcome('Charlie', 'Munger'));

function welcome(first, last) {
  return `Welcome, ${first} ${last}! You last logged in on ${lastLogin}.`
};

let lastLogin = '1/1/1970';
*/

let lastLogin = '1/1/1970';

function welcome(first, last) {
  return `Welcome, ${first} ${last}! You last logged in on ${lastLogin}.`
};
console.log(welcome('Charlie', 'Munger'));
