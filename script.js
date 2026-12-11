const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  header.style.boxShadow = window.scrollY > 10
    ? "0 8px 30px rgba(8, 38, 59, 0.08)"
    : "none";
}, { passive: true });

const bookingForm = document.querySelector("#booking-form");
const areaSelect = document.querySelector("#area");
const tankerSelect = document.querySelector("#tankers");
const bookingTotal = document.querySelector("#booking-total");
const dateInput = document.querySelector("#preferred-date");

const updateTotal = () => {
  const rate = Number(areaSelect.value.split("|")[1]);
  bookingTotal.textContent = `₹${rate * Number(tankerSelect.value)}`;
};

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];

dateInput.min = localDate;
dateInput.value = localDate;
areaSelect.addEventListener("change", updateTotal);
tankerSelect.addEventListener("change", updateTotal);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(bookingForm);
  const [area, rate] = data.get("area").split("|");
  const tankers = Number(data.get("tankers"));
  const message = [
    "Hello MVS Water Supply,",
    "",
    `Name: ${data.get("name")}`,
    `Area: ${area}`,
    `Address: ${data.get("address")}`,
    `Service: ${data.get("service")}`,
    `Tankers: ${tankers}`,
    `Preferred date: ${data.get("date")}`,
    `Total: ₹${Number(rate) * tankers}`,
    "",
    "Please confirm delivery."
  ].join("\n");

  window.open(`https://wa.me/916362081834?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
