const socket = io();

let myUsername = '';
let typingTimer = null;
let isTyping = false;

// ===== DOM refs =====
const joinModal     = document.getElementById('join-modal');
const usernameInput = document.getElementById('username-input');
const joinBtn       = document.getElementById('join-btn');
const app           = document.getElementById('app');
const messages      = document.getElementById('messages');
const messageInput  = document.getElementById('message-input');
const sendBtn       = document.getElementById('send-btn');
const onlineCount   = document.getElementById('online-count');
const typingEl      = document.getElementById('typing-indicator');
const themeBtn      = document.getElementById('theme-btn');
const emojiBtn      = document.getElementById('emoji-btn');
const emojiPicker   = document.getElementById('emoji-picker');

// ===== Join =====
function joinChat() {
  const name = usernameInput.value.trim();
  if (!name) return usernameInput.focus();
  myUsername = name;
  socket.emit('user joined', myUsername);
  joinModal.classList.add('hidden');
  app.classList.remove('hidden');
  messageInput.focus();
}

joinBtn.addEventListener('click', joinChat);
usernameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') joinChat(); });

// ===== Send message =====
function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;
  socket.emit('chat message', { text });
  messageInput.value = '';
  stopTypingSignal();
  messageInput.focus();
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });

// ===== Typing =====
messageInput.addEventListener('input', () => {
  if (!isTyping) {
    isTyping = true;
    socket.emit('typing');
  }
  clearTimeout(typingTimer);
  typingTimer = setTimeout(stopTypingSignal, 2000);
});

function stopTypingSignal() {
  if (isTyping) {
    isTyping = false;
    socket.emit('stop typing');
  }
  clearTimeout(typingTimer);
}

// ===== Theme toggle =====
themeBtn.addEventListener('click', () => {
  const body = document.body;
  body.classList.toggle('dark');
  body.classList.toggle('light');
  themeBtn.textContent = body.classList.contains('light') ? '☀️' : '🌙';
});

// ===== Emoji picker =====
emojiBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  emojiPicker.classList.toggle('hidden');
});

document.addEventListener('click', () => emojiPicker.classList.add('hidden'));
emojiPicker.addEventListener('click', (e) => {
  if (e.target.tagName === 'SPAN') {
    messageInput.value += e.target.textContent;
    messageInput.focus();
    emojiPicker.classList.add('hidden');
  }
});

// ===== Helpers =====
function scrollToBottom() {
  messages.scrollTop = messages.scrollHeight;
}

function appendMessage({ username, text, time }) {
  const isOwn = username === myUsername;
  const row = document.createElement('div');
  row.className = `message-row ${isOwn ? 'own' : 'other'}`;

  const meta = document.createElement('div');
  meta.className = 'message-meta';
  meta.textContent = isOwn ? 'Você' : username;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  const timeEl = document.createElement('div');
  timeEl.className = 'message-time';
  timeEl.textContent = time;

  row.append(meta, bubble, timeEl);
  messages.appendChild(row);
  scrollToBottom();
}

function appendSystem(text) {
  const el = document.createElement('div');
  el.className = 'system-msg';
  el.textContent = text;
  messages.appendChild(el);
  scrollToBottom();
}

function updateOnlineCount(count) {
  onlineCount.textContent = `🟢 ${count} ${count === 1 ? 'online' : 'online'}`;
}

// ===== Socket events =====
socket.on('chat message', (data) => {
  appendMessage(data);
});

socket.on('user joined', ({ username, onlineCount: count }) => {
  appendSystem(`${username} entrou no chat`);
  updateOnlineCount(count);
});

socket.on('user left', ({ username, onlineCount: count }) => {
  appendSystem(`${username} saiu do chat`);
  updateOnlineCount(count);
});

socket.on('update count', (count) => {
  updateOnlineCount(count);
});

socket.on('typing', (username) => {
  typingEl.innerHTML = `<span class="dots">${username} está digitando</span>`;
  typingEl.classList.remove('hidden');
});

socket.on('stop typing', () => {
  typingEl.classList.add('hidden');
  typingEl.textContent = '';
});
