const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const res = Object.fromEntries(formData);
    const json = JSON.stringify(res);

    fetch("https://formspree.io/f/mgopgvqr", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((response) => {
      if (response.ok) {
        alert("Message sent successfully!");
        form.reset();
      } else {
        alert("Failed to send message. Please try again.");
      }
    });
  });
}

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const openIcon = document.getElementById("open-icon");
const closeIcon = document.getElementById("close-icon");

hamburger.addEventListener("click", function () {
  // Toggle menu open/close
  navLinks.classList.toggle("open");

  // Swap icons
  const isOpen = navLinks.classList.contains("open");
  openIcon.style.display = isOpen ? "none" : "block";
  closeIcon.style.display = isOpen ? "block" : "none";
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    openIcon.style.display = "block";
    closeIcon.style.display = "none";
  });
});
