const shareBtn = document.querySelector(".share-button");
const sharePanel = document.querySelector(".share-panel");
shareBtn.addEventListener("click", () => {
  const isOpen = sharePanel.classList.toggle("is-open");
  shareBtn.classList.toggle("active", isOpen);
  shareBtn.setAttribute("aria-expanded", isOpen);
});
