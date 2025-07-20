const endDate = new Date("11 july, 2025 20:00:00").getTime();
const startDate = new Date().getTime();

function updateTimer() {
    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    //calculate days, mins, hrs, secs
    // 1 day = 24 * 60 *60 *1000 ms
    const oneDayInMillSec = 24 * 60 *60 *1000;
    const oneHourInMillSec = 60 *60 *1000;
    const oneMinInMillSec = 60 *1000;
    const oneSecInMillSec = 60 *1000;

    const days = Math.floor(distancePending / (oneDayInMillSec));
    const hrs = Math.floor(distancePending / ( oneDayInMillSec) / (oneHourInMillSec));
    const mins = Math.floor(distancePending / (oneDayInMillSec) / (oneMinInMillSec));
    const secs = Math.floor(distancePending / ( oneDayInMillSec) /(oneSecInMillSec));

    //populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("mins").innerHTML = mins;
    document.getElementById("secs").innerHTML = secs;

}

setInterval(updateTimer, 1000);