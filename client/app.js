// Establish a WebSocket connection
const socket = new WebSocket('ws://localhost:8765');

// Get DOM elements
const chatMessages = document.getElementById('chat-messages');
const usernameInput = document.getElementById('username-input');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

// --- AVATAR AND COLOR LOGIC ---
const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#A133FF', '#33FFA1'];
const userColors = {};

function getUserColor(username) {
    if (!userColors[username]) {
        userColors[username] = colors[Math.floor(Math.random() * colors.length)];
    }
    return userColors[username];
}

// Handle incoming messages
socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    displayMessage(message, false);
};

function getEmotion(text) {
    const lowerCaseText = text.toLowerCase();
    if (lowerCaseText.includes('happy') || lowerCaseText.includes('lol') || lowerCaseText.includes(':)')) {
        return 'happy';
    }
    if (lowerCaseText.includes('sad') || lowerCaseText.includes(':(')) {
        return 'sad';
    }
    if (lowerCaseText.includes('angry') || lowerCaseText.includes('!')) {
        return 'angry';
    }
    return 'neutral';
}

// Handle send button click
sendButton.onclick = () => {
    const username = usernameInput.value;
    const text = messageInput.value;

    if (username && text) {
        const emotion = getEmotion(text);
        const message = {
            username: username,
            text: text,
            emotion: emotion
        };
        socket.send(JSON.stringify(message));
        displayMessage(message, true);
        messageInput.value = '';
    }
};

function displayMessage(message, isSelf) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    if (isSelf) {
        messageElement.classList.add('self');
    }

    const emotionColors = {
        happy: '#28a745', // green
        sad: '#007bff',   // blue
        angry: '#dc3545',  // red
    };

    const avatarElement = document.createElement('div');
    avatarElement.classList.add('avatar');
    avatarElement.style.backgroundColor = emotionColors[message.emotion] || getUserColor(message.username);

    const contentElement = document.createElement('div');
    contentElement.classList.add('content');

    const usernameElement = document.createElement('div');
    usernameElement.classList.add('username');
    usernameElement.textContent = message.username;

    const bubbleElement = document.createElement('div');
    bubbleElement.classList.add('speech-bubble');
    bubbleElement.textContent = message.text;

    contentElement.appendChild(usernameElement);
    contentElement.appendChild(bubbleElement);

    messageElement.appendChild(avatarElement);
    messageElement.appendChild(contentElement);

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to the bottom
}

// Handle pressing Enter in the message input
messageInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        sendButton.click();
    }
});
