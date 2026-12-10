const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = new Date();
const message = document.querySelector("#time-since");

if (lastVisit === null) {
    message.textContent = ("Welcome! Let us know if you have any questions.");
} else {
    const previousDate = new Date(lastVisit);
    const difference = currentVisit - previousDate;
    const daysSince = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (daysSince < 1) {
        message.textContent = (`Back so soon! Awesome! Enjoy the NASA APOD!`);
    } else if (daysSince === 1) {
        message.textContent = (`You last visited ${daysSince} day ago. Enjoy the NASA APOD!`);
    } else {
        message.textContent = (`You last visited ${daysSince} days ago. Enjoy the NASA APOD!`);
    };
}

localStorage.setItem("lastVisit", currentVisit.toISOString());