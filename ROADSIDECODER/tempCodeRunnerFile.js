console.log("start");
console.log("This is star")
console.log("finish")

// Async Code
console.log("start");
setTimeout(() => {
    console.log("I am a star")
}, 0);
console.log("Finish");

// JS is single threaded language, it executes synchronous code first and then comes to asyncode(Ex : setTimeout(), )



console.log("start");
function importantAction(username) {
    setTimeout(() => {
        return `Subscribe to ${username}`;
    }, 1000);
}

const message = importantAction("NV");

console.log(message); // undefined, because this function is acting as an asynchronous function, this won't return anything immediately. So, this will print undefined.

console.log("stop");