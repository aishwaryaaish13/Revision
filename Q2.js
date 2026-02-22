function createRateLimiter(limit, interval) {
    let count = 0;
    setInterval(() => {
        count = 0;
    }, interval);

    return function() {
        if (count < limit) {
            count++;
            return true; 
        } else {
            return false; 
        }
    };
}
module.exports = createRateLimiter;