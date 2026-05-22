import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {

  let cardSymbol = ["♦", "♥", "♠", "♣"];
  let numbers = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let randomSuit =
    cardSymbol[Math.floor(Math.random() * cardSymbol.length)];

  let randomNumber =
    numbers[Math.floor(Math.random() * numbers.length)];

  document.querySelector("#top-suit").innerHTML = randomSuit;
  document.querySelector("#bottom-suit").innerHTML = randomSuit;
  document.querySelector("#card-number").innerHTML = randomNumber;
if (randomSuit === "♦" || randomSuit === "♥") {

  document.querySelector("#top-suit").style.color = "red";
  document.querySelector("#bottom-suit").style.color = "red";

}
};
