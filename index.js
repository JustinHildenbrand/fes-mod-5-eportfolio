// Variables

const scaleFactor = 1 / 20;
let isModalOpen = false;
let contrastToggle = false;

// Background mouse animation
function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x_pos = event.clientX * scaleFactor;
  const y_pos = event.clientY * scaleFactor;
  // console.log(x_pos + ", " + y_pos);

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2;
    const invertOdd = isOdd ? -1 : 1;
    shapes[i].style.transform =
      `translate(${x_pos * invertOdd}px, ${y_pos * invertOdd}px) rotate(${((x_pos + y_pos) * invertOdd) / scaleFactor}deg)`;
  }
}

// Dark or light mode.

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += " dark-theme";
  } else {
    document.body.classList.remove("dark-theme");
  }
}

// Use an external service for a user to send an email via form.

function contact(event) {
  event.preventDefault();

  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");

  // Show spinner while waiting
  loading.classList += " modal__overlay--visible";

  // Set up promise for email service.
  emailjs
    .sendForm(
      "service_zr1ntpj", // Service ID
      "template_4n6plks", // Template ID
      event.target,
      "9CiZnuwaUrz4towXs", // Public key
    )
    .then(() => {
      // Make loading screen invisible.
      loading.classList.remove("modal__overlay--visible");

      // Make success screen visible.
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      // Make loading screen invisible.
      loading.classList.remove("modal__overlay--visible");

      // Let user know if something goes wrong.
      alert(
        "The email service is temporarily unavailable.  Please contact me directly at jrvhildenbrand@gmail.com",
      );
    });
}

// Toggle the modal on and off.

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}
