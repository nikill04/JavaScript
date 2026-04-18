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

// // JS is single threaded language, it executes synchronous code first and then comes to asyncode(Ex : setTimeout(), ), if for ex, even though our setTimeout takes 0ms, it will execute last.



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





// console.log("start");

// function importantAction(username) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Subscribe to ${username}`);
//         },1000);
//     });
// }

// function likeTheVideo(video) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Like the ${video} video`);
//         }, 1000);
//     });
// }

// function shareTheVideo(video) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Share the ${video} video`);
//         }, 1000);
//     });
// }


// importantAction("Roadside Coder")
//     .then((res) => {
//         console.log(res);

//         likeTheVideo("JS Interview Questions").then((res) => {
//             console.log(res);

//             shareTheVideo("JS Interview Questions").then((res) => {
//                 console.log(res);
//             })
//         })
//     })
//     .catch((err) => console.log(err));
// // The above is much more cleaner, but it is still forming that pyramid like structure.

// // To overcome that, we can use promises chaining.
// importantAction("Roadside Coder") 
//     .then((res) => {
//         console.log(res);
//         return likeTheVideo("JS Interview Questions"); // returning a promise
//     })
//     .then((res) => {
//         console.log(res);
//         return shareTheVideo("JS Interview Questions");
//     })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => console.log(err));
// // But the above is also looking a pretty length way to do it.

 
// // We can use PROMISE COMBINATORS(These helps us to execute more than one promise at one time and then return the result accordinly)

// // Promise.all (if we provide multiple promises to this, then it's gonna run all of the promises in paralle and at the end it returns an array of all the fulfilled promises. Even if one promise fails then it fails all the promise.all and returns the first failed promise)
// Promise.all([
//     importantAction("Roadside Coder"),
//     likeTheVideo("JS Interview Questions"),
//     shareTheVideo("JS Interview Questions"),
// ])
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log('error: Promises failed', err)
//     })
// // Try with reject instead of resolve in one or more of the above three funtions

// // Promise.race (it works similar to Promise.all, but it returns only one promise i.e., that promise which executes first, either it can be resolved one or rejected one, it only cares about the first one)
// Promise.race([
//     importantAction("Roadside Coder"),
//     likeTheVideo("JS Interview Questions"),
//     shareTheVideo("JS Interview Questions"),
// ])
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log("Error: Promises failed", err);
//     })
// // Try also with reject instead of resolve in one or more of the above three funtions and also with different times

// // Promise.allSettled (Unlike Promise.all it returns an array of ALL the returned promises even if some of them gets failed.)
// Promise.allSettled([
//     importantAction("Roadside Coder"),
//     likeTheVideo("JS Interview Questions"),
//     shareTheVideo("JS Interview Questions"),
// ])
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log("Error: Promises failed", err);
//     })
// // Try with reject instead of resolve in one or more of the above three funtions

// // Promise.any (This one returns only the first fulfilled promise, if all gets failed then only it throws an error(Error: Promises failed AggregateError: All promises were rejected))
// Promise.any([
//     importantAction("Roadside Coder"),
//     likeTheVideo("JS Interview Questions"),
//     shareTheVideo("JS Interview Questions"),
// ])
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log("Error: Promises failed", err);
//     })
// // Try also with reject instead of resolve in one or more of the above three funtions and also with different times


// // async - await
// const result = async() => {
//     try {
//         const message1 = await importantAction("Roadside Coder");
//         console.log(message1);

//         const message2 = await likeTheVideo("JS Interview Questions");
//         console.log(message2);

//         const message3 = await shareTheVideo("JS Interview Questions");
//         console.log(message3);
//     } catch (error) {
//         console.log("Promises Failed", error);
//     }
// };
// // Try also with reject instead of resolve in one or more of the above three funtions and also with different times

// result();


// console.log("stop");














// Q1 : What's the Output?
console.log("start");

const promise1 = new Promise((resolve, reject) => {
    console.log(1);
    resolve(2);
});

promise1.then((res) => {
    console.log(res);
})

console.log("end");
/* O/P :
start
1
end
2 */
