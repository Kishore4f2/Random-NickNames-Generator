
let btn = document.getElementById("btn");
let result = document.getElementById("result");

let nicknames = [
  "King",
  "Boss",
  "Legend",
  "Star",
  "Hero",
  "Rockstar",
  "Champ",
  "Tiger",
  "Lion",
  "Pro"
];

btn.addEventListener("click", () => {
  let name = document.getElementById("name").value.trim();

  if (name === "") {
    result.textContent = "Please enter a name!";
    return;
  }

  let randomNick = nicknames[Math.floor(Math.random() * nicknames.length)];
  result.textContent = `${name} the ${randomNick}`;
});



