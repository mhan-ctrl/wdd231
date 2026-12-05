import { interests } from "../data/interest.mjs";
const container = document.querySelector("#interest");

interests.forEach((interest) => {
    const card = document.createElement("section");
    card.classList.add("interest-card");

    card.innerHTML = `
    <h2>${interest.name}</h2>
    <p>Location: ${interest.address}</p>
    <p>Description: ${interest.description}</p>
    <img src="${interest.image}" alt="${interest.name}">
    <button id="learn-more">Learn More</button>
    `;

    const button = card.querySelector("button");

    button.addEventListener("click", () => {
        window.location.href = interest.link;
    });

    container.appendChild(card);
});