//#region Burger menu
const openMenuBtn = document.querySelector(".open-menu-btn");
const header = document.querySelector(".header");
const body = document.body;
const closeMenuBtn = document.querySelector(".close-menu-btn");
const menuLinks = document.querySelectorAll(".mobile-nav-link");
const overlay = document.querySelector(".overlay");
const socialLinks = document.querySelectorAll(".mobile-soc-link");

// Open menu
openMenuBtn.addEventListener("click", () => {
  header.classList.add("menu-open");
  body.classList.add("no-scroll");
  openMenuBtn.setAttribute("aria-expanded", "true");
});

// Close menu
function closeMenu() {
  header.classList.remove("menu-open");
  body.classList.remove("no-scroll");
  openMenuBtn.setAttribute("aria-expanded", "false");
}

closeMenuBtn.addEventListener("click", closeMenu);

menuLinks.forEach((menuLink) => {
  menuLink.addEventListener("click", closeMenu);
});

// Close on Soc-icon
socialLinks.forEach((socialLink) => {
  socialLink.addEventListener("click", closeMenu);
});

// Close on Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Close on overlay click
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    closeMenu();
  }
});

// Close on resize
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    closeMenu();
  }
});
//#endregion

//#region Form

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);

  const data = {};

  for (const item of formData) {
    const [key, value] = item;
    data[key] = value;
  }
  const hasEmptyField = Object.values(data).some((value) => !value.trim());

  if (hasEmptyField) {
    Swal.fire({
      title: "Missing information",
      text: "Please fill in all fields.",
      icon: "warning",
      confirmButtonColor: "#1b414b",
      confirmButtonText: "Ok",
    });
    return;
  }

  const accessKey = "001a749f-1db4-4cf4-81d6-d3d1c7307238";
  data.access_key = accessKey;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Something went wrong.");
    }

    const result = await response.json();

    Swal.fire({
      title: "Thank you!",
      text: "We'll contact you shortly to discuss your yacht rental.",
      imageUrl: "../images/hero/hero-bg.jpg",
      imageWidth: 360,
      imageAlt: "Yacht image",
      confirmButtonColor: "#1b414b",
    });

    contactForm.reset();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      confirmButtonColor: "#1b414b",
    });
  }
});
//#endregion
