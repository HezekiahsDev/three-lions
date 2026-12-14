const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const bookingForm = document.querySelector("#booking-form");
const formNote = document.querySelector("#form-note");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open menu" : "Close menu";
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Open menu";
    navigation.classList.remove("is-open");
  }
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const details = new FormData(bookingForm);
    const message = [
      `Hello, my name is ${details.get("name")}.`,
      `Email: ${details.get("email")}.`,
      `I'm reaching out about: ${details.get("inquiry")}.`,
      "",
      details.get("message"),
    ].join("\n");
    const smsLink = document.createElement("a");
    smsLink.href = `sms:+13174395839?body=${encodeURIComponent(message)}`;
    smsLink.click();

    formNote.textContent = "Your SMS app should open with your enquiry ready. If it doesn’t, call +1 317 439 5839 or +1 313 782 3379.";
    formNote.setAttribute("role", "status");
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
