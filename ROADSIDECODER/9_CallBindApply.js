// Q1 : What is call?
var obj = { name : "Piyush" };

function sayHello(age, profession) {
    return "Hello " + this.name + " is " + age + " and works as a " + profession;
}

console.log(sayHello());        // -> Hello undefined is undefined and works as a undefined
console.log(sayHello.call(obj, 25, "Engineer")); // -> Hello Piyush is 25 and works as a Engineer, ".call()" method is available to all the functions in JS. It takes the object as an argument and sets the value of 'this' to that object. and also we can pass a list of arguments to the function as well, which will be passed to the function as normal arguments. So, here we are passing obj as the first argument(so, our function sayHello points to the object obj), which will set the value of 'this' to obj and then we are passing 25 and "Engineer" as the arguments to the function.





// Q2 : What is Apply?
// It is similar to call, but instead of passing the arguments as a list, we pass the arguments as an array. 
var obj2 = { name : "Piyush" };

function sayHello2(age, profession) {
    return "Hello " + this.name + " is " + age + " and works as a " + profession;
}

console.log(sayHello2.apply(obj2, [25, "Engineer"]));  // Hello Piyush is 25 and works as a Engineer





// Q3 : What is bind?
// It is also similar to call and apply, but instead of invoking the function immediately, it returns a new function with the value of 'this' set to the object passed as an argument. So, we can use this new function later to invoke the original function with the correct value of 'this'.
var obj3 = { name : "Piyush" };

function sayHello3(age, profession) { 
    return "Hello " + this.name + " is " + age + " and works as a " + profession;
}

const bindFunc = sayHello3.bind(obj3)
console.log(bindFunc); // -> [Function: bound sayHello3]
console.log(bindFunc()); // -> Hello Piyush is undefined and works as a undefined
console.log(bindFunc(25, "Engineer")); // -> Hello Piyush is 25 and works as a Engineer





// Q4 : Output Based Question
const person = { name : "Piyush" };

function sayHi(age) {
    return `${this.name} is ${age}`;
}

console.log(sayHi.call(person, 24)); // -> Piysh is 24
console.log(sayHi.bind(person, 24)); // -> [Function: bound sayHi], because bind returns a new function with the value of 'this' set to the object passed as an argument, but it does not invoke the function immediately. So, we need to invoke the returned function to get the output. So, we can do it like this : console.log(sayHi.bind(person, 24)()); // -> Piyush is 24





// Q5 : Call with function inside object
const age = 10;

var person2 = {
    name : "parak",
    age : 20,
    getAge : function () {
        return this.age;
    },
};

var person3 = { age : 24 };
console.log(person2.getAge()); // -> 20, because here getAge is invoked as a method of person2 object, so 'this' inside getAge will refer to person2 object, which has an age property with value 20.
console.log(person2.getAge.call(person3));   // -> 24, because here we are using call to invoke getAge function with person3 object, that function will now point to person3 object, so 'this' inside getAge will refer to person3 object.
console.log(person2.getAge.apply(person3));  // -> 24
console.log(person2.getAge.bind(person3)()); // -> 24





// Q6 : What's the Output?
var status = "laugh";

setTimeout(() => {
    const status = "love";

    const data = {
        status : "confused",
        getStatus() {
            return this.status;
        },
    };

    console.log(data.getStatus()); // -> confused
    console.log(data.getStatus.call(this)); // -> laugh, here this doesn't refer to the setTimeout function because arrow functions do not have their own 'this' value, instead they inherit the 'this' value from the enclosing scope, which is the global scope in this case. So, 'this' inside getStatus will refer to the global object, which has a status property with value "laugh".
}, 0);
/* If it is a regular function instead of arrow function, the code would have been like this :
setTimeout(function() {
    ...
    ...
}, 0);

The Output:
The output remains exactly the same ("confused" and "laugh") in a web browser, but the reason why is completely different.

The Explanation:
    1. A standard function() does create its own this context. It does not inherit this lexically like an arrow function.

    2. The value of this depends entirely on how the function is called.

    3. The setTimeout API is a feature provided by the browser. When the timer finishes, the browser environment takes your callback function and executes it as a plain function call behind the scenes.

    4. In browser environments, the setTimeout API is explicitly designed to set this to the global window object when it executes a standard callback function.

    5. Therefore, this inside the setTimeout callback points to window. call(this) passes window, and it logs "laugh".

(Note: If you run this regular function version in Node.js, the output will be undefined. This is because Node's setTimeout sets this to a special Timeout object, not the global object, and the Timeout object does not have a status property).



Does this ever point to the function that is currently executing, or does it only point to objects?

The Rule: The this keyword always points to an object. It points to the object that is executing the current code (the execution context). It does not point to the function itself.

However, in JavaScript, functions are objects. Therefore, it is technically possible for this to point to a function, but only if you attach properties directly to that function and call a method directly on it.

Here are two scenarios to clarify this:


Scenario A: this DOES NOT point to the running function
If you declare variables inside a function, this cannot be used to access them. this is looking for the object that called the function, not the function itself.

function sayHello() {
    this.message = "Hello";
    const localVariable = "World";
    
    // 'this' is the global object here, NOT the sayHello function.
    console.log(this.localVariable); 
}

sayHello(); // -> undefined


Scenario B: this DOES point to a function (Because functions are objects)
Because functions are technically objects, you can attach methods directly to the function's object structure. If you do this, the function acts as the execution context object.

// We create a function
function myCounter() {
    console.log("Running counter");
}

// We attach a property and a method directly to the function object
myCounter.count = 5;
myCounter.printCount = function() {
    // Here, there is a dot: myCounter.printCount()
    // The object to the left of the dot is 'myCounter'.
    // Therefore, 'this' points directly to the 'myCounter' function object.
    console.log(this.count); 
};

myCounter.printCount(); // -> 5                 */





// Q7 : Call printAnimals such that it prints all animals in object

const animals = [ // Array of objects
    { species: "Lion", name: "King" },
    { species: "Whale", name: "Queen" },
];

function printAnimals(i) {
    this.print = function() {
        console.log("#" + i + " " + this.species + ": " + this.name);
    };
    this.print();
}

// ... your code ...
for(let i = 0; i < animals.length; i++) {
    printAnimals.call(animals[i], i);
}
/* O/P :
#0 Lion: King 
#1 Whale: Queen  */

/* When you use printAnimals.call(animals[i], i), the this keyword inside the function becomes the current animal object.

Because of that, this.print = function() {...} permanently attaches a new method called print to your original animal objects. After the loop runs, your animals array looks like this in memory: 
[
    { species: "Lion", name: "King", print: [Function] },
    { species: "Whale", name: "Queen", print: [Function] }
]

It attaches the function, and then this.print() executes it.


If you don't need to permanently attach a print method to the objects, you can skip creating this.print entirely. Because call already binds this to the animal object, you can access this.species and this.name directly inside the main function.

function printAnimals(i) {
    console.log("#" + i + " " + this.species + ": " + this.name);
}                              */





// Q8 : Append an array to another array
const array1 = ["a", "b"];
const array2 = [0, 1, 2];
// We can use .concatenate method to append array2 to array1 but it will return a new array and will not modify the original array1.

// array1.push(5); // array1 is now ["a", "b", 5]

// array1.push(array2); // array1 is now ["a", "b", 5, [0, 1, 2]]

array1.push.apply(array1, array2); // array1 is now ["a", "b", 0, 1, 2]
console.log(array1);
// OR, array1.push(...array2);





// Q9 : Using apply to enhance Built-in functions

// Find min/max number in an array
const numbers = [5, 6, 2, 3, 7];

console.log(Math.max(5, 6, 2, 3, 7)); // -> 7
console.log(Math.max(numbers)) // -> NaN, because Math.max or min, et., do not accept an array as an argument

console.log(Math.max.apply(null, numbers)); // -> 7, null is passed because here no context is needed.
console.log(Math.max(...numbers)); // -> 7





// Q10 : Bound function
function f() {
    console.log(this);
}

let user = {
    g : f.bind(null),
}

user.g();
/* O/P : global object or window object 

1. bind permanently locks this
When you use f.bind(something), JavaScript creates a brand new function where the this keyword is permanently hardcoded to something.

Once a function is bound, it completely ignores how it is called later. Even though you called it with a dot (user.g()), the user object is ignored because the function was already locked by bind.

2. Passing null to bind
In non-strict mode, JavaScript has a specific fallback rule: if you pass null or undefined as the this context into bind (or call/apply), JavaScript automatically replaces it with the Global Object.   */





// Q11 : Bind Chaining
function f() {
    console.log(this.name);
}

f = f.bind({ name : "Agarwal" }).bind({ name : "Zen" });

f(); // -> Agarwal, because the first bind locks this to { name : "Agarwal" }, and the second bind does not change it because once a function is bound, it cannot be re-bound. So, there's no bind chaining.





// Q12 : Fix the this last line of code to make code work properly
// function checkPassword(success, failed) {
//     let password = prompt("Password?", "");

//     if(password === "rockstar") success();
//     else failed();
// }

// let user2 = {
//     name : "Rasputin",

//     loginSuccessful() {
//         console.log(`${this.name} logged in`);
//     },

//     loginFailed() {
//         console.log(`${this.name} failed to log in`);
//     },
// };

// checkPassword(user2.loginSuccessful, user2.loginFailed); // -> undefined logged in or undefined failed to log in

// // ... your code here ...
// checkPassword(user2.loginSuccessful.bind(user2), user2.loginFailed.bind(user2));
// // OR
// checkPassword(() => user2.loginSuccessful(), () => user2.loginFailed());

/*  Why the original code fails:
When you write checkPassword(user2.loginSuccessful, ...), you are tearing the function away from the user2 object.

Inside checkPassword, the function is received as success and executed as success(). Because there is no object and no dot to the left of the execution, this loses its connection to user2 and defaults to the Global Object (where this.name is undefined).

Why the fixes work:
    The bind fix: .bind(user2) creates a brand new version of the function where this is permanently locked to the user2 object, regardless of how it is executed later.

    The Arrow Function fix: Instead of passing the function directly, you pass an anonymous arrow function. When success() is executed inside checkPassword, it triggers the arrow function, which in turn executes user2.loginSuccessful(). Because the dot is present during the actual execution, this correctly points to user2.        
    

"You said this loses its connection to user2 and defaults to the Global Object (where this.name is undefined).

but shouldn't it be context of checkPassword instead of global object?"

1. The Call-Site Rule
In JavaScript, this is not determined by where the function is defined or who calls it; it is determined by how it is invoked.

When checkPassword executes the success parameter:
function checkPassword(success, failed) {
    // ... logic ...
    success(); // <--- THIS IS THE INVOCATION
}

Look closely at success(). It is being called as a plain function. It has no object to the left of it (no something.success()).

In JavaScript, a plain function call that isn't bound to anything always defaults its this context to the Global Object (in non-strict mode).

2. Functions don't "own" other functions
Even though success() is being executed inside checkPassword, checkPassword is not an object that "owns" the success function.

To JavaScript, the checkPassword function is just a scope (a container for variables), not a context for this. this almost always looks for an Object, not another Function.

Example to prove the point:
If this pointed to the function that called it, then in the example below, this.color would be "Red". But it isn't:
var color = "Blue"; // Global

function callerFunction() {
    this.color = "Red";
    const fn = function() {
        console.log(this.color);
    };
    fn(); 
}

callerFunction(); // Output: "Blue" (or undefined)       */





// Q13 : Partial application for login function
function checkPassword2(ok, fail) {
    let password = prompt("Password?", "");
    if(password === "rockstar") ok();
    else fail();
}

let user3 = {
    name: "Richard",

    login(result) {
        console.log(this.name + (result ? " login successful" : " login failed"));
    }, 
};

// checkPassword2(?, ?);
checkPassword2(user3.login.bind(user3, true), user3.login.bind(user3, false)); // First one is acting as ok callback function and second one is acting as fail callback function. 





// Q14 : Explicit Binding with Arrow Function
const age2 = 10;

var person4 = {
    name : "Nixon", 
    age : 20,
    getAgeArrow : () => console.log(this.age),
    getAge : function() {
        console.log(this.age);
    },
};

var person5 = { age : 24 };

person4.getAge.call(person5); // 24
person4.getAgeArrow.call(person5); // undefined, It doesn't matter if we are adding call, bind, apply anything to this arrow function, it will work as it was working earlier, "this" takes the context of the arrow function from it's parent normal function, which is the global scope in this case.  */





// Question 15 : Polyfill for Call Method(We are creating our own customized call method)
let car1 = {
    color : "Red",
    company : "Ferrari",
}

function purchaseCar(currency, price) {
    console.log(
        `I have purchased ${this.color} - ${this.company} car for ${currency}${price}`
    );
}

// Normal call method
purchaseCar.call(car1, "$", 500000000);

// Creating Polyfill for call method
Function.prototype.myCall = function(context = {}, ...args) {
    // First we check, if this thing we are calling myCall on, is actually a function or not. 
    if(typeof this !== "function") {
        throw new Error(this + " is not a function");
    }

    // Now we add the function we are calling myCall on, as a method of the context object we passed as an argument.
    context.fn = this;

    // Now simply call the function with all the arguments
    context.fn(...args);

    // Now we can delete the function from the context object, because we don't need it anymore.
    delete context.fn;
}

purchaseCar.myCall(car1, "$", 500000000);





// Question 16 : Polyfill for Apply Method
Function.prototype.myApply = function(context = {}, args = []) {
    if(typeof this !== "function") {
        throw new Error(this + " is not a function");
    }


    if(!Array.isArray(args)) {
        throw new Error("arguments are not passed in an array");
    }

    context.fn = this;
    context.fn(...args);
    delete context.fn;
}

purchaseCar.myApply(car1, ["$", 500000000]);





// Question 17 : Polyfill for Bind Method
// Normal bind method
const newFunc1 = purchaseCar.bind(car1, "$", 500000000);
console.log(newFunc1()); 

const newFunc2 = purchaseCar.bind(car1);
console.log(newFunc2("$", 500000000)); 

const newFunc3 = purchaseCar.bind(car1, "$");
console.log(newFunc3(500000000)); 
// All the above work on bind.

// Creating Polyfill for bind method
Function.prototype.myBind = function(context = {}, ...args) {
    if(typeof this !== "function") {
        throw new Error(this + " is not a function");
    }

    context.fn = this;
    return function(...newArgs) {
        return context.fn(...args, ...newArgs);
    }
}

const newFunc4 = purchaseCar.myBind(car1, "$", 500000000);
console.log(newFunc4());