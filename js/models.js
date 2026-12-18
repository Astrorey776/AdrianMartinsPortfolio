for (const container of document.querySelectorAll(".model")) {
  const button = container.querySelector("button");
  const message = container.querySelector("[role=status]");
  button.hidden = false;
  button.addEventListener("click", async () => {
    button.disabled = true;
    message.textContent = "Loading 3D model…";
    function failed() {
      button.disabled = false;
      message.textContent = "The preview couldn’t load. You can still download the model.";
    }
    try {
      await import("./model-viewer.min.js");
      const model = document.createElement("model-viewer");
      model.setAttribute("camera-controls", "");
      model.setAttribute("camera-orbit", "25deg 72deg auto");
      model.setAttribute("interaction-prompt", "none");
      model.setAttribute("alt", container.dataset.title);
      model.setAttribute("poster", container.querySelector("img").src);
      model.addEventListener("error", () => {
        model.remove();
        container.querySelector("img").hidden = false;
        failed();
      });
      model.addEventListener("load", () => {
        message.textContent = "Drag or use the arrow keys to rotate.";
        button.hidden = true;
        model.focus();
      });
      model.src = container.dataset.src;
      container.querySelector("img").hidden = true;
      container.prepend(model);
    } catch {
      failed();
    }
  });
}
