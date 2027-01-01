const copyButton = document.getElementById("copy-email-template");

if (copyButton && navigator.clipboard) {
  const text = document.getElementById("email-template");
  const status = document.getElementById("copy-email-template-status");

  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = copyButton.dataset.copied;
    } catch {
      // Select the text, so people only have to press the copy shortcut.
      getSelection().selectAllChildren(text);
      status.textContent = copyButton.dataset.failed;
    }
  });
}
