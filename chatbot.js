// Configuración y funcionalidad del chatbot

class ChatBot {
  constructor() {
    this.isFirstInteraction = true;
    this.responses = {
      saludo: [
        "¡Hola! Me alegra que estés aquí. ¿Cómo te sientes hoy?",
        "¡Hola! Soy tu asistente de Psicoayuda. Estoy aquí para escucharte. ¿En qué puedo ayudarte?",
        "¡Hola! Bienvenido/a a tu espacio seguro. ¿Qué te trae por aquí hoy?"
      ],
      ansiedad: [
        "Entiendo que te sientes ansioso/a. La ansiedad puede ser abrumadora. ¿Te gustaría probar una técnica de respiración para calmarte?",
        "La ansiedad es una respuesta natural al estrés. Podemos trabajar juntos para identificar qué la está causando y encontrar formas de manejarla.",
        "Cuando sientes ansiedad, intenta enfocarte en tu respiración. Inhala lentamente por 4 segundos, mantén la respiración por 4 segundos y exhala por 6 segundos. Repite esto varias veces."
      ],
      estres: [
        "El estrés puede afectarnos de muchas maneras. Es importante identificar las fuentes de estrés y desarrollar estrategias para manejarlo. ¿Hay algo específico que te esté causando estrés?",
        "Para manejar el estrés, intenta dividir las tareas grandes en pasos más pequeños, practica la meditación o realiza actividad física regular.",
        "El autocuidado es fundamental para manejar el estrés. Asegúrate de dormir lo suficiente, comer bien y tomar descansos cuando los necesites."
      ],
      depresion: [
        "Lo siento mucho que estés pasando por esto. La depresión puede hacer que te sientas aislado/a, pero no estás solo/a. ¿Has considerado hablar con un profesional?",
        "Los sentimientos de tristeza profunda son difíciles de manejar. Es importante recordar que estos sentimientos son temporales, incluso cuando no lo parezca.",
        "Pequeños pasos pueden marcar una gran diferencia. Intenta establecer una rutina simple, salir a caminar o contactar a un ser querido."
      ],
      relajacion: [
        "Te recomiendo la técnica de respiración 4-7-8: inhala por 4 segundos, mantén la respiración por 7 segundos y exhala por 8 segundos. Repite 4 veces.",
        "La relajación muscular progresiva puede ayudar. Tensa y relaja cada grupo muscular de tu cuerpo, comenzando por los pies y subiendo hasta la cabeza.",
        "La meditación guiada es excelente para la relajación. En nuestra app encontrarás ejercicios de meditación diseñados específicamente para reducir el estrés."
      ],
      emergencia: [
        "Si estás experimentando una crisis, es importante que contactes a un profesional de inmediato. Aquí tienes algunos recursos: Línea de prevención del suicidio: 988, o busca ayuda en el hospital más cercano.",
        "En situaciones de crisis, no dudes en contactar a servicios de emergencia (911) o a la línea de crisis 988. Tu seguridad es lo más importante.",
        "Por favor, contacta a un profesional de salud mental o a servicios de emergencia si estás en crisis. No estás solo/a y hay personas que pueden ayudarte."
      ],
      default: [
        "Entiendo. ¿Podrías contarme más sobre cómo te sientes?",
        "Gracias por compartir eso conmigo. ¿Hay algo específico en lo que te gustaría que te ayude?",
        "Aprecio que estés hablando de esto. ¿Quieres explorar más sobre este tema?",
        "Comprendo. ¿Te gustaría que hablemos de estrategias para manejar esta situación?"
      ]
    };
  }

  // Función para detectar la intención del usuario
  detectIntent(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hola') || lowerMessage.includes('buenos días') || lowerMessage.includes('buenas tardes')) {
      return 'saludo';
    } else if (lowerMessage.includes('ansiedad') || lowerMessage.includes('ansioso') || lowerMessage.includes('nervioso')) {
      return 'ansiedad';
    } else if (lowerMessage.includes('estrés') || lowerMessage.includes('estresado') || lowerMessage.includes('agobiado')) {
      return 'estres';
    } else if (lowerMessage.includes('depresión') || lowerMessage.includes('triste') || lowerMessage.includes('deprimido')) {
      return 'depresion';
    } else if (lowerMessage.includes('relajación') || lowerMessage.includes('calmar') || lowerMessage.includes('tranquilizar')) {
      return 'relajacion';
    } else if (lowerMessage.includes('crisis') || lowerMessage.includes('emergencia') || lowerMessage.includes('urgencia') || lowerMessage.includes('suicidio')) {
      return 'emergencia';
    } else {
      return 'default';
    }
  }

  // Función para obtener una respuesta aleatoria según la intención
  getResponse(intent) {
    const possibleResponses = this.responses[intent] || this.responses.default;
    return possibleResponses[Math.floor(Math.random() * possibleResponses.length)];
  }

  // Procesar mensaje del usuario
  processMessage(message) {
    const intent = this.detectIntent(message);
    const response = this.getResponse(intent);
    
    if (this.isFirstInteraction) {
      this.isFirstInteraction = false;
    }
    
    return response;
  }
}

// Exportar la clase para uso global
window.ChatBot = ChatBot;