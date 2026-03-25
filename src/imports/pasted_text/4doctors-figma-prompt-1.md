Prompt para Figma - Demo Completo "4doctors":

Objetivo:

Diseña una aplicación completa de demostración interactiva para la plataforma "4doctors". Este mockup debe incluir tanto las pantallas visuales (como las del rol de "Participante" y "Organizador"), como los elementos funcionales del juego, asegurando que cada pantalla interactúe con los demás elementos de la app para crear una experiencia fluida y gamificada. Debe simular un demo de la aplicación, mostrando cómo se desarrolla un caso clínico, se responden preguntas, se maneja el progreso, y se visualizan las estadísticas en tiempo real.

Requerimientos de las pantallas:
1. Pantalla Principal del Participante (User Flow - QR):

Escaneo de QR: Interacción donde el participante escanea un QR para acceder al evento. Simula el escaneo y la validación del QR.

Ingreso de datos: Si el QR no es válido, muestra un formulario donde el participante ingresa su nombre y cédula.

Lobby de Bienvenida: Después de validar los datos, se presenta una pantalla con el avatar del moderador y el contexto inicial del caso.

Progreso y racha: Muestra "Días en racha" con el número actual, por ejemplo, "12", y un ícono de fuego o rayo.

Botones principales: Botón destacado de "Iniciar quiz" y botón secundario de "Desafío diario".

Navegación inferior: Íconos para las secciones de Home, Jugar, Favoritos, Estadísticas/Ranking.

2. Pantalla Principal del Organizador (Host Flow):

Escaneo de QR: Similar al flujo del participante, pero el organizador puede escanear los códigos QR de los participantes.

Lobby de Bienvenida: Mensaje del moderador o avatar explicando el caso clínico y esperando a que todos los participantes estén listos.

Progreso del Evento: Visualiza qué participantes están listos y muestra un cronómetro para iniciar el quiz.

Iniciar el Quiz: Una vez todos los participantes estén listos, el organizador hace clic en "Iniciar quiz" para comenzar el caso clínico.

Módulo de Preguntas: Pregunta activa con opciones de respuesta, cronómetro visible corriendo para cada pregunta.

Estadísticas del Evento: Resumen del rendimiento del evento: número de preguntas, tiempo por pregunta, ranking de participantes.

3. Pantalla de Juego (Caso Clínico Interactivo):

Preguntas y Respuestas: Muestra una serie de preguntas relacionadas con el caso clínico y opciones de respuesta.

Cronómetro: Un reloj en cuenta regresiva visible que mide el tiempo para responder cada pregunta.

Selección de respuesta: Al seleccionar una respuesta, la app muestra un feedback inmediato (correcto o incorrecto).

Ranking en Tiempo Real: Muestra cómo el participante se clasifica entre los demás participantes en tiempo real.

4. Estadísticas Personales:

Progreso: Muestra las estadísticas del usuario, incluyendo los casos resueltos, tiempo promedio por caso, y el ranking global.

Leaderboard: Muestra los top 3 del ranking con puntuaciones, con un botón de "Ver más" para acceder al ranking completo.

Logros: Sección de medallas y badges por desempeño en el juego.

5. Navegación y Accesibilidad:

Navegación Inferior: Todos los elementos deben estar accesibles desde una barra de navegación en la parte inferior de la pantalla, con iconos simples y claros.

Sidebar Lateral: Muestra una barra lateral persistente para información continua del progreso y datos del usuario.

Diseño visual:

Estilo visual: Utiliza un diseño minimalista, moderno, amigable y profesional con bordes redondeados y sombras ligeras para una experiencia de usuario cómoda y clara.

Paleta de colores: Utiliza colores médicos (teal, azul) para fondos y botones, verde para el progreso, y amarillo/naranja para gamificación (racha).

Tipografía: Usa sans serif moderna para asegurar que los textos sean legibles y claros. Los números grandes para métricas de desempeño.

Componentes reutilizables: Crea componentes reutilizables para botones primarios/secundarios, tarjetas (cards), badges, filas de leaderboard, módulos de métricas, y la navegación inferior.

Interactividad y simulación:

Simulación de flujo de juego: Muestra cómo un usuario interactúa con el juego (responde preguntas, ve el tiempo, obtiene feedback).

Cronómetro y temporizador: Implementa un temporizador interactivo que cuente los segundos de cada pregunta.

Feedback de respuesta: Una vez que el usuario selecciona una respuesta, muestra inmediatamente si es correcta o incorrecta y ajusta el puntaje.

Ranking: El ranking debe actualizarse en tiempo real a medida que los participantes avanzan en el quiz.

Visualización de estadísticas: Proporciona visualizaciones claras del rendimiento del participante con un diseño interactivo de estadísticas.

Funcionalidades adicionales:

Navegación de Pantallas: La navegación entre las pantallas debe estar configurada con transiciones claras para una experiencia de usuario fluida. Usa React Router para configurar rutas entre pantallas como el Home, Jugar, Favoritos, y Estadísticas/Ranking.

Resultados Esperados:

Un demo interactivo funcional que simule cómo los participantes y organizadores interactúan con el sistema en tiempo real.

Pantallas visualmente consistentes con la identidad visual de "4doctors".

La experiencia de juego fluida, con tiempos de respuesta, cronómetro, preguntas y feedback.

La capacidad de mostrar el progreso personal y el leaderboard.