function calculate(x) {
    function multiply(y) {
        return x * y;
    }
    return multiply;
}

const multiply3 = calculate(3);
const multiply4 = calculate(4);

console.log(multiply3(6)); // output: 18
console.log(multiply4(2)); // output: 8


// here there were few mistakes in syntax so firstly i have corrected it .
