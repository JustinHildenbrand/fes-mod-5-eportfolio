// template template_4n6plks
// service service_zr1ntpj
// user or public key 9CiZnuwaUrz4towXs

function contact(event) {
  event.preventDefault();

  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");

  // Show spinner while waiting
  loading.classList += " modal__overlay--visible";

  // Set up promise for email service.
  emailjs
    .sendForm(
      "service_zr1ntpj",
      "template_4n6plks",
      event.target,
      "9CiZnuwaUrz4towXs",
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

  // Fake the emailjs promise
  setTimeout(() => {
    console.log("it_worked_1b");
  }, 1000);

  //
}
