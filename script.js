async function getAnswer(text) {
  const box = document.getElementById("answer");
  box.innerText = "Thinking... 🤔";
  try {
    const res = await fetch("/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text })
    });
    const data = await res.json();
    box.innerText = data.answer || "Something went wrong. Try again.";
  } catch (e) {
    box.innerText = "Could not reach the server. Try again.";
  }
}

function askQuestion() {
  const q = document.getElementById("question").value.trim();
  if (!q.toLowerCase().startsWith("why")) {
    document.getElementById("answer").innerText =
      "Please ask a question starting with Why.";
    return;
  }
  getAnswer(q);
}

function explainSimpler() {
  const q = document.getElementById("question").value.trim();
  if (!q) return;
  getAnswer(q + " (Explain in even simpler words, like for a younger child.)");
}

function randomQuestion() {
  const list = [
    "Why is the sky blue?",
    "Why does ice float on water?",
    "Why do we yawn?",
    "Why does a spoon look bent in water?",
    "Why does salt melt ice?",
    "Why do leaves change colour?"
  ];
  document.getElementById("question").value =
    list[Math.floor(Math.random() * list.length)];
}
