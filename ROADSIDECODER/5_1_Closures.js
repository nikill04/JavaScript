// 1.
// What is Lexical Scope?
// Lexical scope is a type of scope that is determined by the physical structure of the code. In JavaScript, functions are lexically scoped, which means that they have access to variables that are defined in their outer scope. This is also known as "static scope". The reverse is not true.

var username = "RoadsideCoder";

// global scope
function local() {
    // local scope
    console.log(username);
}

local();  // RoadsideCoder



// 2.
// global scope
function subscribe() {
    var name = "Roadside Coder";
    // inner scope 1
    function displayName() {
        // inner scope 2
        console.log(name);
    }
    displayName();
}

subscribe();  // Roadside Coder




// 3. 
// A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function's scope from an inner function. In JavaScript, closures are created every time a function is created, at function creation time.
function makeFunc() {
    var name = "Mozilla";
    function displayName() {
        console.log(name);
    }
    return displayName;
}

var myFunc = makeFunc();   // This is returning the inner function displayName.
myFunc(); // "Mozilla"

makeFunc()  // This Does nothing.
// We can also call the displayName function directly by writing
makeFunc()(); // "Mozilla"





// 4. Closure Scope Chain
/* Every closure has 3 scopes:
1. Local Scope
2. Outer Function Scope
3. Global scope    */

// global scope
var e = 10;
function sum(a) {
    return function (b) {
        return function (c) {
            // outer functions scope
            return function (d) {
                //  local scope
                return a + b + c + d + e;
            };
        };
    };
}

console.log(sum(1)(2)(3)(4)); // 20