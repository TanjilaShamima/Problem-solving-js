const debunce = (fn, delay) => {
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    }
}
// usage
const handleResize = () => {
    console.log('Resized to: ', window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', debunce(handleResize, 500));
// The handleResize function will be called only after the user has stopped resizing the window for 500 milliseconds.
// This prevents the function from being called too frequently during rapid resize events.