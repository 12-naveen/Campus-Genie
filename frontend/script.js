const API_URL = "http://127.0.0.1:8000/chat";

const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const suggestions = document.getElementById("suggestions");

// Add a message bubble to the chat window
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight; // auto-scroll to latest message
  return msg;
}

// Send a question to the backend and display the response
async function sendMessage(question) {
  if (!question.trim()) return;

  addMessage(question, "user");
  userInput.value = "";
  sendBtn.disabled = true;

  const loadingMsg = addMessage("Thinking...", "loading");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    loadingMsg.remove();
    addMessage(data.response, "bot");
  } catch (error) {
    loadingMsg.remove();
    addMessage("Sorry, something went wrong. Please check if the server is running.", "bot");
    console.error("Chat error:", error);
  } finally {
    sendBtn.disabled = false;
  }
}

// Handle form submit (Enter key or Send button)
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(userInput.value);
});

// Handle suggestion chip clicks
suggestions.addEventListener("click", (e) => {
  if (e.target.classList.contains("chip")) {
    sendMessage(e.target.textContent);
  }
});

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  
  if (sender === "bot") {
    // Preserve line breaks for formatted answers (numbered points, etc.)
    msg.style.whiteSpace = "pre-line";
  }
  
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}