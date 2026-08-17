const trackedLinks = document.querySelectorAll("[data-track]");

trackedLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const eventName = link.dataset.track;
    const location = link.dataset.location || "unknown";

    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, {
        button_location: location,
      });
    }
  });
});

document.getElementById("current-year").textContent = new Date().getFullYear();

