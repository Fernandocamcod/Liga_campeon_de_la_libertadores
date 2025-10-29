// Chatbot Functionality
document.addEventListener('DOMContentLoaded', () => {
  const chatContainer = document.getElementById('chatContainer');
  const chatToggle = document.getElementById('chatToggle');
  const chatOpenButton = document.getElementById('chatOpenButton');
  const sendMessageButton = document.getElementById('sendMessage');
  const userInput = document.getElementById('userInput');
  const chatMessages = document.getElementById('chatMessages');
  const typingIndicator = document.getElementById('typingIndicator');
  const suggestions = document.getElementById('suggestions');
  const notificationBadge = document.getElementById('notificationBadge');

  // Toggle chat window
  chatToggle.addEventListener('click', () => {
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'flex' : 'none';
    notificationBadge.style.display = chatContainer.style.display === 'none' ? 'flex' : 'none';
  });

  chatOpenButton.addEventListener('click', () => {
    chatContainer.style.display = 'flex';
    notificationBadge.style.display = 'none';
  });

  // Send message
  sendMessageButton.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  // Handle suggestion buttons
  suggestions.addEventListener('click', (e) => {
    if (e.target.classList.contains('suggestion')) {
      const message = e.target.dataset.message;
      appendMessage('user', message);
      respondToMessage(message);
    }
  });

  function sendMessage() {
    const message = userInput.value.trim();
    if (message) {
      appendMessage('user', message);
      respondToMessage(message);
      userInput.value = '';
    }
  }

  function appendMessage(sender, text) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message', sender);
    messageDiv.innerHTML = `${text}<div class="chat-message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function respondToMessage(message) {
    typingIndicator.style.display = 'flex';
    setTimeout(() => {
      typingIndicator.style.display = 'none';
      let response = 'Gracias por compartir. ¿Puedes contarme más?';
      if (message.includes('ansioso') || message.includes('ansiedad')) {
        response = 'Lamento que te sientas ansioso/a. ¿Quieres probar una técnica de respiración? Inhala por 4 segundos, mantén por 4, y exhala por 4.';
      } else if (message.includes('relajación')) {
        response = '¡Claro! Una técnica simple es la respiración diafragmática. Inhala profundamente por la nariz, siente cómo se expande tu abdomen, y exhala lentamente.';
      } else if (message.includes('estrés')) {
        response = 'El estrés puede ser difícil. Intenta escribir lo que te preocupa o hacer una pausa de 5 minutos para caminar. ¿Qué te está estresando ahora?';
      } else if (message.includes('crisis') || message.includes('urgente')) {
        response = 'Estoy aquí para ayudarte. Si es una emergencia, por favor contacta a un profesional o una línea de ayuda. ¿Quieres que hagas algo más por ti ahora?';
      }
      appendMessage('bot', response);
    }, 1000);
  }
});