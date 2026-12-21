const card = document.getElementById("card");
const front = document.getElementById("front");
const inside = document.getElementById("inside");
const toggle = document.getElementById("toggle");
const printButton = document.getElementById("print");

function setOpen(open) {
  front.hidden = open;
  inside.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Voir le recto" : "Ouvrir la carte";
  card.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setOpen(inside.hidden);
});

printButton.addEventListener("click", () => {
  window.print();
});
