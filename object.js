const arrValue = ['one', 'two', 'three', 'four'];
const [...x, y] = arrValue;
console.log(x);
// output for this is :
// There is an syntaxError: Rest element must be last element.

// nested desructing
const arrValue = ['one', ['two', 'three']];
const [x, [y, z]] = arrValue;

console.log(x);
console.log(y);
console.log([y,z]);
console.log(z);

// output for this is :
// one
//["two", "three"]
// three


// Default value

let arrValue = [10];
let [x = 5, y = 7] = arrValue;

console.log(x);
console.log(y);

// output for this is :
// 10
// 7


//Rest with nested array

const [a, b, ...[length]] = [1, 2, 3];
console.log(a, b, length);

// output for this is :
// 1 2 3

// Rest with object 

const [a, b, ...{ length }] = [1, 2, 3];
console.log(a, b, length);

// output for this is :
// 1 2 1