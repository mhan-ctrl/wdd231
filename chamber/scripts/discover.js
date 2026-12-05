import { interests } from "../data/interest.mjs";
const container = document.querySelector("#interest");

interests.forEach((interest) => {
    const card = document.createElement("section");
    card.classList.add("interest-card");

    card.innerHTML = `
    <h2>${interest.name}</h2>
    <p>Location: ${interest.address}</p>
    <p>Description: ${interest.description}</p>
    <img src="${interest.image}" alt="${interest.name}" class="interest-image">
    <button id="learn-more">Learn More</button>
    `;

    const button = card.querySelector("button");

    button.addEventListener("click", () => {
        window.location.href = interest.link;
    });

    container.appendChild(card);
});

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
        message.textContent = (`Back so soon! Awesome!`);
    } else if (daysSince === 1) {
        message.textContent = (`You last visited ${daysSince} day ago.`);
    } else {
        message.textContent = (`You last visited ${daysSince} days ago.`);
    };
}

localStorage.setItem("lastVisit", currentVisit.toISOString());