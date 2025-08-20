const arrows = require('../lab3/arrow-functions');

const customFunctions = require('./custom-functions');

console.log(customFunctions.cube(3)); // Test the cube function
console.log(customFunctions.fullName('John', 'Doe')); // Test the fullName function
console.log(customFunctions.power(2, 3)); // Test the power function
console.log(customFunctions.sumCubes([1, 2, 3])); // Test the sumCubes function

customFunctions.cube(3); // Should return 27

arrows.addArrow(2, 3); // Should return 5

console.log(customFunctions.cube(3)); // Should log 27
console.log(arrows.addArrow(2, 3)); // Should log 5