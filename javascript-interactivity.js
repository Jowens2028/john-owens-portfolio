(() => {
  const messageButton = document.querySelector("#message-button");
  const buttonMessage = document.querySelector("#button-message");
  const liveInput = document.querySelector("#live-input");
  const livePreview = document.querySelector("#live-preview");
  const previewText = document.querySelector("#preview-text");
  const goalForm = document.querySelector("#goal-form");
  const goalInput = document.querySelector("#goal-input");
  const goalList = document.querySelector("#goal-list");
  const listStatus = document.querySelector("#list-status");

  if (!messageButton || !buttonMessage || !liveInput || !livePreview ||
      !previewText || !goalForm || !goalInput || !goalList || !listStatus) {
    return;
  }

  let messageCount = 0;
  const messages = [
    "Nice work! You just used JavaScript to change page content.",
    "JavaScript makes a webpage respond to what visitors do.",
    "Keep practicing. Every small project helps build your skills."
  ];

  messageButton.addEventListener("click", () => {
    buttonMessage.textContent = messages[messageCount % messages.length];
    messageCount += 1;
    messageButton.textContent = "Show another message";
  });

  liveInput.addEventListener("input", () => {
    const typedText = liveInput.value.trim();
    previewText.textContent = typedText || "Your typed text will appear here.";
    livePreview.classList.toggle("has-text", typedText.length > 0);
  });

  const updateListStatus = () => {
    const count = goalList.querySelectorAll(".goal-item").length;
    listStatus.textContent = count === 1
      ? "There is 1 learning goal."
      : `There are ${count} learning goals.`;
  };

  const addGoal = (goalText) => {
    const item = document.createElement("li");
    item.className = "goal-item";

    const label = document.createElement("span");
    label.textContent = goalText;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-goal";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${goalText}`);

    item.appendChild(label);
    item.appendChild(removeButton);
    goalList.appendChild(item);
    updateListStatus();
  };

  goalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const goalText = goalInput.value.trim();

    if (!goalText) {
      goalInput.focus();
      return;
    }

    addGoal(goalText);
    goalInput.value = "";
    goalInput.focus();
  });

  goalList.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-goal");
    if (!removeButton) return;

    const item = removeButton.closest(".goal-item");
    if (item) {
      item.remove();
      updateListStatus();
    }
  });

  updateListStatus();
})();
