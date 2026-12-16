const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport. Keep content visible if the
// browser does not support IntersectionObserver.
const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Certificate viewer: native dialog handles Escape and focus behavior.
const certificateDialog = document.querySelector(".certificate-dialog");
const certificateDialogImage = certificateDialog?.querySelector("img");
const certificateDialogTitle = certificateDialog?.querySelector(".dialog-title");
const certificateDialogCaption = certificateDialog?.querySelector("p");

document.querySelectorAll("[data-cert]").forEach((card) => {
  card.addEventListener("click", () => {
    const imagePath = card.dataset.cert;
    const title = card.dataset.title || "Certificate";
    certificateDialogImage.src = imagePath;
    certificateDialogImage.alt = title + " certificate";
    certificateDialogTitle.textContent = title.toUpperCase();
    certificateDialogCaption.textContent = title;
    certificateDialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => {
  certificateDialog.close();
});

certificateDialog?.addEventListener("click", (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

certificateDialog?.addEventListener("close", () => {
  certificateDialogImage.removeAttribute("src");
});
