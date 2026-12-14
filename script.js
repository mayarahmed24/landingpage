const form = document.getElementById("orderForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  msg.style.display = "block";
  form.reset();
});