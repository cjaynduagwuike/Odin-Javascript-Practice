// the JavaScript file
// METHODS 2 & 3
function alertFunction() {
  alert("YAY! YOU DID IT!");
}
const btn = document.querySelector("#btn");

// METHOD 2
btn.onclick = alertFunction;

// METHOD 3
btn.addEventListener("click", alertFunction);

btn.addEventListener("mouseover", function (e) {
  e.target.style.backgroundColor = "red";
});

btn.addEventListener("mouseleave", function (e) {
  e.target.style.backgroundColor = "blue";
});

btn.addEventListener("mousedown", function (e) {
  e.target.style.backgroundColor = "purple";
});

// buttons is a node list. It looks and acts much like an array.
const buttons = document.querySelectorAll("button");

// we use the .forEach method to iterate through each button
buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    alert(button.id);
  });
});
