
// Q11 : Bind Chaining
function f() {
    console.log(this.name);
}

f = f.bind({ name : "Agarwal" }).bind({ name : "Zen" });

f(); // -> Agarwal, because the first bind locks this to { name : "Agarwal" }, and the second bind does not change it because once a function is bound, it cannot be re-bound. So, there's no bind chaining.