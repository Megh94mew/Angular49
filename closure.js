function factorial() {

    function factorial(n) {
        if (n === 0 || n === 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }
     
        for (let i = 0; i <= 10; i++) {
            console.log(i + "! = " + factorial(i));
        }
    }
printFactorials();


// Another method for closure

function makeFactorialPrinter() {
    function factorial(n) {  }

    return function () {
        for (let i = 0; i <= 10; i++) {
            console.log(i + "! = " + factorial(i));
        }
    };
}

const print = makeFactorialPrinter();
print();


//output //

// 0 ! = 1
// 1 ! = 1
// 2 ! = 2
// 3 ! = 6
// 4 ! = 24
// 5 ! = 120
// 6 ! = 720
// 7 ! = 5040
// 8 ! = 40320
// 9 ! = 362880
// 10 ! = 3628800