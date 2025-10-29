// Script principal de la aplicación

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar componentes
  initNavigation();
  initChatBot();
  initEventListeners();
});

// Inicializar navegación
function initNavigation() {
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      window.utils.scrollToSection(targetId);
    });
  });
}

// Inicializar chatbot
function initChatBot() {
  const chatContainer = document.getElementById('chatContainer');
  const chatToggle = document.getElementById('chatToggle');
  const chatOpenButton = document.getElementById('chatOpenButton');
  const sendMessageButton = document.getElementById('sendMessage');
  const userInput = document.getElementById('userInput');
  const chatMessages = document.getElementById('chatMessages');
  const typingIndicator = document.getElementById('typingIndicator');
  const suggestions = document.getElementById('suggestions');
  const notificationBadge = document.getElementById('notificationBadge');
  
  const chatbot = new ChatBot();

  // Toggle chat window
  chatToggle.addEventListener('click', () => {
    if (chatContainer.style.display === 'block') {
      chatContainer.style.display = 'none';
      chatToggle.textContent = '+';
    } else {
      chatContainer.style.display = 'block';
      chatToggle.textContent = '−';
      notificationBadge.style.display = 'none';
    }
  });

  chatOpenButton.addEventListener('click', () => {
    chatContainer.style.display = 'block';
    chatToggle.textContent = '−';
    notificationBadge.style.display = 'none';
  });

  // Enviar mensaje al hacer clic en sugerencia
  suggestions.querySelectorAll('.suggestion').forEach(button => {
    button.addEventListener('click', (e) => {
      userInput.value = e.target.getAttribute('data-message');
      sendMessage();
    });
  });

  // Enviar mensaje
  sendMessageButton.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Ocultar notificación si existe
    notificationBadge.style.display = 'none';

    // Agregar mensaje del usuario
    addMessage(message, 'user');

    // Limpiar input
    userInput.value = '';

    // Mostrar indicador de escritura
    typingIndicator.style.display = 'flex';

    // Simular tiempo de respuesta
    setTimeout(() => {
      typingIndicator.style.display = 'none';
      
      // Procesar mensaje y obtener respuesta
      const response = chatbot.processMessage(message);
      
      // Agregar respuesta del bot
      addMessage(response, 'bot');
    }, 1500);
  }

  function addMessage(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', sender);
    
    const messageText = document.createElement('div');
    messageText.textContent = text;
    messageElement.appendChild(messageText);
    
    const timeElement = document.createElement('div');
    timeElement.classList.add('chat-message-time');
    timeElement.textContent = window.utils.getCurrentTime();
    messageElement.appendChild(timeElement);
    
    chatMessages.appendChild(messageElement);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Mostrar notificación si el chat está cerrado
    if (sender === 'bot' && chatContainer.style.display !== 'block') {
      notificationBadge.style.display = 'flex';
    }
  }

  // Inicializar el chat con un mensaje de bienvenida después de un tiempo
  setTimeout(() => {
    if (chatbot.isFirstInteraction) {
      addMessage("¿Hay algo en lo que te gustaría hablar hoy? Estoy aquí para ayudarte.", 'bot');
    }
  }, 3000);
}

// Inicializar event listeners adicionales
function initEventListeners() {
  // CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      window.utils.scrollToSection('#caracteristicas');
      window.utils.showNotification('¡Bienvenido a Psicoayuda!', 'success');
    });
  }
}