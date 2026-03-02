import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Leaf, 
  Cpu, 
  MessageSquare, 
  BarChart, 
  Image as ImageIcon, 
  Mail, 
  CheckCircle, 
  Award, 
  ArrowRight, 
  RefreshCcw,
  MapPin,
  Heart,
  Globe,
  Music,
  Video,
  Activity,
  Shield,
  Search,
  PenTool,
  Lock,
  Home,
  Star,
  Zap,
  Lightbulb,
  ThumbsUp
} from 'lucide-react';

// --- DATA STRUCTURES ---

const ROUTES = [
  // --- NIVEL 1 ---
  {
    id: 'lenguajes',
    title: 'Lenguajes (Nivel 1)',
    description: 'Español, Inglés y Artes - Fundamentos',
    icon: <MessageSquare className="w-8 h-8" />,
    color: 'bg-pink-100 text-pink-700 border-pink-300',
    buttonColor: 'bg-pink-600 hover:bg-pink-700',
    scenarios: [
      {
        id: 'l1',
        discipline: 'Español',
        title: 'La Crónica de la Comunidad',
        context: 'Los alumnos deben escribir una crónica sobre la historia de su colonia, pero les cuesta estructurar sus ideas y párrafos.',
        problem: '¿Cómo usas Gemini en Docs para apoyar el proceso de escritura sin hacerles la tarea?',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini que escriba la crónica completa basada en tres palabras clave.',
            feedback: 'Incorrecto. Esto elimina el proceso cognitivo de redacción y creatividad del alumno.',
            score: { humanismo: 0, innovacion: 10 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar "Ayúdame a escribir" para generar una estructura o esquema de crónica, y luego pedir sugerencias de conectores lógicos.',
            feedback: '¡Exacto! Usas la IA como andamiaje para la estructura, permitiendo que el alumno desarrolle el contenido con su propia voz.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'l2',
        discipline: 'Inglés',
        title: 'Intercambio Cultural Virtual',
        context: 'Tus alumnos escribirán correos a una escuela en el extranjero. Tienen miedo de cometer errores gramaticales graves.',
        problem: '¿Cómo usar la IA para fomentar confianza y no solo corrección?',
        options: [
          {
            id: 'a',
            text: 'Usar Gemini para simular ser el "pen-pal" (amigo por correspondencia) y practicar la conversación antes de enviar el correo real.',
            feedback: '¡Excelente! Creas un entorno seguro de práctica (Roleplay) que reduce la ansiedad del filtro afectivo.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Escribir el correo en español y traducirlo todo con Google Translate.',
            feedback: 'Poco formativo. La traducción directa no garantiza el aprendizaje de estructuras ni vocabulario.',
            score: { humanismo: 2, innovacion: 5 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l3',
        discipline: 'Artes (Visuales)',
        title: 'Muralismo Digital',
        context: 'Planean un mural sobre la inclusión. Los alumnos tienen ideas abstractas pero no saben cómo bocetarlas.',
        problem: '¿Cómo visualizar conceptos abstractos con IA?',
        options: [
          {
            id: 'a',
            text: 'Usar Gemini para generar imágenes con prompts descriptivos como "mural estilo Diego Rivera sobre inclusión y tecnología".',
            feedback: '¡Correcto! La IA funciona como generador de inspiración visual (moodboard) para guiar la obra física final.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Buscar imágenes de murales ya hechos e imprimirlos para pegarlos.',
            feedback: 'Limita la creatividad. La idea es crear una obra original inspirada en la visión de los alumnos.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l4',
        discipline: 'Artes (Teatro)',
        title: 'Guion Colectivo',
        context: 'El grupo quiere hacer una obra sobre el acoso escolar, pero se traban en los diálogos.',
        problem: 'Apoyo en dramaturgia.',
        options: [
          {
            id: 'a',
            text: 'Pedir a la IA que escriba una obra de 3 actos sobre bullying y memorizarla.',
            feedback: 'Pasivo. No involucra la reflexión de los alumnos sobre sus propias experiencias.',
            score: { humanismo: 2, innovacion: 8 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Ingresar las anécdotas anónimas de los alumnos y pedir a la IA que las convierta en formato de guion teatral para ensayar.',
            feedback: '¡Muy bien! Valoras la voz del estudiante (Humanismo) y usas la técnica para dar formato (Innovación).',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'l5',
        discipline: 'Español',
        title: 'Debate: Redes Sociales',
        context: 'Se organizará un debate. Los alumnos necesitan argumentos sólidos a favor y en contra.',
        problem: 'Investigación y pensamiento crítico.',
        options: [
          {
            id: 'a',
            text: 'Solicitar a Gemini: "Dame 5 argumentos a favor y 5 en contra del uso de redes sociales en adolescentes con fuentes".',
            feedback: '¡Correcto! La IA agiliza la búsqueda de perspectivas para que el tiempo de clase se dedique a la argumentación oral.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Pedir a la IA que decida quién gana el debate.',
            feedback: 'Incorrecto. El juicio crítico y la evaluación del discurso corresponden a los humanos.',
            score: { humanismo: 0, innovacion: 5 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l6',
        discipline: 'Inglés',
        title: 'Listening Personalizado',
        context: 'El material de audio del libro es muy rápido. Necesitas audios adaptados al nivel de tus alumnos.',
        problem: 'Personalización del aprendizaje.',
        options: [
          {
            id: 'a',
            text: 'Generar un cuento corto en Gemini nivel A1 y usar una herramienta de "Text-to-Speech" para escucharlo en clase.',
            feedback: '¡Gran estrategia! Adaptas el material a la Zona de Desarrollo Próximo de tus estudiantes.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Poner una película en inglés sin subtítulos.',
            feedback: 'Puede frustrar a los alumnos si no tienen el nivel adecuado.',
            score: { humanismo: 5, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l7',
        discipline: 'Artes (Música)',
        title: 'Composición de Rap',
        context: 'Los alumnos quieren componer un rap sobre los derechos humanos.',
        problem: 'Rima y métrica.',
        options: [
          {
            id: 'a',
            text: 'Pedir a la IA listas de palabras que rimen con "libertad", "justicia" y "unión" para que ellos armen los versos.',
            feedback: '¡Excelente! La IA funciona como un diccionario de rimas inteligente, potenciando la creatividad lírica.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Pedir a la IA que genere la canción completa y solo cantarla.',
            feedback: 'Se pierde el proceso de apropiación del mensaje.',
            score: { humanismo: 2, innovacion: 8 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l8',
        discipline: 'Artes (Danza)',
        title: 'Coreografía Geométrica',
        context: 'Quieres integrar matemáticas y danza. Necesitas ideas de movimientos.',
        problem: 'Interdisciplinariedad.',
        options: [
          {
            id: 'a',
            text: 'Buscar videos de bailes de moda en TikTok.',
            feedback: 'Divertido, pero pierde la oportunidad de vinculación curricular profunda.',
            score: { humanismo: 5, innovacion: 2 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Preguntar a Gemini: "Describe una secuencia de movimientos de danza contemporánea basada en formas geométricas (triángulo, círculo)".',
            feedback: '¡Correcto! Usas el lenguaje (texto) para inspirar el movimiento corporal y conceptual.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'l9',
        discipline: 'Español',
        title: 'Análisis Poético',
        context: 'Los poemas de Sor Juana son difíciles de entender para los alumnos de 1ro.',
        problem: 'Comprensión lectora.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini que "traduzca" el poema al lenguaje coloquial actual de los adolescentes para comparar versiones.',
            feedback: '¡Muy efectivo! La comparación entre el original y la "traducción" juvenil ayuda a desentrañar el significado metafórico.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Darles el análisis ya hecho de Wikipedia.',
            feedback: 'Fomenta la memorización sin comprensión.',
            score: { humanismo: 0, innovacion: 2 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'l10',
        discipline: 'Lenguas Indígenas',
        title: 'Señalética Bilingüe',
        context: 'Proyecto final: Crear señalética para la escuela en español y una lengua originaria local.',
        problem: 'Preservación cultural.',
        options: [
          {
            id: 'a',
            text: 'Traducir todo con IA e imprimirlo directamente.',
            feedback: 'Arriesgado. La IA puede fallar en lenguas con menos datos.',
            score: { humanismo: 5, innovacion: 5 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar la IA para investigar qué lengua se habla en la región y palabras básicas, pero invitar a un abuelo de la comunidad para validar las traducciones.',
            feedback: '¡Perfecto cierre! Tecnología + Sabiduría comunitaria. Esa es la esencia de la NEM.',
            score: { humanismo: 20, innovacion: 10 },
            isCorrect: true
          }
        ]
      }
    ]
  },
  {
    id: 'saberes',
    title: 'Saberes (Nivel 1)',
    description: 'Matemáticas y Ciencias - Fundamentos',
    icon: <BarChart className="w-8 h-8" />,
    color: 'bg-blue-100 text-blue-700 border-blue-300',
    buttonColor: 'bg-blue-600 hover:bg-blue-700',
    scenarios: [
      {
        id: 's1',
        discipline: 'Matemáticas',
        title: 'Estadística del Desperdicio',
        context: 'Alumnos recolectaron datos sobre basura en el recreo. Tienen tablas llenas de números.',
        problem: 'Análisis de datos.',
        options: [
          {
            id: 'a',
            text: 'Subir la tabla a Google Sheets y usar "Explorar" o Gemini para pedir: "¿Qué tipo de basura es más frecuente y genera un gráfico circular?".',
            feedback: '¡Correcto! Agilizas la talacha (cálculo) para enfocarte en la interpretación ambiental.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Hacer que cuenten todo a mano para que "aprendan a sufrir".',
            feedback: 'Antipedagógico. El objetivo es el pensamiento estadístico, no la fatiga aritmética.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's2',
        discipline: 'Biología',
        title: 'Ecosistemas Locales',
        context: 'Salida de campo al parque. Los alumnos vieron plantas que no conocen.',
        problem: 'Identificación y taxonomía.',
        options: [
          {
            id: 'a',
            text: 'Usar Google Lens (IA de visión) para identificar las especies y luego investigar en clase su rol en el ecosistema.',
            feedback: '¡Excelente! Aprendizaje situado y uso de herramientas de reconocimiento visual.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Arrancar las plantas para llevarlas al salón.',
            feedback: 'Contra los principios de cuidado de la naturaleza.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's3',
        discipline: 'Física',
        title: 'Simulación de Velocidad',
        context: 'El concepto de aceleración es confuso para el grupo.',
        problem: 'Abstracción de conceptos.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini: "Explícame la aceleración con una analogía de fútbol para adolescentes".',
            feedback: '¡Muy bien! Contextualizas el saber científico a los intereses del estudiante.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Dictar la fórmula a = F/m y hacer 50 ejercicios.',
            feedback: 'Tradicional y poco significativo.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's4',
        discipline: 'Química',
        title: 'Reacciones Peligrosas',
        context: 'No hay laboratorio en la escuela para mezclar reactivos.',
        problem: 'Experimentación segura.',
        options: [
          {
            id: 'a',
            text: 'Ver videos de explosiones en YouTube.',
            feedback: 'Pasivo. Solo observan, no interactúan.',
            score: { humanismo: 5, innovacion: 5 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Preguntar a Gemini: "Describe paso a paso qué pasa visual y químicamente si mezclo sodio y agua", y pedir a los alumnos que lo dibujen.',
            feedback: '¡Correcto! Simulación mental y narrativa de procesos científicos.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 's5',
        discipline: 'Matemáticas',
        title: 'Geometría Urbana',
        context: 'Proyecto: Mejorar el diseño del patio escolar.',
        problem: 'Aplicación de área y perímetro.',
        options: [
          {
            id: 'a',
            text: 'Usar Google Earth para medir el patio real y pedir a la IA sugerencias de distribución de espacios deportivos.',
            feedback: '¡Gran integración! Usas datos satelitales reales y diseño asistido.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Hacer ejercicios de libros de texto sobre patios imaginarios.',
            feedback: 'Poco relevante para su entorno inmediato.',
            score: { humanismo: 5, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's6',
        discipline: 'Biología',
        title: 'Genética y Herencia',
        context: 'Clase sobre leyes de Mendel. Tema complejo.',
        problem: 'Gamificación.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini que genere un caso misterioso de "Paternidad de dragones" con genotipos específicos para que los alumnos lo resuelvan.',
            feedback: '¡Creativo! El Aprendizaje Basado en Problemas (ABP) lúdico aumenta la retención.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Leer el capítulo del libro en voz alta.',
            feedback: 'Aburrido y poco efectivo.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's7',
        discipline: 'Física',
        title: 'Energías Renovables',
        context: 'Proyecto de feria de ciencias: Prototipo de energía solar.',
        problem: 'Investigación técnica.',
        options: [
          {
            id: 'a',
            text: 'Comprar un kit solar ya hecho.',
            feedback: 'No hay construcción de conocimiento.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar la IA para investigar "Materiales caseros para calentar agua con sol" y comparar eficiencia teórica.',
            feedback: '¡Bien! Fomenta la cultura maker y el pensamiento científico sustentable.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 's8',
        discipline: 'Química',
        title: 'Tabla Periódica Nutricional',
        context: 'Vincular elementos químicos con la comida chatarra que consumen.',
        problem: 'Vida saludable y química.',
        options: [
          {
            id: 'a',
            text: 'Tomar fotos a las etiquetas, usar IA (Lens) para extraer texto y pedir a Gemini: "¿Qué elementos químicos son estos aditivos y qué efectos tienen?".',
            feedback: '¡Impactante! Conecta la química abstracta con su salud diaria.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Memorizar los símbolos de la tabla periódica.',
            feedback: 'Sin contexto, se olvida rápido.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's9',
        discipline: 'Matemáticas',
        title: 'Presupuesto Familiar',
        context: 'Taller de educación financiera.',
        problem: 'Hoja de cálculo.',
        options: [
          {
            id: 'a',
            text: 'Crear una plantilla en Sheets donde la IA sugiera categorías de gastos comunes en hogares mexicanos y fórmulas de ahorro.',
            feedback: '¡Útil! Herramienta para la vida real y familiar.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Hacer sumas y restas en el cuaderno.',
            feedback: 'Limitado.',
            score: { humanismo: 5, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 's10',
        discipline: 'Ciencias General',
        title: 'Divulgación Científica',
        context: 'Cierre de bloque. Deben comunicar lo aprendido a la comunidad.',
        problem: 'Comunicación.',
        options: [
          {
            id: 'a',
            text: 'Hacer un examen escrito.',
            feedback: 'Evalúa memoria, no comunicación.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar IA para transformar sus informes científicos en guiones para un podcast de "Ciencia para Todos".',
            feedback: '¡Cierre de oro! Democratización del conocimiento científico.',
            score: { humanismo: 20, innovacion: 10 },
            isCorrect: true
          }
        ]
      }
    ]
  },
  {
    id: 'etica',
    title: 'Ética y Sociedades (Nivel 1)',
    description: 'Historia, Geografía y Cívica - Fundamentos',
    icon: <Globe className="w-8 h-8" />,
    color: 'bg-green-100 text-green-700 border-green-300',
    buttonColor: 'bg-green-600 hover:bg-green-700',
    scenarios: [
      {
        id: 'e1',
        discipline: 'Geografía',
        title: 'Migración en México',
        context: 'Analizar las causas de la migración en su estado.',
        problem: 'Análisis multifactorial.',
        options: [
          {
            id: 'a',
            text: 'Preguntar a la IA: "¿Cuáles son las causas económicas y sociales de la migración en [Mi Estado]?" y debatir las respuestas.',
            feedback: '¡Correcto! Uso de IA para obtener síntesis informativa rápida y pasar al análisis ético.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Leer el libro de texto de hace 10 años.',
            feedback: 'Información desactualizada.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e2',
        discipline: 'Historia',
        title: 'Entrevista con la Historia',
        context: 'Tema: La Independencia. Los alumnos ven a los héroes como estatuas, no personas.',
        problem: 'Empatía histórica.',
        options: [
          {
            id: 'a',
            text: 'Simular en Gemini un chat con "Miguel Hidalgo" donde los alumnos le pregunten sobre sus miedos y motivaciones.',
            feedback: '¡Fascinante! Humaniza la historia y permite explorar las emociones de los personajes.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Hacer una línea del tiempo en cartulina.',
            feedback: 'Clásico, pero no fomenta la empatía profunda.',
            score: { humanismo: 5, innovacion: 2 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e3',
        discipline: 'Formación Cívica',
        title: 'Dilemas Morales',
        context: 'Caso de estudio: Un alumno encontró una cartera con dinero.',
        problem: 'Juicio ético.',
        options: [
          {
            id: 'a',
            text: 'Pedir a la IA que nos diga qué hacer.',
            feedback: 'Incorrecto. La IA no tiene ética; los alumnos deben construir su propio criterio.',
            score: { humanismo: 0, innovacion: 5 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Pedir a la IA: "Genera 3 posibles desenlaces para esta situación considerando valores distintos (honestidad vs necesidad)" para discutir.',
            feedback: '¡Bien! La IA ayuda a visualizar consecuencias, el alumno decide.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'e4',
        discipline: 'Geografía',
        title: 'Cambio Climático Local',
        context: '¿Cómo afecta el calentamiento global a mi ciudad?',
        problem: 'Prospectiva.',
        options: [
          {
            id: 'a',
            text: 'Buscar fotos de osos polares.',
            feedback: 'Lejano a su realidad.',
            score: { humanismo: 5, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Pedir a Gemini proyecciones de clima para su ciudad en 2050 y proponer acciones locales.',
            feedback: '¡Relevante! Pensamiento global, acción local.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'e5',
        discipline: 'Historia',
        title: 'Noticiero del Pasado',
        context: 'Revolución Mexicana.',
        problem: 'Narrativa histórica.',
        options: [
          {
            id: 'a',
            text: 'Crear un guion de noticiero con IA reportando la "Entrada de Zapata a la CDMX" como "Noticia de Última Hora".',
            feedback: '¡Lúdico y educativo! Sitúa al alumno en el momento histórico.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Resumir el libro.',
            feedback: 'Poco innovador.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e6',
        discipline: 'Formación Cívica',
        title: 'Constitución para Niños',
        context: 'Los artículos de la constitución son difíciles de leer.',
        problem: 'Accesibilidad legal.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini: "Reescribe el Artículo 3ro constitucional en lenguaje sencillo para niños de 12 años con ejemplos".',
            feedback: '¡Excelente! Haces accesible el derecho a la educación.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Leer el texto jurídico original completo.',
            feedback: 'Saturación cognitiva.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e7',
        discipline: 'Geografía',
        title: 'Turismo Sustentable',
        context: 'Proyecto de promoción del pueblo.',
        problem: 'Desarrollo económico local.',
        options: [
          {
            id: 'a',
            text: 'Usar IA para crear un tríptico turístico que resalte lugares naturales y pida su conservación.',
            feedback: '¡Muy bien! Vinculación comunitaria y economía.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Copiar información de Wikipedia.',
            feedback: 'Sin impacto real.',
            score: { humanismo: 0, innovacion: 2 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e8',
        discipline: 'Historia',
        title: 'Las Mujeres en la Historia',
        context: 'Los libros mencionan pocas mujeres.',
        problem: 'Perspectiva de género.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini: "Biografías de mujeres mexicanas poco conocidas de la época de Reforma".',
            feedback: '¡Justicia histórica! Usas la tecnología para visibilizar lo que fue ignorado.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Quedarse solo con lo que dice el libro oficial.',
            feedback: 'Reproduce sesgos.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e9',
        discipline: 'Formación Cívica',
        title: 'Mediación de Conflictos',
        context: 'Peleas constantes en el receso.',
        problem: 'Cultura de paz.',
        options: [
          {
            id: 'a',
            text: 'Pedir a la IA roles de "Mediadores de Paz" y guiones de preguntas para resolver disputas sin violencia.',
            feedback: '¡Aplicable! Herramientas concretas para la convivencia.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Suspender a los alumnos conflictivos.',
            feedback: 'Punitivo, no formativo.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'e10',
        discipline: 'Ética Global',
        title: 'Carta a la ONU',
        context: 'Cierre de bloque. Propuestas para un mundo mejor.',
        problem: 'Ciudadanía global.',
        options: [
          {
            id: 'a',
            text: 'Escribir una carta genérica.',
            feedback: 'Poco impacto.',
            score: { humanismo: 5, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar "Ayúdame a escribir" para redactar una carta formal en inglés y español con propuestas de los alumnos sobre el medio ambiente.',
            feedback: '¡Poderoso! Voz estudiantil amplificada por la tecnología.',
            score: { humanismo: 20, innovacion: 10 },
            isCorrect: true
          }
        ]
      }
    ]
  },
  {
    id: 'humano',
    title: 'De lo Humano (Nivel 1)',
    description: 'Ed. Física, Tecnología y Socioemocional',
    icon: <Users className="w-8 h-8" />,
    color: 'bg-orange-100 text-orange-700 border-orange-300',
    buttonColor: 'bg-orange-600 hover:bg-orange-700',
    scenarios: [
      {
        id: 'h1',
        discipline: 'Educación Física',
        title: 'Plan de Entrenamiento',
        context: 'Cada alumno tiene capacidades físicas diferentes.',
        problem: 'Inclusión física.',
        options: [
          {
            id: 'a',
            text: 'Poner a todos a correr 20 vueltas.',
            feedback: 'Excluyente y militarizado.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar IA para sugerir adaptaciones de ejercicios para alumnos con asma, sobrepeso o alta resistencia.',
            feedback: '¡Inclusivo! Personalización para el bienestar de todos.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'h2',
        discipline: 'Tecnología',
        title: 'Algoritmos en la Vida',
        context: '¿Qué es un algoritmo? Concepto abstracto.',
        problem: 'Pensamiento computacional.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini que compare un algoritmo con una receta de cocina de la abuela.',
            feedback: '¡Didáctico! Analogía culturalmente cercana.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Escribir código binario en el pizarrón.',
            feedback: 'Confuso para principiantes.',
            score: { humanismo: 2, innovacion: 5 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h3',
        discipline: 'Tutoría / Socioemocional',
        title: 'Diario de Emociones',
        context: 'Alumnos estresados por exámenes.',
        problem: 'Autocontrol.',
        options: [
          {
            id: 'a',
            text: 'Ignorar el estrés y exigir más estudio.',
            feedback: 'Dañino para la salud mental.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Pedir a la IA "prompts de escritura reflexiva" (journaling) para que los alumnos desahoguen sus emociones en un Doc privado.',
            feedback: '¡Cuidado emocional! Uso terapéutico de la escritura.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          }
        ]
      },
      {
        id: 'h4',
        discipline: 'Educación Física',
        title: 'Nutrición del Recreo',
        context: 'Analizar qué comen en el recreo.',
        problem: 'Vida saludable.',
        options: [
          {
            id: 'a',
            text: 'Ingresar lista de alimentos vendidos en la cooperativa a Gemini y pedir: "Calcula el exceso de azúcar promedio y sugiere 3 sustitutos saludables y baratos".',
            feedback: '¡Práctico! Datos para tomar decisiones reales.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Prohibir la venta de dulces sin explicar.',
            feedback: 'Impositivo.',
            score: { humanismo: 2, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h5',
        discipline: 'Tecnología',
        title: 'Seguridad Digital',
        context: 'Ciberacoso y privacidad.',
        problem: 'Ciudadanía digital.',
        options: [
          {
            id: 'a',
            text: 'Generar con IA un quiz de casos: "¿Qué harías si te llega este mensaje sospechoso?" para jugar en clase.',
            feedback: '¡Preventivo! Gamificación de la seguridad.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Quitarles los celulares.',
            feedback: 'No educa, solo restringe.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h6',
        discipline: 'Tutoría',
        title: 'Orientación Vocacional',
        context: 'No saben qué estudiar.',
        problem: 'Proyecto de vida.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini: "Lista de carreras relacionadas con ayudar a la gente y la tecnología que no existían hace 10 años".',
            feedback: '¡Visionario! Amplía el horizonte de posibilidades.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Decirles que estudien lo que deja dinero.',
            feedback: 'Materialista.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h7',
        discipline: 'Educación Física',
        title: 'Estrategia de Equipo',
        context: 'Torneo escolar. El equipo pierde siempre.',
        problem: 'Trabajo colaborativo.',
        options: [
          {
            id: 'a',
            text: 'Usar una pizarra digital para dibujar jugadas colaborativas sugeridas por IA basadas en las fortalezas de los jugadores.',
            feedback: '¡Táctico! Valoración de talentos individuales para el bien común.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Gritarles más fuerte.',
            feedback: 'No ayuda.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h8',
        discipline: 'Tecnología',
        title: 'Brecha Digital',
        context: 'Abuelos que no saben usar celular.',
        problem: 'Servicio comunitario.',
        options: [
          {
            id: 'a',
            text: 'Diseñar con "Ayúdame a escribir" manuales simplificados con letra grande para enseñar WhatsApp a adultos mayores.',
            feedback: '¡Solidario! Tecnología al servicio de la comunidad.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Ignorar a los adultos mayores.',
            feedback: 'Excluyente.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h9',
        discipline: 'Socioemocional',
        title: 'Mindfulness en el Aula',
        context: 'Grupo muy inquieto al regresar del recreo.',
        problem: 'Regulación.',
        options: [
          {
            id: 'a',
            text: 'Pedir a Gemini: "Guion de 3 minutos de meditación guiada para adolescentes enfocada en la respiración".',
            feedback: '¡Bienestar! Uso de la herramienta para generar calma.',
            score: { humanismo: 10, innovacion: 10 },
            isCorrect: true
          },
          {
            id: 'b',
            text: 'Regañarlos hasta que se callen.',
            feedback: 'Genera más estrés.',
            score: { humanismo: 0, innovacion: 0 },
            isCorrect: false
          }
        ]
      },
      {
        id: 'h10',
        discipline: 'Comunidad',
        title: 'Feria de Proyectos',
        context: 'Presentación final a padres.',
        problem: 'Vinculación.',
        options: [
          {
            id: 'a',
            text: 'Hacer diapositivas con mucho texto.',
            feedback: 'Aburrido.',
            score: { humanismo: 2, innovacion: 2 },
            isCorrect: false
          },
          {
            id: 'b',
            text: 'Usar IA para organizar la logística del evento y crear invitaciones personalizadas para cada familia.',
            feedback: '¡Gran cierre! Comunidad integrada y organizada.',
            score: { humanismo: 20, innovacion: 10 },
            isCorrect: true
          }
        ]
      }
    ]
  },

  // --- NIVEL 2 (NUEVAS RUTAS) ---
  {
    id: 'lenguajes2',
    title: 'Lenguajes (Nivel 2)',
    description: 'Profundización: Creatividad Multimedia y Medios',
    icon: <Star className="w-8 h-8" />,
    color: 'bg-purple-100 text-purple-700 border-purple-300',
    buttonColor: 'bg-purple-600 hover:bg-purple-700',
    scenarios: [
      {
        id: 'l2_1',
        discipline: 'Español',
        title: 'Podcast Literario',
        context: 'Los alumnos quieren analizar libros pero se aburren con los reportes escritos.',
        problem: '¿Cómo fomentar el análisis literario atractivo?',
        options: [
          { id: 'a', text: 'Usar IA para convertir el resumen del libro en un guion de podcast con tono de misterio o entrevista al autor.', feedback: '¡Innovador! Transforma el análisis en producción de medios.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Grabar el resumen leyéndolo tal cual.', feedback: 'Monótono.', score: { humanismo: 2, innovacion: 2 }, isCorrect: false }
        ]
      },
      {
        id: 'l2_2',
        discipline: 'Inglés',
        title: 'Tour Turístico Virtual',
        context: 'Promover el turismo local en inglés.',
        problem: 'Producción oral.',
        options: [
          { id: 'a', text: 'Memorizar un folleto turístico.', feedback: 'Poco natural.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Grabar un video en sitios locales y usar IA para corregir la pronunciación y sugerir frases idiomáticas de "guía de turistas".', feedback: '¡Excelente! Aprendizaje situado y práctico.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 'l2_3',
        discipline: 'Artes (Música)',
        title: 'Paisaje Sonoro',
        context: 'Explorar el sonido de la comunidad.',
        problem: 'Apreciación sonora.',
        options: [
          { id: 'a', text: 'Grabar sonidos del mercado y usar herramientas digitales para componer una "sinfonía urbana".', feedback: '¡Creativo! Valora la identidad sonora local.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Escuchar música clásica solamente.', feedback: 'Ignora el contexto local.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'l2_4',
        discipline: 'Artes (Visuales)',
        title: 'Cómic Social',
        context: 'Tratar temas de discriminación mediante el dibujo.',
        problem: 'Narrativa gráfica.',
        options: [
          { id: 'a', text: 'Pedir a Gemini descripciones de personajes diversos para inspirar sus dibujos y romper estereotipos.', feedback: '¡Inclusivo! La IA ayuda a diversificar la representación.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Copiar superhéroes famosos.', feedback: 'Reproduce estereotipos.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'l2_5',
        discipline: 'Español',
        title: 'Fake News Detectives',
        context: 'Los alumnos comparten noticias falsas en redes.',
        problem: 'Alfabetización mediática.',
        options: [
          { id: 'a', text: 'Prohibir el uso de celulares.', feedback: 'No educa.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Usar Gemini para verificar noticias sospechosas y crear un "Manual de Verdad" para la escuela.', feedback: '¡Crítico! Herramienta fundamental para la ciudadanía actual.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 'l2_6',
        discipline: 'Lengua Indígena',
        title: 'App de Vocabulario',
        context: 'Preservar palabras en peligro de olvido.',
        problem: 'Tecnología lingüística.',
        options: [
          { id: 'a', text: 'Crear una base de datos en Sheets con audios de los abuelos pronunciando palabras para hacer una mini-app.', feedback: '¡Patrimonial! Tecnología como archivo vivo.', score: { humanismo: 20, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Escribirlas en el pizarrón.', feedback: 'Eficaz pero efímero.', score: { humanismo: 5, innovacion: 2 }, isCorrect: false }
        ]
      },
      {
        id: 'l2_7',
        discipline: 'Artes (Danza)',
        title: 'Videodanza',
        context: 'Danza para redes sociales con mensaje.',
        problem: 'Expresión corporal digital.',
        options: [
          { id: 'a', text: 'Bailar sin sentido.', feedback: 'Vacío.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Planear coreografías que narren una historia y usar edición de video simple para potenciar el mensaje.', feedback: '¡Artístico! Une cuerpo y tecnología.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 'l2_8',
        discipline: 'Inglés',
        title: 'Tutorial de Cocina',
        context: 'Recetas familiares en inglés.',
        problem: 'Instrucciones y procesos.',
        options: [
          { id: 'a', text: 'Traducir una receta de internet.', feedback: 'Sin conexión personal.', score: { humanismo: 2, innovacion: 2 }, isCorrect: false },
          { id: 'b', text: 'Grabar a su abuela cocinando y añadir subtítulos en inglés generados y revisados con ayuda de IA.', feedback: '¡Entrañable! Valora saberes tradicionales.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 'l2_9',
        discipline: 'Artes (Teatro)',
        title: 'Radioteatro',
        context: 'Contar leyendas locales solo con audio.',
        problem: 'Expresión oral.',
        options: [
          { id: 'a', text: 'Usar IA para generar efectos de sonido (viento, pasos) que ambienten sus voces narrando la leyenda.', feedback: '¡Inmersivo! Enriquece la narración oral.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Leer en voz baja.', feedback: 'Poco expresivo.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'l2_10',
        discipline: 'Español',
        title: 'Revista Digital Escolar',
        context: 'Proyecto final de difusión.',
        problem: 'Edición y publicación.',
        options: [
          { id: 'a', text: 'Imprimir hojas en blanco y negro.', feedback: 'Poco alcance.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Colaborar en un Doc compartido para editar artículos y usar Slides para maquetar una revista PDF interactiva.', feedback: '¡Profesional! Trabajo colaborativo real.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true }
        ]
      }
    ]
  },
  {
    id: 'saberes2',
    title: 'Saberes (Nivel 2)',
    description: 'Profundización: Innovación y Sustentabilidad',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-cyan-100 text-cyan-700 border-cyan-300',
    buttonColor: 'bg-cyan-600 hover:bg-cyan-700',
    scenarios: [
      {
        id: 's2_1',
        discipline: 'Matemáticas',
        title: 'Modelado 3D',
        context: 'Visualizar cuerpos geométricos complejos.',
        problem: 'Geometría espacial.',
        options: [
          { id: 'a', text: 'Usar herramientas de geometría dinámica o IA para visualizar cortes y volúmenes antes de construirlos con cartón.', feedback: '¡Espacial! Desarrolla la abstracción.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Solo ver dibujos planos en el libro.', feedback: 'Limitado.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 's2_2',
        discipline: 'Biología',
        title: 'Huerto Inteligente',
        context: 'Optimizar el riego del huerto escolar.',
        problem: 'Tecnología agrícola.',
        options: [
          { id: 'a', text: 'Regar cuando se acuerden.', feedback: 'Irresponsable.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Diseñar un sistema de riego por goteo calculado con hojas de cálculo según el tipo de planta y clima.', feedback: '¡Sustentable! Ciencia aplicada a la vida.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 's2_3',
        discipline: 'Física',
        title: 'Cohetes de Agua',
        context: 'Entender acción-reacción y aerodinámica.',
        problem: 'Experimentación.',
        options: [
          { id: 'a', text: 'Usar una app de simulación balística para predecir la trayectoria antes del lanzamiento real.', feedback: '¡Científico! Hipótesis y comprobación digital.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Lanzar botellas al azar.', feedback: 'Peligroso y sin método.', score: { humanismo: 0, innovacion: 2 }, isCorrect: false }
        ]
      },
      {
        id: 's2_4',
        discipline: 'Química',
        title: 'Cosmética Natural',
        context: 'Crear jabones o cremas con plantas locales.',
        problem: 'Química orgánica.',
        options: [
          { id: 'a', text: 'Mezclar cosas sin saber qué hacen.', feedback: 'Riesgoso.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Investigar propiedades químicas de plantas locales con IA y formular recetas seguras.', feedback: '¡Emprendedor! Química útil y contextualizada.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 's2_5',
        discipline: 'Matemáticas',
        title: 'Arte Fractal',
        context: 'Relacionar matemáticas con belleza.',
        problem: 'Patrones.',
        options: [
          { id: 'a', text: 'Programar o usar software para generar fractales y analizar su autosimilitud.', feedback: '¡Estético! Matemáticas visuales.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Hacer planas de números.', feedback: 'Aburrido.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 's2_6',
        discipline: 'Biología',
        title: 'Composta Tech',
        context: 'Seguimiento de descomposición.',
        problem: 'Procesos biológicos.',
        options: [
          { id: 'a', text: 'Llevar una bitácora digital con fotos diarias y temperatura para graficar la velocidad de descomposición.', feedback: '¡Metódico! Registro científico riguroso.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Tirar la basura y esperar.', feedback: 'Pasivo.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 's2_7',
        discipline: 'Física',
        title: 'Acústica del Aula',
        context: 'Hay mucho eco en el salón.',
        problem: 'Ondas sonoras.',
        options: [
          { id: 'a', text: 'Gritar más fuerte.', feedback: 'Dañino.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Usar una app de sonómetro para medir decibeles y diseñar paneles acústicos con cartón de huevo.', feedback: '¡Solucionador! Física para mejorar el entorno.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true }
        ]
      },
      {
        id: 's2_8',
        discipline: 'Química',
        title: 'Reciclaje de Plásticos',
        context: 'Identificar tipos de plástico para reciclar.',
        problem: 'Polímeros.',
        options: [
          { id: 'a', text: 'Usar visión artificial (Lens) para leer códigos de resina y clasificarlos correctamente.', feedback: '¡Ecológico! Tecnología para la sustentabilidad.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Quemar el plástico.', feedback: 'Tóxico y prohibido.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 's2_9',
        discipline: 'Matemáticas',
        title: 'Criptografía Básica',
        context: 'Enviar mensajes secretos.',
        problem: 'Lógica y patrones.',
        options: [
          { id: 'a', text: 'Crear su propio cifrado César y usar hojas de cálculo para codificar y decodificar mensajes.', feedback: '¡Lógico! Introducción a la ciberseguridad.', score: { humanismo: 5, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Pasar papelitos en clase.', feedback: 'Distractor.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 's2_10',
        discipline: 'Ciencias',
        title: 'Estación Meteorológica',
        context: 'Predecir lluvias locales.',
        problem: 'Medición y clima.',
        options: [
          { id: 'a', text: 'Adivinar viendo el cielo.', feedback: 'Impreciso.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false },
          { id: 'b', text: 'Construir instrumentos caseros, registrar datos en la nube y comparar con pronósticos de IA.', feedback: '¡Científico Ciudadano! Aporte a la comunidad.', score: { humanismo: 15, innovacion: 15 }, isCorrect: true }
        ]
      }
    ]
  },
  {
    id: 'etica2',
    title: 'Ética y Sociedades (Nivel 2)',
    description: 'Profundización: Ciudadanía y Derechos',
    icon: <Shield className="w-8 h-8" />,
    color: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    buttonColor: 'bg-emerald-600 hover:bg-emerald-700',
    scenarios: [
      {
        id: 'e2_1',
        discipline: 'Geografía',
        title: 'Mapeo de Riesgos',
        context: 'Identificar zonas peligrosas en la colonia.',
        problem: 'Prevención de desastres.',
        options: [
          { id: 'a', text: 'Crear un mapa colaborativo en My Maps marcando baches, zonas inundables y alumbrado fallido.', feedback: '¡Comunitario! Herramienta de gestión real.', score: { humanismo: 15, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Solo quejarse.', feedback: 'No resuelve.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_2',
        discipline: 'Historia',
        title: 'Museo Virtual',
        context: 'Objetos antiguos de las familias.',
        problem: 'Patrimonio.',
        options: [
          { id: 'a', text: 'Fotografiar objetos familiares antiguos y crear una galería virtual con audios explicando su historia.', feedback: '¡Identidad! Valora la microhistoria familiar.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Tirar cosas viejas.', feedback: 'Pierde memoria.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_3',
        discipline: 'Cívica',
        title: 'Simulacro Electoral',
        context: 'Elegir jefe de grupo democráticamente.',
        problem: 'Democracia.',
        options: [
          { id: 'a', text: 'Usar Formularios de Google para voto secreto y graficar resultados en tiempo real.', feedback: '¡Transparente! Tecnología para la democracia.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Alzar la mano.', feedback: 'Presión social.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_4',
        discipline: 'Geografía',
        title: 'Recursos Satelitales',
        context: 'Ver la deforestación local.',
        problem: 'Conciencia ambiental.',
        options: [
          { id: 'a', text: 'Usar Timelapse de Google Earth para ver cómo ha cambiado su región en 30 años.', feedback: '¡Impactante! Evidencia visual del cambio.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Imaginar el bosque.', feedback: 'Menos efectivo.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_5',
        discipline: 'Historia',
        title: 'Voces del Ayer',
        context: 'Entrevistar a adultos mayores sobre eventos pasados.',
        problem: 'Historia oral.',
        options: [
          { id: 'a', text: 'Grabar entrevistas y usar herramientas de transcripción para analizar coincidencias en los relatos.', feedback: '¡Investigador! Sistematiza la memoria oral.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'No preguntarles nada.', feedback: 'Desaprovecha sabiduría.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_6',
        discipline: 'Cívica',
        title: 'Campaña Antidiscriminación',
        context: 'Combatir el bullying.',
        problem: 'Inclusión.',
        options: [
          { id: 'a', text: 'Hacer carteles digitales virales con mensajes positivos creados por ellos.', feedback: '¡Activismo! Uso positivo de redes.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Ignorar el problema.', feedback: 'Cómplice.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_7',
        discipline: 'Geografía',
        title: 'Demografía Viva',
        context: '¿Quiénes somos en la escuela?',
        problem: 'Población.',
        options: [
          { id: 'a', text: 'Hacer un censo escolar digital y analizar de dónde vienen las familias (migración interna).', feedback: '¡Autoconocimiento! Entender la diversidad escolar.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Copiar datos del INEGI nacional.', feedback: 'Poco específico.', score: { humanismo: 5, innovacion: 2 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_8',
        discipline: 'Historia',
        title: 'Documental Escolar',
        context: 'Historia de la fundación de la escuela.',
        problem: 'Investigación.',
        options: [
          { id: 'a', text: 'Recopilar fotos viejas, escanearlas y hacer un mini-documental narrado.', feedback: '¡Identidad! Sentido de pertenencia.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Leer la placa de inauguración.', feedback: 'Superficial.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_9',
        discipline: 'Cívica',
        title: 'Reglamento Participativo',
        context: 'Las reglas actuales son injustas.',
        problem: 'Legalidad.',
        options: [
          { id: 'a', text: 'Editar colaborativamente un nuevo reglamento en un Doc donde todos puedan comentar y sugerir.', feedback: '¡Democrático! Construcción colectiva de normas.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Imponer reglas nuevas.', feedback: 'Autoritario.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'e2_10',
        discipline: 'Ética',
        title: 'IA y Sesgos',
        context: '¿La IA es racista o machista?',
        problem: 'Ética tecnológica.',
        options: [
          { id: 'a', text: 'Pedir a la IA imágenes de "una persona exitosa" y analizar si hay sesgos de género o raza en los resultados.', feedback: '¡Crítico! Fundamental para entender la tecnología hoy.', score: { humanismo: 20, innovacion: 20 }, isCorrect: true },
          { id: 'b', text: 'Creer ciegamente en la IA.', feedback: 'Peligroso.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      }
    ]
  },
  {
    id: 'humano2',
    title: 'De lo Humano (Nivel 2)',
    description: 'Profundización: Bienestar y Futuro',
    icon: <Heart className="w-8 h-8" />,
    color: 'bg-rose-100 text-rose-700 border-rose-300',
    buttonColor: 'bg-rose-600 hover:bg-rose-700',
    scenarios: [
      {
        id: 'h2_1',
        discipline: 'Ed. Física',
        title: 'Torneo E-Sports Activo',
        context: 'Les gustan los videojuegos, no el deporte.',
        problem: 'Sedentarismo.',
        options: [
          { id: 'a', text: 'Organizar un torneo de videojuegos que requieran movimiento (baile, deportes) o intercalar partidas con retos físicos reales.', feedback: '¡Híbrido! Usa su interés para activarlos.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Prohibir los videojuegos.', feedback: 'Rechazo.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_2',
        discipline: 'Tecnología',
        title: 'Diseño de App',
        context: 'Solucionar un problema escolar.',
        problem: 'Desarrollo de software.',
        options: [
          { id: 'a', text: 'Prototipar en papel y luego usar herramientas de diseño digital (mockups) para visualizar una App que ayude a la escuela.', feedback: '¡Creativo! Pensamiento de diseño.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Solo hablar de apps famosas.', feedback: 'Pasivo.', score: { humanismo: 2, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_3',
        discipline: 'Tutoría',
        title: 'Plan de Vida Interactivo',
        context: 'Metas a largo plazo.',
        problem: 'Autoconocimiento.',
        options: [
          { id: 'a', text: 'Crear un tablero de visión (Vision Board) digital con imágenes y metas a 5 años.', feedback: '¡Motivador! Visualización del futuro.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Escribir una lista y guardarla.', feedback: 'Se pierde.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_4',
        discipline: 'Ed. Física',
        title: 'Yoga y Relajación',
        context: 'Altos niveles de ansiedad.',
        problem: 'Salud mental y física.',
        options: [
          { id: 'a', text: 'Usar videos o apps para guiar sesiones breves de estiramiento y respiración antes de exámenes.', feedback: '¡Saludable! Herramientas de gestión del estrés.', score: { humanismo: 15, innovacion: 5 }, isCorrect: true },
          { id: 'b', text: 'Decirles que se calmen.', feedback: 'Inútil.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_5',
        discipline: 'Tecnología',
        title: 'Impresión 3D (Teoría)',
        context: 'Reparar cosas rotas en la escuela.',
        problem: 'Cultura Maker.',
        options: [
          { id: 'a', text: 'Diseñar piezas de repuesto simples en 3D (aunque no se impriman, diseñar la solución).', feedback: '¡Resolutivo! Mentalidad de reparación vs desecho.', score: { humanismo: 10, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Tirar lo roto.', feedback: 'Desperdicio.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_6',
        discipline: 'Tutoría',
        title: 'Habilidades Blandas',
        context: 'Saben mucho pero no saben trabajar en equipo.',
        problem: 'Colaboración.',
        options: [
          { id: 'a', text: 'Usar juegos de rol en línea o simuladores de toma de decisiones en equipo.', feedback: '¡Formativo! Práctica de soft skills.', score: { humanismo: 15, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Dar una conferencia sobre el trabajo en equipo.', feedback: 'Teórico.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_7',
        discipline: 'Ed. Física',
        title: 'Hidratación Inteligente',
        context: 'Toman mucho refresco.',
        problem: 'Hábitos.',
        options: [
          { id: 'a', text: 'Usar una app o tabla digital para registrar su consumo de agua vs refresco y retarse a mejorar.', feedback: '¡Consciente! Gamificación de hábitos saludables.', score: { humanismo: 10, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Prohibir traer botellas.', feedback: 'Absurdo.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_8',
        discipline: 'Tecnología',
        title: 'Edición de Video',
        context: 'Comunicar ideas eficazmente.',
        problem: 'Alfabetización digital.',
        options: [
          { id: 'a', text: 'Aprender a editar videos cortos en el celular para presentar sus proyectos finales.', feedback: '¡Actual! Habilidad clave hoy en día.', score: { humanismo: 5, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Exponer solo con cartulinas.', feedback: 'Tradicional.', score: { humanismo: 5, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_9',
        discipline: 'Socioemocional',
        title: 'Red de Apoyo',
        context: 'Se sienten solos.',
        problem: 'Comunidad.',
        options: [
          { id: 'a', text: 'Crear un "Banco de Tiempo" digital donde los alumnos intercambien habilidades (ej. "te enseño a dibujar" por "me ayudas con mate").', feedback: '¡Solidario! Teje comunidad escolar.', score: { humanismo: 20, innovacion: 10 }, isCorrect: true },
          { id: 'b', text: 'Cada quien sus problemas.', feedback: 'Egoísta.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      },
      {
        id: 'h2_10',
        discipline: 'Comunidad',
        title: 'Voluntariado Digital',
        context: 'Ayudar fuera de la escuela.',
        problem: 'Servicio social.',
        options: [
          { id: 'a', text: 'Organizar una campaña de alfabetización digital para la comunidad vecina.', feedback: '¡Transformador! La escuela como centro de cambio.', score: { humanismo: 20, innovacion: 15 }, isCorrect: true },
          { id: 'b', text: 'Quedarse encerrados en la escuela.', feedback: 'Aislado.', score: { humanismo: 0, innovacion: 0 }, isCorrect: false }
        ]
      }
    ]
  }
];

// --- COMPONENTS ---

const App = () => {
  const [gameState, setGameState] = useState('welcome'); // welcome, routes, path, scenario, feedback, summary
  const [currentRouteId, setCurrentRouteId] = useState(null);
  const [currentScenarioId, setCurrentScenarioId] = useState(null);
  const [completedScenarios, setCompletedScenarios] = useState([]); // Array of IDs 'l1', 's2', etc.
  const [score, setScore] = useState({ humanismo: 0, innovacion: 0 });
  const [selectedOption, setSelectedOption] = useState(null);

  // Helper to get current route data
  const getCurrentRoute = () => ROUTES.find(r => r.id === currentRouteId);
  const getCurrentScenario = () => {
    const route = getCurrentRoute();
    return route ? route.scenarios.find(s => s.id === currentScenarioId) : null;
  };

  const handleStart = () => setGameState('routes');

  const handleSelectRoute = (routeId) => {
    setCurrentRouteId(routeId);
    setGameState('path');
  };

  const handleSelectScenario = (scenarioId) => {
    if (!completedScenarios.includes(scenarioId)) {
      // Check if previous scenario is completed (sequential unlock) within THIS route
      const route = getCurrentRoute();
      const index = route.scenarios.findIndex(s => s.id === scenarioId);
      const prevScenarioId = index > 0 ? route.scenarios[index - 1].id : null;

      if (index === 0 || completedScenarios.includes(prevScenarioId)) {
        setCurrentScenarioId(scenarioId);
        setGameState('scenario');
        setSelectedOption(null);
      }
    }
  };

  const handleSubmitOption = () => {
    if (selectedOption) {
      setGameState('feedback');
      // Update score immediately
      setScore(prev => ({
        humanismo: prev.humanismo + selectedOption.score.humanismo,
        innovacion: prev.innovacion + selectedOption.score.innovacion
      }));
      
      if (selectedOption.isCorrect) {
        setCompletedScenarios(prev => [...prev, currentScenarioId]);
      }
    }
  };

  const handleContinue = () => {
    // Check if route is finished
    const route = getCurrentRoute();
    const allCompleted = route.scenarios.every(s => completedScenarios.includes(s.id));
    
    if (allCompleted) {
      setGameState('summary');
    } else {
      setGameState('path');
    }
  };

  const handleRetry = () => {
    setGameState('scenario');
    setSelectedOption(null);
  };
  
  const handleBackToRoutes = () => setGameState('routes');

  // --- VIEWS ---

  const WelcomeView = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-6 text-center">
      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-3xl w-full border-t-8 border-indigo-600">
        <div className="mb-8 flex justify-center">
          <div className="bg-indigo-100 p-6 rounded-full shadow-inner">
            <Cpu className="w-20 h-20 text-indigo-600" />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4 tracking-tight">Comunidad Educativa IA</h1>
        <h2 className="text-2xl text-indigo-600 font-bold mb-6">Simulador Docente NEM v3.0</h2>
        <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
          Bienvenido, maestro. Selecciona una <strong>Ruta de Aprendizaje</strong>. Ahora contamos con <strong>Nivel 1 (Fundamentos)</strong> y <strong>Nivel 2 (Profundización)</strong> para cada Campo Formativo.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
           <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start">
             <CheckCircle className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0"/>
             <div>
               <h3 className="font-bold text-blue-800">80 Escenarios Totales</h3>
               <p className="text-sm text-blue-600">Desde redacción básica hasta inteligencia artificial ética.</p>
             </div>
           </div>
           <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex items-start">
             <CheckCircle className="w-6 h-6 text-purple-600 mr-3 mt-1 flex-shrink-0"/>
             <div>
               <h3 className="font-bold text-purple-800">Interdisciplinario</h3>
               <p className="text-sm text-purple-600">Conecta materias en cada ruta de aprendizaje.</p>
             </div>
           </div>
        </div>

        <button 
          onClick={handleStart}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-full text-xl transition-all transform hover:scale-105 shadow-xl flex items-center mx-auto"
        >
          Elegir Ruta <ArrowRight className="ml-2 w-6 h-6" />
        </button>
      </div>
    </div>
  );

  const RoutesView = () => (
    <div className="min-h-screen bg-slate-50 p-6">
      <header className="max-w-6xl mx-auto mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Selecciona tu Ruta de Formación</h2>
        <p className="text-gray-500 text-lg">Explora los Niveles de la Nueva Escuela Mexicana</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {ROUTES.map((route) => (
          <div 
            key={route.id}
            className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-indigo-400 transition-all cursor-pointer group`}
            onClick={() => handleSelectRoute(route.id)}
          >
            <div className={`p-6 ${route.color} flex items-center justify-between`}>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  {route.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{route.title}</h3>
                  <p className="opacity-90 font-medium text-sm">{route.description}</p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-2" />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500 font-medium text-xs uppercase tracking-wider">Progreso</span>
                <span className="font-bold text-gray-700 text-sm">
                  {route.scenarios.filter(s => completedScenarios.includes(s.id)).length} / 10
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-1000 ${route.buttonColor.split(' ')[0]}`}
                  style={{ width: `${(route.scenarios.filter(s => completedScenarios.includes(s.id)).length / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PathView = () => {
    const route = getCurrentRoute();
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className={`p-6 ${route.color} shadow-md z-10 sticky top-0`}>
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <button onClick={handleBackToRoutes} className="flex items-center font-bold hover:underline opacity-80 hover:opacity-100">
              <Home className="w-5 h-5 mr-2" /> Menú
            </button>
            <h2 className="text-lg md:text-xl font-bold flex items-center gap-2 truncate">
              {route.icon} {route.title}
            </h2>
            <div className="flex gap-4 text-xs md:text-sm font-bold bg-white/30 px-4 py-2 rounded-full backdrop-blur-md">
               <span className="flex items-center"><Heart className="w-4 h-4 mr-1" /> {score.humanismo}</span>
               <span className="flex items-center"><Cpu className="w-4 h-4 mr-1" /> {score.innovacion}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 relative">
           {/* Path Line */}
           <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-gray-200 transform -translate-x-1/2 z-0 hidden md:block"></div>

           <div className="max-w-4xl mx-auto space-y-8 relative z-10">
             {route.scenarios.map((scenario, index) => {
               const isCompleted = completedScenarios.includes(scenario.id);
               // Check if locked: Must be index 0 OR previous scenario in THIS list must be completed
               const isLocked = index > 0 && !completedScenarios.includes(route.scenarios[index-1].id);
               const isCurrent = !isCompleted && !isLocked;

               return (
                 <div key={scenario.id} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse md:flex-row'} justify-center md:justify-between group`}>
                   
                   {/* Desktop Layout Alternation Spacer */}
                   <div className={`hidden md:block w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'order-last text-left pl-8'}`}>
                      <h3 className={`font-bold text-lg ${isLocked ? 'text-gray-300' : 'text-gray-800'}`}>{scenario.discipline}</h3>
                      <p className={`text-sm ${isLocked ? 'text-gray-300' : 'text-gray-500'}`}>{scenario.title}</p>
                   </div>

                   {/* Node Circle */}
                   <button 
                    onClick={() => handleSelectScenario(scenario.id)}
                    disabled={isLocked || isCompleted}
                    className={`
                      w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-lg transition-all transform z-20 relative
                      ${isCompleted ? 'bg-green-500 border-green-200 text-white' : ''}
                      ${isCurrent ? `${route.buttonColor} border-white scale-110 ring-4 ring-indigo-200 animate-pulse` : ''}
                      ${isLocked ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed' : ''}
                      ${!isLocked && !isCompleted ? 'cursor-pointer hover:scale-110 text-white' : ''}
                    `}
                   >
                     {isCompleted ? <CheckCircle className="w-8 h-8"/> : isLocked ? <Lock className="w-6 h-6"/> : <span className="font-bold text-xl">{index + 1}</span>}
                   </button>

                   {/* Mobile Label */}
                   <div className="md:hidden ml-4 flex-1">
                      <h3 className={`font-bold ${isLocked ? 'text-gray-400' : 'text-gray-800'}`}>{scenario.discipline}</h3>
                      <p className="text-xs text-gray-500">{scenario.title}</p>
                   </div>

                   {/* Spacer for other side */}
                   <div className="hidden md:block w-5/12"></div>
                 </div>
               )
             })}
           </div>
        </div>
      </div>
    );
  };

  const ScenarioView = () => {
    const route = getCurrentRoute();
    const scenario = getCurrentScenario();
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          {/* Side Info */}
          <div className={`${route.buttonColor} p-8 md:w-1/3 text-white flex flex-col justify-between`}>
              <div>
                <div className="flex items-center gap-2 mb-6 opacity-80">
                   <ArrowRight className="w-4 h-4 rotate-180 cursor-pointer hover:scale-110" onClick={() => setGameState('path')} />
                   <span className="uppercase tracking-widest text-xs font-bold cursor-pointer">Volver al mapa</span>
                </div>
                <div className="mb-4 inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {scenario.discipline}
                </div>
                <h2 className="text-3xl font-bold mb-4 leading-tight">{scenario.title}</h2>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <h4 className="font-bold mb-2 flex items-center"><MapPin className="w-4 h-4 mr-2"/> Contexto:</h4>
                  <p className="text-sm opacity-90 leading-relaxed">{scenario.context}</p>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-xs opacity-60 mb-2">Campo Formativo:</p>
                <div className="flex items-center gap-2 font-bold">
                  {route.icon} {route.title}
                </div>
              </div>
          </div>

          {/* Interaction Area */}
          <div className="p-8 md:w-2/3 flex flex-col justify-center bg-white">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-start">
                <span className="bg-orange-100 text-orange-600 p-2 rounded-lg mr-3 mt-1"><Activity className="w-5 h-5"/></span>
                {scenario.problem}
              </h3>

              <div className="space-y-4 mb-8">
               {scenario.options.map((option) => (
                 <button
                   key={option.id}
                   onClick={() => setSelectedOption(option)}
                   className={`w-full p-5 rounded-xl border-2 text-left transition-all flex items-start group hover:shadow-md ${
                     selectedOption?.id === option.id
                       ? `border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200`
                       : 'border-gray-100 bg-white hover:border-gray-300'
                   }`}
                 >
                   <div className={`w-6 h-6 rounded-full border-2 mr-4 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                     selectedOption?.id === option.id ? 'border-indigo-600' : 'border-gray-300 group-hover:border-gray-400'
                   }`}>
                     {selectedOption?.id === option.id && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                   </div>
                   <span className={`text-sm md:text-base ${selectedOption?.id === option.id ? 'text-indigo-900 font-medium' : 'text-gray-600'}`}>
                     {option.text}
                   </span>
                 </button>
               ))}
              </div>

              <button 
                onClick={handleSubmitOption}
                disabled={!selectedOption}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform ${
                  selectedOption 
                    ? 'bg-gray-900 text-white hover:bg-black hover:scale-[1.02] shadow-xl' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirmar Decisión
              </button>
          </div>
        </div>
      </div>
    );
  };

  const FeedbackView = () => {
    const isCorrect = selectedOption.isCorrect;
    
    // Pool de reflexiones humanistas para respuestas incorrectas
    const reflectionMessages = [
      { title: "La tecnología es el medio, no el fin", text: "Recuerda que el objetivo es detonar el pensamiento crítico del estudiante, no sustituir su esfuerzo cognitivo." },
      { title: "Prioricemos el proceso formativo", text: "La IA puede dar resultados inmediatos, pero el verdadero aprendizaje ocurre en el camino, no en la meta." },
      { title: "El factor humano es irremplazable", text: "Ninguna herramienta digital sustituye la empatía, la ética y el acompañamiento docente que tú brindas." },
      { title: "Innovación con sentido pedagógico", text: "Usar tecnología sin propósito no es innovar. Siempre pregúntate: ¿Qué competencia humana estoy potenciando?" },
      { title: "Más allá de la eficiencia", text: "La educación no se trata solo de velocidad, sino de profundidad, reflexión y conexión con la comunidad." },
      { title: "El alumno al centro", text: "La herramienta más potente en el aula sigue siendo la curiosidad del estudiante. La IA solo debe servir para alimentarla." }
    ];

    // Pool de mensajes de acierto pedagógico
    const successMessages = [
      { title: "¡Excelente Estrategia Didáctica!", text: "Has puesto al estudiante como protagonista, usando la tecnología para potenciar su agencia y creatividad." },
      { title: "Pedagogía Humanista en Acción", text: "Tu decisión fomenta el pensamiento crítico y la conexión emocional, claves para una formación integral." },
      { title: "Metodología Activa Impulsada", text: "Al integrar la IA como herramienta de indagación, promueves la construcción autónoma del conocimiento." },
      { title: "Didáctica Integradora", text: "Lograste vincular los saberes tecnológicos con la realidad comunitaria del alumno de forma significativa." },
      { title: "Formación Integral Lograda", text: "Más allá del contenido, estás desarrollando habilidades para la vida y la ciudadanía digital responsable." },
      { title: "¡Acierto Formativo!", text: "La tecnología aquí actúa como un puente para el diálogo y la colaboración, no como un sustituto del pensamiento." }
    ];

    // Seleccionar mensaje aleatorio solo una vez al montar la vista
    const [randomReflection] = useState(() => reflectionMessages[Math.floor(Math.random() * reflectionMessages.length)]);
    const [randomSuccess] = useState(() => successMessages[Math.floor(Math.random() * successMessages.length)]);

    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className={`bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden border-t-8 ${isCorrect ? 'border-green-500' : 'border-orange-500'}`}>
          <div className="p-8 text-center">
              <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 ${isCorrect ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                {isCorrect ? <Award className="w-10 h-10"/> : <Lightbulb className="w-10 h-10"/>}
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                {isCorrect ? randomSuccess.title : randomReflection.title}
              </h2>
              
              <p className="text-gray-500 mb-8 font-medium italic">
                "{isCorrect ? randomSuccess.text : randomReflection.text}"
              </p>

              <div className="bg-gray-50 rounded-xl p-6 text-left mb-8 border border-gray-100 relative">
                <div className={`absolute top-0 left-0 w-1 h-full rounded-l-xl ${isCorrect ? 'bg-green-400' : 'bg-orange-400'}`}></div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {selectedOption.feedback}
                </p>
                <div className="mt-4 flex gap-4 text-xs font-bold uppercase tracking-wider border-t pt-4">
                  <span className="text-purple-600">Humanismo: +{selectedOption.score.humanismo}</span>
                  <span className="text-blue-600">Innovación: +{selectedOption.score.innovacion}</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                {isCorrect ? (
                   <button onClick={handleContinue} className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                     Continuar Camino
                   </button>
                ) : (
                  <button onClick={handleRetry} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                    Intentar de Nuevo
                  </button>
                )}
              </div>
          </div>
        </div>
      </div>
    );
  };

  const SummaryView = () => {
    const route = getCurrentRoute();
    
    return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl p-10 text-center relative overflow-hidden">
        {/* Confetti effect background (simplified with dots) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-10 left-10 w-4 h-4 bg-red-500 rounded-full"></div>
           <div className="absolute bottom-20 right-20 w-6 h-6 bg-blue-500 rounded-full"></div>
           <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-yellow-500 rounded-full"></div>
        </div>

        <Award className="w-24 h-24 text-yellow-500 mx-auto mb-6 drop-shadow-lg" />
        
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">¡Ruta Completada!</h1>
        <h2 className={`text-2xl font-bold mb-6 ${route.color.split(' ')[1]}`}>{route.title}</h2>
        
        <p className="text-gray-600 text-lg mb-8">
          Has completado con éxito este nivel del Campo Formativo. Tu enfoque humanista en el uso de la IA inspirará a tus alumnos.
        </p>

        <div className="flex justify-center gap-8 mb-10">
          <div className="text-center">
            <div className="text-4xl font-black text-purple-700">{score.humanismo}</div>
            <div className="text-xs font-bold text-gray-400 uppercase">Puntos Humanismo</div>
          </div>
          <div className="w-px bg-gray-200"></div>
          <div className="text-center">
            <div className="text-4xl font-black text-blue-700">{score.innovacion}</div>
            <div className="text-xs font-bold text-gray-400 uppercase">Puntos Innovación</div>
          </div>
        </div>

        <button 
          onClick={handleBackToRoutes}
          className="bg-gray-900 hover:bg-black text-white font-bold py-4 px-10 rounded-xl transition-all w-full"
        >
          Explorar Otra Ruta
        </button>
      </div>
    </div>
  )};

  return (
    <div className="font-sans antialiased text-gray-900 selection:bg-indigo-100">
      {gameState === 'welcome' && <WelcomeView />}
      {gameState === 'routes' && <RoutesView />}
      {gameState === 'path' && <PathView />}
      {gameState === 'scenario' && <ScenarioView />}
      {gameState === 'feedback' && <FeedbackView />}
      {gameState === 'summary' && <SummaryView />}
    </div>
  );
};

export default App;
