// first we will convert the input number into array digits. //

let num = 123;
let digits = [...num.toString()].map(Number);
console.log(digits); 

// output for this is :
// [1, 2, 3]

// spread operator with string .

var alphabet = ["A", ..."BCD", "E"];
console.log(alphabet);

// output for this is :
// [ 'A', 'B', 'C', 'D', 'E' ]

// Spread with empty array slot.

var newArray = [...[,,]];
console.log(newArray);

// output for this is :
// [ undefined, undefined ]
