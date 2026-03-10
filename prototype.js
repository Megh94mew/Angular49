// Creating a custom method on Array prototype
Array.prototype.printElements = function () {
    for (let i = 0; i < this.length; i++) {
        console.log(this[i]);
    }
};

// Creating an array instance
const numbers = [10, 20, 30, 40];

// Calling the prototype method
numbers.printElements();

// Output:
// 10
// 20
// 30
// 40