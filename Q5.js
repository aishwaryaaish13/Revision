function createCountdown(seconds,onTick,onComplete){
    let remaining = seconds;
    const timerId=null;
    let startTime= Date.now();
    let paused=false;
    function tick(){
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        remaining = seconds - elapsed;
        if(remaining <= 0){
            clearTimeout(timerId);
            onTick(0);
            onComplete();
        } else{
            onTick(remaining);
            timerId = setTimeout(tick, 1000);
        }
    }
    timerId = setTimeout(tick, 1000);
    return {
        pause(){
            if(!paused){
                clearTimeout(timerId);
                seconds = remaining;
                paused=true;
            }
        },
        resume(){
            if(paused){
                startTime = Date.now();
                    timerId = setTimeout(tick, 1000);
                paused=false;
            }
        }
};
}module.exports = createCountdown;