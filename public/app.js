const questionCard = document.querySelector("#question-card");
const formCard = document.querySelector("#form-card");
const successCard = document.querySelector("#success-card");
const noButton = document.querySelector("#no-button");
const yesButton = document.querySelector("#yes-button");
const form = document.querySelector("#date-form");
const ticketDate = document.querySelector("#ticket-date");
const ticketTime = document.querySelector("#ticket-time");
const ticketPlan = document.querySelector("#ticket-plan");

let escapeCount = 0;

function moveNoButton() {
  escapeCount += 1;
  const margin = 16;
  const maxLeft = Math.max(margin, window.innerWidth - noButton.offsetWidth - margin);
  const maxTop = Math.max(margin, window.innerHeight - noButton.offsetHeight - margin);

  noButton.classList.add("is-escaping");
  noButton.style.left = `${Math.round(margin + Math.random() * (maxLeft - margin))}px`;
  noButton.style.top = `${Math.round(margin + Math.random() * (maxTop - margin))}px`;
  noButton.style.setProperty("--no-shift", "0px");
  noButton.style.setProperty("--no-scale", "1");
  noButton.style.setProperty("--no-rotate", `${Math.min(escapeCount * 5, 25)}deg`);
}

noButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveNoButton();
});

noButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    moveNoButton();
  }
});

yesButton.addEventListener("click", () => {
  questionCard.classList.add("is-hidden");
  formCard.classList.remove("is-hidden");
  formCard.querySelector("select").focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  ticketDate.textContent = data.date;
  ticketTime.textContent = data.time;
  ticketPlan.textContent = data.plan;
  formCard.classList.add("is-hidden");
  successCard.classList.remove("is-hidden");
});
