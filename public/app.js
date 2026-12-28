const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messagesEl = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendButton = document.getElementById("sendButton");
let history = [];

function addMessage(role, content, extraClass = "") {
  welcome.style.display = "none";
  const row = document.createElement("div");
  row.className = `message ${role} ${extraClass}`;
  const avatar = document.createElement("div");
  avatar.className = "bubble-avatar";
  avatar.textContent = role === "assistant" ? "M" : "Y";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;
  row.append(avatar, bubble);
  messagesEl.appendChild(row);
  row.scrollIntoView({ behavior: "smooth", block: "end" });
  return { row, bubble };
}

async function sendMessage(text) {
  const trimmed = text.trim();
  if (!trimmed || sendButton.disabled) return;
  input.value = "";
  input.style.height = "auto";
  history.push({ role: "user", content: trimmed });
  addMessage("user", trimmed);
  sendButton.disabled = true;
  const typing = addMessage("assistant", "Mira is thinking…", "typing");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    typing.row.remove();
    history.push({ role: "assistant", content: data.reply });
    addMessage("assistant", data.reply);
  } catch (error) {
    typing.bubble.textContent = error.message;
    typing.row.classList.add("error");
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.textContent.replace(/^[^\s]+\s*/, "")));
});
function resetChat() {
  history = [];
  messagesEl.replaceChildren();
  welcome.style.display = "block";
}
document.getElementById("newChat").addEventListener("click", resetChat);
document.getElementById("clearChat").addEventListener("click", resetChat);
