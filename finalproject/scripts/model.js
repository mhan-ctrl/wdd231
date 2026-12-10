const url = 'https://mhan-ctrl.github.io/wdd231/finalproject/data/ai.json';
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
        const modal = document.createElement('dialog')
        const brief = document.createElement('div');

        card.classList.add("ai-cards");
        brief.classList.add("brief");

        name.textContent = company.name;

        date.textContent = `Founding Date: ${company.founding}`;

        const closeButton = document.createElement('button');
        const modalName = document.createElement('h2');
        const modalDescription = document.createElement('p');

        closeButton.textContent = "Close";
        closeButton.classList.add("close-modal");

        modalName.textContent = company.name;
        modalDescription.textContent = company.description;

        modal.appendChild(closeButton);
        modal.appendChild(modalName);
        modal.appendChild(modalDescription);

        card.addEventListener("click", () => {
            modal.showModal();
        });

        closeButton.addEventListener("click", (event) => {
            event.stopPropagation();
            modal.close();
        });

        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                modal.close();
            }
        });

        // Company details
        const model = document.createElement('p');
        const location = document.createElement('p');

        model.textContent = `Model: ${company.model}`;
        location.textContent = `Locations: ${company.headquarters}`;

        brief.appendChild(model);
        brief.appendChild(location);
        
        card.appendChild(name);
        card.appendChild(date);
        card.appendChild(brief);
        
        cards.appendChild(card);
        document.body.appendChild(modal);
    });
}