// Scroll reveal animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
});

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Toast popup
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 2500);
}

// Add Recommendation
function addRecommendation() {
  const input = document.getElementById("newRec");
  const text = input.value.trim();

  if (text === "") {
    input.style.border = "2px solid red";
    return;
  }

  input.style.border = "none";

  const li = document.createElement("li");
  li.innerText = text;

  document.getElementById("recommendList").appendChild(li);

  showToast("✅ Recommendation submitted!");
  input.value = "";
}