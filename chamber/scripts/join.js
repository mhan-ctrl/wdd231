const buttons = document.querySelectorAll("[data-modal]");
const closeButtons = document.querySelectorAll(".close-modal")
const modals = document.querySelectorAll("dialog");
const timestamp = document.querySelector("#timestamp")

timestamp.value = new Date().toISOString();

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const modalID = button.dataset.modal;
        const modal = document.getElementById(modalID);

        modal.showModal();
    });
});

closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});

modals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
});