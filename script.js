const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const interest = form.elements.interest.value;
  const message = form.elements.message.value.trim();
  const text = `Hello PL Academy,\n\nName: ${name}\nEmail: ${email || "Not provided"}\nArea of interest: ${interest}\nMessage: ${message}`;
  const whatsappUrl = `https://wa.me/917053618311?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener");
});
