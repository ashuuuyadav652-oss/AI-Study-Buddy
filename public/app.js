const topicInput = document.querySelector("#topic");
const count = document.querySelector("#char-count");
const submit = document.querySelector("#submit");
const result = document.querySelector("#result");
const status = document.querySelector("#status");
const modeButtons = [...document.querySelectorAll(".action")];
let selectedMode = "explain";

topicInput.addEventListener("input", () => {
  count.textContent = `${topicInput.value.length} / 500`;
});

modeButtons.forEach(button => {
  button.addEventListener("click", () => {
    modeButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    selectedMode = button.dataset.mode;
  });
});

submit.addEventListener("click", async () => {
  const topic = topicInput.value.trim();
  if (topic.length < 2) {
    result.textContent = "Please enter a topic (at least 2 characters) to get started.";
    topicInput.focus();
    return;
  }

  submit.disabled = true;
  submit.innerHTML = "Thinking... <span>✦</span>";
  status.textContent = "WORKING";
  result.textContent = "Preparing your study help...";

  try {
    const response = await fetch("/api/study", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, mode: selectedMode })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not get an answer.");
    result.textContent = data.answer + (data.demo ? "\\n\\n— Demo mode (not an AI-generated answer)" : "");
    status.textContent = data.demo ? "DEMO MODE" : "ANSWER READY";
  } catch (error) {
    result.textContent = error.message || "Something went wrong. Please try again.";
    status.textContent = "TRY AGAIN";
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Help me learn <span>→</span>';
  }
});
