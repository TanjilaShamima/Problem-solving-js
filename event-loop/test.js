// event loop
// micro task
// macro task

//microtask
//Promise (.then, .catch, .finally)
//MutationObserver


// macrotask
// setTimeout
// setInterval
// I/O
// close events
// UI events


// synchronous
// regular function calls
// variable assignments
// control flow statements (if, for, while)
// function declarations and expressions
// microtasks
// Promise (.then, .catch, .finally)
// MutationObserver
// queueMicrotask
// process.nextTick
// macrotask
// setTimeout
// setInterval
// I/O
// close events
// UI events

console.log('A'); // synchronous
setTimeout(() => { // macrotask
    console.log('b');
}, 1000);

Promise.resolve().then(() => { // microtask + macrotask
    setTimeout(() => {
        console.log('c');
    }, 1000);
});

Promise.resolve().then(() => { // microtask
    console.log('d');
});

new Promise((resolve) => {
    console.log('e'); // synchronous
    resolve();
}).then(() => {
    console.log('f'); // microtask
});

console.log('g'); // synchronous

// output:
// A
// e
// g
// d
// f
// b
// c
