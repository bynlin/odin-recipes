// ====== Lenis ======
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  anchors: true, // Lenis handles clicks on #links, so the card slides instead of snapping
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// ====== Passenger Counter ======
// document.getElementById(counter-number).innerText

// initialise count as 0
// store count in a variable
let count = 0;

// display count in counter-number
let counterNumber = document.getElementById("counter-number");

function increment() {
  count = count + 1;
  console.log(count);
  counterNumber.innerText = count;
}

// ====== Update Name ======

// 1. Find the button element and store it in a constant named button
// 2. Declare a function named updateName (takes no input, runs only when called)
//    a. Ask the user for a new name and store it in a constant named name
//    b. If user entered a name (didn't cancel):
//       set the button's text to "Hello " followed by the name
// 3. Tell the button to run updateName when it is clicked
//    (pass the function itself, don't call it)

// document.getElementById("profile-greeting").textContent = "Hello" + name + "!"

const button = document.getElementById("profile-greeting");

function updateName() {
  const name = prompt("Enter a new name");
  if (name) {
    button.textContent = `Hello ${name}!`;
  }
}

button.addEventListener("click", updateName);
