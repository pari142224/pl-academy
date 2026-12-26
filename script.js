const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-topic]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.getElementById("interest");
    if (select) select.value = link.dataset.topic;
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const config = window.PL_ACADEMY_CONFIG || {};
  const number = (config.whatsappNumber || "").replace(/\D/g, "");
  if (!number || number.includes("XXXXXXXXXX")) {
    alert("Use the WhatsApp QR code or Connect on WhatsApp link in the contact section. Add your full WhatsApp number in config.js if you want pre-filled enquiry messages.");
    window.open("https://wa.me/qr/ZJ36GNMPQX6MO1?s=t", "_blank", "noopener,noreferrer");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello PL Academy,",
    "",
    "I would like to make an enquiry.",
    "Name: " + data.get("name"),
    "Email: " + data.get("email"),
    "Interested in: " + data.get("interest"),
    "Message: " + data.get("message")
  ].join("\n");
  window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
});
