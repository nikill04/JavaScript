// CURRYING IN JAVASCRIPT

function f(a) {
    return function (b) {
        return `${a} ${b}`;
    };
}

console.log(f(5)(6)); // 5 6
console.log(f(5)); // [Function (anonymous)]




// WHY SHOULD WE USE CURRYING?




// Q1 : sum(2)(6)(1)
/* 
function sum(a, b, c) {
    return a + b + c;
}
console.log(sum(2, 6, 1)); // 9       */

function sum(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        }
    }
}
console.log(sum(2)); // [Function (anonymous)]
console.log(sum(2)(6)); // [Function (anonymous)]
console.log(sum(2)(6)(1)); // 9




/* Q2 :
    evaluate("sum")(4)(2) => 6
    evaluate("product")(4)(2) => 8
    evaluate("subtract")(4)(2) => 2
    evaluate("divide")(4)(2) => 2
*/
function evaluate(operation) {
    return function (a) {
        return function (b) {
            if(operation === "sum") return a + b;
            else if(operation === "product") return a * b;
            else if(operation === "subtract") return a - b;
            else if(operation === "divide") return a / b;
            return "Invalid Operation";
        }
    }
}

console.log(evaluate("sum")(4)(2)); // 6
console.log(evaluate("product")(4)(2)); // 8

const mul = evaluate("product");
console.log(mul(4)(2)); // 8
console.log(mul(5)(6)); // 30




// Q3 : Infinite Currying -> sum(1)(2)(3)....(n)() => Like it should work for any number of arguments i.e., any number of function calls and it should return the sum of all the arguments passed in those function calls.
function add(a) {
    return function (b) {
        if(b) return add(a + b);
        return a;
    }
}

console.log(add(1)()); // 1
console.log(add(1)(2)()); // 3
console.log(add(1)(2)(3)()); // 6
console.log(add(5)(10)(15)(20)()); // 50




// Q4 : Currying vs Partial Application
// The number of nested functions in currying is equal to the number of arguments it receives, whereas in partial application, the number of nested functions is less than the number of arguments it receives. In currying, each function takes only one argument, while in partial application, a function can take multiple arguments at once.
// Partial Application
function sum1(a) {
    return function (b, c) {
        return a + b + c;
    }
}

const x = sum1(10);
console.log(x(5, 15)); // 30

console.log(sum1(10)(5, 15)); // 30

// Currying
function sum2(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        }
    }
}
console.log(sum2(10)(5)(15)); // 30




// // Q5 : Manipulating DOM
// function updateElementText(id) {
//     return function (content) {
//         document.querySelector("#" + id).textContent = content;
//     }
// }

// const updateHeader = updateElementText("heading");

// updateHeader("Subscribe to Roadside Coder");
// // We don't need to use the querySelector and get the element every time we want to update the text content of the element. We can simply call the updateHeader function with the new content and it will update the text content of the element with id "heading".




// // Q6 : curry() implementation
// // Converts f(a, b, c) into f(a)(b)(c)
function curry(func) {
    return function curriedFunc(...args) {
        
        // console.log(args.length, func.length, args, func);

        if(args.length >= func.length) {
            return func(...args);
        }
        else {
            return function(...next) {
                // console.log(args.length, func.length, args, next);
                return curriedFunc(...args, ...next);
            }
        }
    }
}

const sum3 = (a, b, c, d) => a + b + c + d;

const totalSum = curry(sum3);

console.log(totalSum(1)(2)(3)(4)); // 10
console.log(totalSum(1, 2)(3, 4)); // 10
console.log(totalSum(1, 2, 3, 4)); // 10
console.log(totalSum(1)(2, 3, 4)); // 10



// const finalSum = (a, b, c, d) => a + b + c + d;

// const curryFunc = (func) => {
//     return function curriedFunc(...args) {
//         if(args.length >= func.length) {
//             return func(...args);
//         }
//         else {
//             return function(...next) {
//                 return curriedFunc(...args, ...next);
//             }
//         }
//     }
// }

// console.log(curryFunc(finalSum)(1)(2)(3)(4));
// console.log(curryFunc(finalSum)(1, 2)(3)(4));
// console.log(curryFunc(finalSum)(1, 2, 3)(4));
// console.log(curryFunc(finalSum)(5, 2, 3, 4));
