export function addMessage(message, sender) {
    const chatBox = document.getElementById("chat-box");

    const div = document.createElement("div");
    div.classList.add(sender);
    div.innerText = message;

    chatBox.appendChild(div);
}