const url = 'https://mhan-ctrl.github.io/wdd231/finalproject/data/model.json';
const cards = document.querySelector("#cards");

async function getAiData() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        displayAiData(data.companies)
    } catch (error) {
        console.error(error);
    }
}

getAiData();

const displayAiData = (companies) => {
    companies.forEach(company => {
        const card = document.createElement('section');
        const name = document.createElement('h2');
        const date = document.createElement('span');
        const description = document.createElement('div');
        description.classList.add("description");

        name.textContent = `${company.name}`;
        date.textContent = `Year Founded: ${company.founding}`;
        description.innerHTML = `
        <p>Model: ${company.model}</p>
        <p class="describe">${company.description}</p>`;
        card.appendChild(name);
        card.appendChild(date);
        card.appendChild(description);
        cards.appendChild(card);
    });
}