// // Promises(Asynchronous) in JavaScript
// // Synchornous vs Asynchronous Code

// // Syn Code
// console.log("start");
// console.log("This is star")
// console.log("finish")

// // Async Code
// console.log("start");
// setTimeout(() => {
//     console.log("I am a star")
// }, 0);
// console.log("Finish");

// // JS is single threaded language, it executes synchronous code first and then comes to asyncode(Ex : setTimeout(), ), if for ex, our setTimeout takes 0ms, it will execute last.



// console.log("start");
// function importantAction(username) {
//     setTimeout(() => {
//         return `Subscribe to ${username}`;
//     }, 1000);
// }

// const message = importantAction("NV");

// console.log(message); // undefined, because this function is acting as an asynchronous function, this won't return anything immediately. So, this will print undefined.

// console.log("stop");




// // Callbacks(When we pass a function as an argument to another function)
// console.log("start");

// function importantAction2(username, cb) {
//     setTimeout(() => {
//         cb(`Subscribe to ${username}`);
//     }, 1000);   
// }

// const message2 = importantAction2("Roadside Coder", function (message) {
//     console.log(message);
// });

// console.log("stop");
// /* O/P : 
// start
// stop
// Subscribe to Roadside Coder      */




// // When we want our asynchrounous code get executed in a particular order
// console.log("start");

// function importantAction3(username, cb) {
//     setTimeout(() => {
//         cb(`Subscribe to ${username}`);
//     }, 1000);
// }

// function likeTheVideo(video, cb) {
//     setTimeout(() => {
//         cb(`Like the ${video} video`);
//     }, 10);
// }

// function shareTheVideo(video, cb) {
//     setTimeout(() => {
//         cb(`Share the ${video} video`)
//     }, 5);
// }

// const message3 = importantAction3("Roadside Coder", function(message) {
//     console.log(message);

//     likeTheVideo("JS Interview Questions", (action) => {
//         console.log(action);

//         shareTheVideo("JS Interview Questions", (action) => {
//             console.log(action);
//         })
//     })
// })
// // Above, even if not write "const message3 = ", it is fine, it will get executed.

// console.log("stop");




// // But nesting of the callback functions for acheiving an order, made our code messy, forming a pyramid like structure which also called as pyramid of doom. SOLUTION : Promises
// console.log("start");

// const sub = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const result = true; // Try with putting false also.

//         if(result) resolve("Subscribed to Roadside Coder");
//         else reject(new Error("Why aren't you subscrined to Roadside Coder?"));
//     }, 2000);
// });

// sub
//     .then((res) => {    // if the promise is fulfilled, we will get the result in "then"
//         console.log(res);
//     })
//     .catch((err) => {   // if it fails, we will get the result in "catch"
//         console.error(err);
//     });

// console.log("stop");
// /* 1. The Promise constructor takes ONE argument
// The Promise constructor itself only takes one argument: a function called the executor.  
// // The constructor takes ONE argument (the function inside)
// const myPromise = new Promise((resolve, reject) => { 
//     ....
// });


// Technically, the answer is no and yes. Let me break that down.

// 1. The Promise constructor takes ONE argument
// The Promise constructor itself only takes one argument: a function called the executor.

// JavaScript
// // The constructor takes ONE argument (the function inside)
// const myPromise = new Promise((resolve, reject) => { 
//     ...
// });

// 2. The executor function takes TWO parameters
// The function you pass into the constructor is automatically given exactly two arguments by the JavaScript engine.

//     Fixed Count: It is always two. You cannot add a third one (for example, some people wish there was a "progress" argument, but there isn't).

//     The Names: The names resolve and reject are just placeholder names. You can name them whatever you want, and the code will still work. However, using anything else will make your code very confusing for other developers.

// Example of "Non-Standard" Naming:
// // This works perfectly fine, but is bad practice
// const myPromise = new Promise((yes, no) => {
//     const success = true;
//     if (success) {
//         yes("It worked!"); // This is the resolve function
//     } else {
//         no("It failed!");   // This is the reject function
//     }
// });
//     Feature                         Rule
// Constructor Arguments    Exactly 1 (a function).
// Executor Parameters      Exactly 2 (functions provided by JS).
// Parameter Names          Flexible (but resolve/reject is the global standard).
// Parameter Order          "Fixed. The first is always for success, the second for failure."                      */





// console.log("start")

// console.log(Promise.resolve("Subscribed to Roadside Coder")) // This will return the promise with "fullfilled" state

// const sub = Promise.reject("Subscribed to Roadside Coder")
// console.log(sub);
// sub.then((res) => console.log(res)).catch((err) => console.error(err));

// console.log("stop");





