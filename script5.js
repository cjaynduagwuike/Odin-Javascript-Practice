const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

const p = document.createElement("p");
p.textContent = "Hey I'm red!";
p.style.color = "red";

const heading3 = document.createElement("h3");
heading3.textContent = "I'm a blue h3!";
heading3.style.color = "blue";

const div = document.createElement("div");
div.style.borderColor = "red";
div.style.borderStyle = "solid";

const heading1 = document.createElement("h1");
heading1.textContent = "I'm in a div";

const pindiv = document.createElement("p");
pindiv.textContent = "ME TOO!";

container.appendChild(content);
container.appendChild(p);
container.appendChild(heading3);
div.appendChild(heading1);
div.appendChild(pindiv);
container.appendChild(div);
