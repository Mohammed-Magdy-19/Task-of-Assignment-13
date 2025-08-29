function digitalClock() {
    let now = new Date();
    let hours = now.getHours();
    let statusText = (hours >= 12)? 'PM' : 'AM';

    if (statusText === 'PM') {
        hours -= 12;
        (hours === 0)?  (hours = 12) : hours ;
    }
    if (statusText === 'AM' && hours === 0) hours = 12;

    hours = hours.toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');

    let clock = document.getElementById('clock');
    clock.textContent = `${hours} : ${minutes} : ${seconds} ${statusText}`;

    const daysOnTheWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June","July",
                    "August", "September", "October", "November", "December"];

    let dayOfMonth = now.getDate(); 
    let thisDay = daysOnTheWeek[now.getDay()];  
    let thisMonth = months[now.getMonth()];    
    let thisyear = now.getFullYear();

    let date = document.getElementById('date');
    date.textContent = `${thisDay} , ${dayOfMonth} ${thisMonth}  ${thisyear}`;
}
digitalClock();
setInterval(digitalClock, 1000);




