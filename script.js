document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. BASE DE CONOCIMIENTO (Aquí agregas la información)
  // =========================================================
  const knowledgeBase = [
    {
      categoria: 'Saludos',
      keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'que tal', 'saludos'],
      response: '¡Hola! 👋 Bienvenido al asistente de la universidad. ¿En qué te puedo ayudar hoy? Puedes preguntarme sobre admisiones, carreras, costos o ubicaciones.'
    },
    {
      categoria: 'Admisiones e Inscripciones',
      keywords: ['inscripcion', 'inscribirme', 'requisitos', 'admision', 'ingreso', 'documentos', 'fechas'],
      response: '📋 **Admisiones:** El periodo de inscripción abre en mayo. Los requisitos básicos son: Acta de nacimiento, Certificado de preparatoria y CURP. Puedes iniciar tu trámite en la caja de control escolar.'
    },
    {
      categoria: 'Oferta Académica',
      keywords: ['carreras', 'licenciaturas', 'ingenierias', 'oferta', 'estudiar', 'materias', 'planes'],
      response: '🎓 **Oferta Académica:** Contamos con las ingenierías en Software y Mecatrónica, así como las licenciaturas en Diseño Digital, Administración y Arquitectura.'
    },
    {
      categoria: 'Costos y Colegiaturas',
      keywords: ['costo', 'colegiatura', 'precio', 'pago', 'cuanto cuesta', 'fichas', 'mensualidad'],
      response: '💳 **Costos:** La ficha de examen de admisión cuesta $500 MXN. La inscripción semestral es de $1,200 MXN y la colegiatura mensual es de $2,500 MXN.'
    },
    {
      categoria: 'Becas',
      keywords: ['beca', 'becas', 'descuento', 'apoyo', 'promedio'],
      response: '🏅 **Becas:** Ofrecemos becas por excelencia académica (promedio mínimo de 9.0), beca deportiva y apoyo socioeconómico. Las convocatorias se entregan al inicio de cada semestre.'
    },
    {
      categoria: 'Ubicación y Horarios',
      keywords: ['donde', 'ubicacion', 'direccion', 'campus', 'llegar', 'horario', 'abierto', 'atencion'],
      response: '📍 **Ubicación:** Nos encontramos en Av. Universidad #123, Colonia Centro.\n⏰ **Horario:** Atendemos de Lunes a Viernes de 8:00 AM a 7:00 PM.'
    },
    {
      categoria: 'Contacto',
      keywords: ['contacto', 'correo', 'telefono', 'llamar', 'email', 'redes'],
      response: '📞 **Contacto:** Puedes escribirnos a `contacto@universidad.edu` o llamar al teléfono (55) 1234-5678 ext. 101.'
    }
  ];

  // =========================================================
  // 2. ELEMENTOS DEL DOM
  // =========================================================
  const toggleBtn = document.getElementById('chat-toggle-btn');
  const chatWindow = document.getElementById('chat-window');
  const iconOpen = document.getElementById('chat-icon-open');
  const iconClose = document.getElementById('chat-icon-close');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');

  // Abrir / Cerrar ventana
  if (toggleBtn && chatWindow) {
    toggleBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('hidden');
      iconOpen?.classList.toggle('hidden');
      iconClose?.classList.toggle('hidden');
    });
  }

  // Enviar mensaje
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userText = chatInput.value.trim();
      if (!userText) return;

      // 1. Mostrar mensaje del usuario
      appendMessage(userText, 'user');
      chatInput.value = '';

      // 2. Procesar respuesta del bot con un pequeño delay simulado
      setTimeout(() => {
        const botReply = findBestResponse(userText);
        appendMessage(botReply, 'bot');
      }, 400);
    });
  }

  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg', sender);
    
    // Renderizado simple de saltos de línea y negritas para mejorar el diseño
    const formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    msgDiv.innerHTML = formattedText;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight; // Auto-scroll al final
  }

  // =========================================================
  // 3. MOTOR DE BÚSQUEDA Y LIMPIEZA DE TEXTO
  // =========================================================
  
  // Función para quitar tildes, signos y convertir a minúsculas
  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Remueve acentos
      .replace(/[^\w\s]/gi, "");      // Remueve signos (?, !, ., etc.)
  }

  function findBestResponse(userQuery) {
    const cleanQuery = normalizeText(userQuery);
    
    let bestMatch = null;
    let highestScore = 0;

    // Evaluamos cada tema de la base de conocimiento
    for (const item of knowledgeBase) {
      let score = 0;

      for (const keyword of item.keywords) {
        const cleanKeyword = normalizeText(keyword);
        
        // Si la pregunta del usuario contiene la palabra clave
        if (cleanQuery.includes(cleanKeyword)) {
          score += 1; // Sumamos puntos por cada coincidencia
        }
      }

      // Guardamos la categoría que tenga más coincidencias
      if (score > highestScore) {
        highestScore = score;
        bestMatch = item.response;
      }
    }

    // Si encontró al menos una coincidencia, devuelve esa respuesta
    if (highestScore > 0 && bestMatch) {
      return bestMatch;
    }

    // Respuesta por defecto si no entendió
    return 'Lo siento, no encontré esa información en el sistema. 😅 Prueba preguntando por **costos**, **carreras**, **requisitos de admisión** o **becas**.';
  }
});