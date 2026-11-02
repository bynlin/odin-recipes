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

// Passenger Counter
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
