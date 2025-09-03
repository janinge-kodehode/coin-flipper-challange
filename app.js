const randNumb = Math.floor(Math.random() * 2) + 1;
const divText = document.getElementById("headOrTail");
const button = document.getElementById("myBtn");

button.addEventListener("click", (n) => {
  if (n === 1) {
    divText.textContent = "Tails";
    return "Tails";
  } else {
    divText.textContent = "Heads";
    return "Heads";
  }
});
