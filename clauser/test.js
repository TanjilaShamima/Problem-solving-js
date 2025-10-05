const counter = () => {
    let counter = 0;
    return () => {
        counter ++;
        return counter;
    }
};

const count = counter();
console.log(count());
console.log(count());
console.log(count());
console.log(counter()());
console.log(counter()());

// eikhane keno protibar console log 1 holona
// karon protibar notun counter function create hocche, jar karone counter er value 0 theke suru hocche
// ha taito 1 bar increment hobe tai bar bar 1 asha uchit
