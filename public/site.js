const status = document.querySelector("#copy-status");
let statusTimer;

function copyFeedback(value) {
  if (value.startsWith("#")) return `Copied ${value}.`;
  if (value.includes("?ref=YOUR_WALLET")) {
    return "Copied Play referral link. Replace YOUR_WALLET with your address.";
  }
  return "Copied to clipboard.";
}

document.querySelectorAll("[data-copy], [data-copy-from]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy ??
      document.getElementById(button.dataset.copyFrom).textContent.trim();

    clearTimeout(statusTimer);
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = copyFeedback(value);
    } catch {
      status.textContent = "Clipboard unavailable. Select the value to copy it manually.";
    }
    statusTimer = setTimeout(() => { status.textContent = ""; }, 3500);
  });
});
