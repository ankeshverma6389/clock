const time = document.getElementById("time");
const timeformate = document.getElementById("timeformate");
document.addEventListener('DOMContentLoaded', () => {
    setInterval(showtime, 100);
});
const showtime = () => {
    let date = new Date();
    let hr = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();
    hr = hr < 10 ? `0${hr}` : hr;
    min = min < 10 ? `0${min}` : min;
    sec = sec < 10 ? `0${sec}` : sec;
    timeformate.innerHTML = hr > 12 ? "PM" : "AM";
    time.innerHTML = `${hr},${min},${sec}`;
};