// Debouncing And Throttling in JS
/* 
Q1 : Create a button UI and add debounce as follows =>
        --> Show "Button Pressed <X> Times" every time button is pressed
        --> Increase "Triggered <Y> Times" count after 800ms of debounce        */

const btn = document.querySelector(".increment_btn")
const btnPress = document.querySelector(".increment_pressed")
const count = document.querySelector(".increment_count");

var pressedCount = 0;
var triggerCount = 0;

/* _.debounce(func, [wait=0], [options={}]),
 This is the debounce function we are importing from loadash directly, This takes a callback function and a wait time(here it is 800ms).   */
const debouncedCount = _.debounce(() => {
    count.innerHTML = ++triggerCount;
}, 800)

btn.addEventListener("click", () => {
    btnPress.innerHTML = ++pressedCount;
    debouncedCount();
});





/* 
Q2 : Create a button UI and add throttle as follows =>
        --> Show "Button Pressed <X> Times" every time button is pressed
        --> Increase "Triggered <Y> Times" count after 800ms of throttle        */

const btn2 = document.querySelector(".increment_btn2");
const btnPress2 = document.querySelector(".increment_pressed2");
const count2 = document.querySelector(".increment_count2");

var pressedCount2 = 0;
var triggerCount2 = 0;

const start = new Date().getTime();

/* _.throttle(func, [wait=0], [options={}])  */
const throttledCount = _.throttle(() => {
    const now = new Date().getTime()
    console.log(now - start);

    count2.innerHTML = ++triggerCount2;
}, 800)

btn2.addEventListener("click", () => {
    btnPress2.innerHTML = ++pressedCount2;
    throttledCount();
})