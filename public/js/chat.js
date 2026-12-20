
function openChat() {
    document.getElementById("chatBox").style.display = "block";
}

function closeChat() {
    document.getElementById("chatBox").style.display = "none";
}

async function sendMessage() {
    const input = document.getElementById("userMessage");
    const messages = document.getElementById("chatMessages");

    const message = input.value.trim();

    if (!message) return;

    const userText = document.createElement("p");
    userText.textContent = "You: " + message;
    messages.appendChild(userText);

    input.value = "";

    const aiText = document.createElement("p");
    aiText.textContent = "AI: Thinking...";
    messages.appendChild(aiText);

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        aiText.textContent = "AI: " + data.reply;

    } catch (error) {
        aiText.textContent = "AI: Error - " + error.message;
    }

    messages.scrollTop = messages.scrollHeight;
}
