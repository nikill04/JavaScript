// Debouncing And Throttling in JS
/* 
Q1 : Create a button UI and add debounce as follows =>
        --> Show "Button Pressed <X> Times" every time button is pressed
        --> Increase "Triggered <Y> Times" count after 800ms of debounce        */

const btn1 = document.querySelector(".increment_btn")
const btnPress1 = document.querySelector(".increment_pressed")
const count1 = document.querySelector(".increment_count");

// var pressedCount = 0;
// var triggerCount = 0;

// /* _.debounce(func, [wait=0], [options={}]),
//  This is the debounce function we are importing from loadash directly, This takes a callback function and a wait time(here it is 800ms).   */
// const debouncedCount = _.debounce(() => {
//     count.innerHTML = ++triggerCount;
// }, 800)

// btn.addEventListener("click", () => {
//     btnPress.innerHTML = ++pressedCount;
//     debouncedCount();
// });





/* 
Q2 : Create a button UI and add throttle as follows =>
        --> Show "Button Pressed <X> Times" every time button is pressed
        --> Increase "Triggered <Y> Times" count after 800ms of throttle        */

const btn2 = document.querySelector(".increment_btn2");
const btnPress2 = document.querySelector(".increment_pressed2");
const count2 = document.querySelector(".increment_count2");

// var pressedCount2 = 0;
// var triggerCount2 = 0;

// const start = new Date().getTime();

// /* _.throttle(func, [wait=0], [options={}])  */
// const throttledCount = _.throttle(() => {
//     const now = new Date().getTime()
//     console.log(now - start);

//     count2.innerHTML = ++triggerCount2;
// }, 800)

// btn2.addEventListener("click", () => {
//     btnPress2.innerHTML = ++pressedCount2;
//     throttledCount();
// })





// Q3 - Create Debounce() Polyfill Implementation

var triggerCount1 = 0;
var pressedCount1 = 0;

const myDebounce = (cb, delay) => {
    let timer;

    return (...args) => {
        if(timer) clearTimeout(timer);

        timer = setTimeout(() => {
            cb(...args);
        }, delay)
    }
}

const debounce = myDebounce(() => {
    count1.innerHTML = ++triggerCount1;
}, 1000);

btn1.addEventListener("click", () => {
    btnPress1.innerHTML = ++pressedCount1;
    debounce();
})





// Q4 - Create Throttle() Polyfill Implementation
var triggerCount2 = 0;
var pressedCount2 = 0;

const myThrottle = (cb, d) => {
    let last = 0;

    return (...args) => {
        let now = new Date().getTime();
        if(now - last < d) return;

        last = now;
        return cb(...args);
    }
}

var throttled = myThrottle(() => {
    triggerCount2 += 1;
    count2.innerHTML = triggerCount2;
}, 1000);

btn2.addEventListener("click", () => {
    btnPress2.innerHTML = ++pressedCount2;
    throttled();
})