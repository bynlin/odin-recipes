"use strict";

// ====== Lenis ======
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  //  anchors: true, // Lenis handles clicks on #links, so the card slides instead of snapping
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// ====== Smooth Anchor Links ======
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');

  if (!link) return;

  const target = document.querySelector(link.getAttribute("href"));

  if (!target) return;

  event.preventDefault();

  history.pushState(null, "", link.hash);
  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 0;

  lenis.scrollTo(target, {
    duration: 1.2,
    offset: -(headerHeight + 2 * 16),
  });
});

// ====== Passenger Counter ======
// document.getElementById(counter-number).innerText

// Initialise count as 0
// Store count in a variable
let count = 0;

// Select the elements we need from the HTML
const counterNumber = document.getElementById("counter-number");
const incrementBtn = document.getElementById("increment-btn");

function increment() {
  // Reassign count: add 1 to its current value
  count = count + 1;
  // Update the innerText property of the counter element,
  // which changes what's shown on the page (the DOM)
  counterNumber.innerText = count;
}
// Tell the button to run the increment function when it is clicked
// (pass the function itself, without parentheses, so it isn't called right away)
// If i write increment with parentheses, the increment function will run straight away instead
if (incrementBtn) {
  incrementBtn.addEventListener("click", increment);
}

// save-btn is not done yet

// ====== Update Name ======

// 1. Find the button element and store it in a constant named button
// 2. Declare a function named updateName (takes no input, runs only when called)
//    a. Ask the user for a new name and store it in a constant named name
//    b. If user entered a name (didn't cancel):
//       set the button's text to "Hello " followed by the name
// 3. Tell the button to run updateName when it is clicked
//    (pass the function itself, don't call it)

// document.getElementById("profile-greeting").textContent = "Hello" + name + "!"

const greetingBtn = document.getElementById("profile-greeting");

function updateName() {
  const name = prompt("Enter a new name");
  if (name) {
    greetingBtn.textContent = `Hello ${name}!`;
  }
}

if (greetingBtn) {
  greetingBtn.addEventListener("click", updateName);
}

// ====== Like Button and Counter ======

// Task: Clicking Like buttons will make its corresponding counter display increase by 1

// = Declare Variables
const likeButtons = document.querySelectorAll(".like-button");

// = Declare function
function addLike(event) {
  const clickedButton = event.target;

  // = .closest(".counter-profile") starts at the button and walks up until it finds the surrounding counter-profile box.
  const post = clickedButton.closest(".counter-profile");

  // = post.querySelector(".like-counter") searches only inside that box, so it can’t grab the other post’s counter.
  const counter = post.querySelector(".like-counter");

  // = Number(...) is needed because text on a page is a string. Without it, "0" + 1 becomes "01" instead of 1.
  counter.textContent = Number(counter.textContent) + 1;
}

// = Method Call
for (const button of likeButtons) {
  button.addEventListener("click", addLike);
}

const myInt = 5;
const myFloat = 6.667;
myInt;
myFloat;

const myInteger = -5;
const myFloater = 3.333;
myInteger;
myFloater;

console.log(typeof myInt);
console.log(typeof myFloat);

const lotsOfDecimal = 1.7665849587;
console.log(lotsOfDecimal);
const twoDecimalPlaces = lotsOfDecimal.toFixed(2);
console.log(twoDecimalPlaces);

let myNumber = "74";
myNumber += 3; // It is shorthand that adds the value on the right (3) to the variable on the left (myNumber) and assigns the new sum back to myNumber
console.log(myNumber);
console.log(typeof myNumber);

myNumber = Number(myNumber) + 3;
console.log(myNumber);

console.log(10 + 7); // 17
console.log(9 * 8); // 72
console.log(60 % 3); // 0

const num1 = 10;
const num2 = 50;
console.log(9 * num1); // 90
console.log(num1 ** 3); // 1000
console.log(num2 / num1); // 5

console.log(5 + 10 * 3); // 35
console.log((num2 % 9) * num1); // 50 ((5)*10)
console.log(num2 + num1 / 8 + 2); // 53.25 (50 + (10/8) + 2) PEMDAS

console.log(4 + 2 ** 3);
console.log((4 + 2) ** 3);

let num3 = 4;
console.log(num3++); // browser first returns current value of 4
console.log(num3); // browser then returns increment valued of 5

let num4 = 6;
console.log(num4--); //browser first returns current value of 6
console.log(num4); // browser then returns decrement value of 5

let num5 = 8;
console.log(++num5); // browser returna increment value of 9
console.log(num5); // 9
console.log(--num5); // 8
