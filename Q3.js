function mySetInterval(callback, interval) {
     let timerid;
    let isCleared = false;
function repeat() {
    if (isCleared) return;
    callback();
    timerid = setTimeout(repeat, interval);
}
timerid = setTimeout(repeat, interval);
return timerid;
}

function myClearInterval(id) {
    clearTimeout(id);
    isCleared = true;
}
module.exports = { mySetInterval, myClearInterval };