/* ============================================================
   CONFIGURACIÓN EDITABLE — "Cursos de Análisis de Datos"
   Todo lo que cambia seguido (fechas, precio, cupos, WhatsApp,
   horarios) vive en este archivo. No tocar index.html ni script.js
   para actualizar esta info.

   Nota de arquitectura: este proyecto es HTML + Tailwind (CDN) +
   JS vanilla, sin build ni TypeScript (ver README del repo). Por
   eso el "archivo de datos tipado" se implementa como objetos JS
   documentados con JSDoc (da autocompletado/chequeo en editores
   compatibles) en vez de un .ts real.
   ============================================================ */

// Número real de WhatsApp (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "51900604267";

// Inicio de las clases oficiales (temario completo)
const OFFICIAL_CLASSES_START_LABEL = "2 de noviembre de 2026";

// Fecha límite de la suscripción (pago único, acceso hasta esta fecha)
const SUBSCRIPTION_ACCESS_UNTIL_LABEL = "7 de mayo de 2027";

// Costo del certificado de finalización, por cada curso completado (no está incluido en la suscripción)
const CERTIFICATE_PRICE = 10;

// ---------- Precio y cupos de lanzamiento ----------
// Precio regular (ancla) y precio de lanzamiento con 50% de descuento
const PRICE_REGULAR = 200;
const PRICE_LAUNCH = 100;

// Mensaje prellenado del único botón de WhatsApp de la página (no hay formulario:
// todo el sitio usa este mismo mensaje para inscribirse y pagar)
const WHATSAPP_MESSAGE = `Hola, quiero inscribirme y pagar mis S/ ${PRICE_LAUNCH} 🚀`;

// Cupos totales de lanzamiento con el precio de S/100
const CUPOS_LANZAMIENTO_TOTALES = 50;

// Vacantes que se muestran como disponibles (la página dice "solo quedan N vacantes").
const VACANTES_DISPONIBLES = 4;
const CUPOS_LANZAMIENTO_VENDIDOS = CUPOS_LANZAMIENTO_TOTALES - VACANTES_DISPONIBLES;

// El descuento termina cada día a las 11:59 pm (hora de Lima, UTC-5) y se reinicia solo a medianoche.
const DISCOUNT_UTC_OFFSET_HOURS = -5;

// Mensaje prellenado para enviar la captura del pago
const WHATSAPP_PROOF_MESSAGE = `Hola, ya pagué mis S/ ${PRICE_LAUNCH}. Te envío la captura de mi pago 🧾`;

// Aviso sobre los horarios de los cursos de la suscripción
const SUBSCRIPTION_SCHEDULE_NOTE =
  "Cada curso tiene su propio horario (no todos se dictan al mismo tiempo), así que puedes ir sumando cursos según tu disponibilidad.";

/** Color de la etiqueta de cada ruta */
const ROUTE_COLORS = {
  "Matemática y Estadística": "#ff8a65",
  Python: "#4da3ff",
  SQL: "#3ddc97",
  Excel: "#2ed3c0",
  "Power BI": "#f2b134",
  "Looker Studio": "#c9b037",
  "Inteligencia Artificial": "#ff6bb5",
};

/** Ícono grande de cada ruta */
const ROUTE_ICONS = {
  "Matemática y Estadística": "🧮",
  Python: "🐍",
  SQL: "🗄️",
  Excel: "📊",
  "Power BI": "📈",
  "Looker Studio": "📑",
  "Inteligencia Artificial": "🤖",
};

/**
- Temario de cada curso: solo el tema de cada clase, en orden.
 */
const SYLLABI = {
  py1: [
    "Bienvenida e instalación", "Variables y tipos de datos", "Operadores y expresiones",
    "Condicionales if / elif / else", "Bucle while", "Bucle for y range", "Listas",
    "Cadenas de texto", "Diccionarios y errores", "Mini proyecto de cierre",
  ],
  py1i: [
    "Instalación, primer programa y variables", "Operadores y condicionales", "Bucles while y for",
    "Listas y cadenas de texto", "Diccionarios y manejo de errores", "Proyecto de cierre",
  ],
  py2: [
    "Repaso exprés y funciones", "Funciones en profundidad", "Listas avanzadas", "Tuplas y conjuntos",
    "Diccionarios avanzados", "Archivos de texto", "Archivos CSV", "Manejo de errores",
    "Módulos y librerías", "Mini proyecto de cierre",
  ],
  py2i: [
    "Funciones y parámetros avanzados", "Listas por comprensión, tuplas y conjuntos",
    "Diccionarios avanzados y estructuras anidadas", "Lectura y escritura de archivos TXT y CSV",
    "Manejo de excepciones y módulos", "Proyecto integrador de cierre",
  ],
  pylimpieza: [
    "Lectura de múltiples archivos (CSV, Excel, JSON)", "Limpieza de textos y estandarización",
    "Manejo de fechas, zonas horarias y períodos", "Detección y tratamiento de nulos y duplicados",
    "Transformaciones con funciones y expresiones regulares", "Cruce y consolidación de tablas",
    "Validación automática de calidad de datos", "Automatización de limpieza con scripts",
    "Exportación lista para BI y bases de datos", "Proyecto real: de data cruda a tabla limpia",
  ],
  scrap: [
    "HTML esencial y herramientas del navegador", "Peticiones con requests", "BeautifulSoup 1",
    "BeautifulSoup 2", "Varias páginas y datos limpios", "Proyecto de cierre",
  ],
  scrap2: [
    "Paginación dinámica y parámetros URL", "Sesiones, headers y manejo de bloqueos",
    "Limpieza y normalización de datos extraídos", "Exportación estructurada a CSV, JSON y SQL",
    "Automatización de tareas de extracción", "Proyecto integrador de scraping",
  ],
  pydatos: [
    "Entorno de datos", "NumPy 1", "NumPy 2", "Pandas 1", "Pandas 2", "Pandas 3", "Pandas 4",
    "Matplotlib", "Seaborn", "Proyecto de cierre",
  ],
  ml: [
    "Qué es Machine Learning", "Preparación de datos", "Regresión", "Clasificación",
    "Mejorar el modelo", "Proyecto de cierre",
  ],
  ia1: [
    "Fundamentos matemáticos de IA y vectores con NumPy", "Funciones de pérdida y descenso del gradiente desde cero",
    "Regresión lineal implementada sin librerías de ML", "Regresión logística y clasificación binaria desde cero",
    "Métricas de evaluación, sobreajuste y regularización", "Proyecto Parte 1: modelo predictivo construido desde cero",
  ],
  ia2: [
    "Árboles de decisión y entropía desde cero", "Algoritmo K-Nearest Neighbors (KNN) y clustering K-Means",
    "El perceptrón y fundamentos de redes neuronales", "Backpropagation y entrenamiento de red multicapa desde cero",
    "Optimización y ajuste de hiperparámetros", "Proyecto Parte 2: red neuronal funcional desde cero",
  ],
  sql1: [
    "Bienvenida e instalación", "Tablas y SELECT", "Filtros con WHERE", "Filtros avanzados",
    "Ordenar y limitar", "Funciones de texto y números", "Fechas y CASE", "Funciones de resumen",
    "Insertar, actualizar y borrar", "Práctica integradora",
  ],
  sql1i: [
    "Instalación y primeras consultas", "Filtros y orden", "Funciones de texto, números y fechas",
    "CASE y funciones de resumen", "Insertar, actualizar y borrar", "Práctica integradora",
  ],
  sql2: [
    "Repaso y GROUP BY", "HAVING y agrupaciones múltiples", "Relaciones entre tablas", "INNER JOIN",
    "LEFT y RIGHT JOIN", "Más de dos tablas", "UNION y operaciones de conjuntos",
    "Crear tablas y restricciones", "Vistas y diseño básico", "Proyecto de cierre",
  ],
  sql2i: [
    "Agrupaciones avanzadas con GROUP BY y HAVING", "Modelado relacional e INNER JOIN",
    "LEFT, RIGHT JOIN y cruces de múltiples tablas", "UNION y operaciones de conjuntos",
    "Creación de tablas, restricciones y vistas", "Proyecto integrador de cierre",
  ],
  sqlavz: [
    "Subconsultas correlacionadas y escalares", "CTEs (WITH) y consultas recursivas",
    "Funciones ventana 1: OVER, PARTITION BY y ORDER BY", "Funciones ventana 2: RANK, DENSE_RANK y ROW_NUMBER",
    "Funciones ventana 3: LAG, LEAD y variaciones mensuales", "Acumulados móviles y promedios en SQL",
    "Análisis de cohortes y retención de clientes", "Optimización con índices y planes de ejecución",
    "Resolución de casos técnicos tipo entrevista", "Proyecto de análisis comercial en SQL",
  ],
  sqlserver_bi: [
    "Arquitectura SQL Server para analistas (SSMS)", "Consultas T-SQL y vistas para reporting",
    "Conexión directa SQL Server + Power BI (Import vs DirectQuery)", "Conexión SQL Server + Python (pyodbc y SQLAlchemy)",
    "Automatización de carga de datos desde Python a SQL Server", "Proyecto end-to-end: SQL Server + Python + Power BI",
  ],
  pbi1: [
    "Introducción e instalación", "Obtener datos", "Power Query 1", "Power Query 2", "Modelo de datos",
    "Primeros gráficos", "Segmentaciones e interacciones", "Medidas con DAX básico",
    "Diseño de un dashboard", "Proyecto de cierre",
  ],
  pbi2: [
    "Repaso y buenas prácticas de modelado", "Tabla calendario", "DAX 1", "DAX 2",
    "Inteligencia de tiempo", "Visuales avanzados", "Parámetros y marcadores",
    "Seguridad y publicación", "Rendimiento", "Proyecto de cierre",
  ],
  looker: [
    "Introducción y primera conexión", "Gráficos y controles", "Campos calculados y diseño",
    "Proyecto de cierre",
  ],
  xl1: [
    "Conociendo Excel y formatos", "Fórmulas y referencias", "Función SI", "Funciones de texto y fecha",
    "Ordenar, filtrar y formato condicional", "Tablas y búsquedas", "Gráficos y validación de datos",
    "Proyecto de cierre",
  ],
  xl2: [
    "Repaso y funciones lógicas avanzadas", "Búsquedas y resúmenes avanzados",
    "Funciones de matriz dinámica", "Tablas dinámicas 1", "Tablas dinámicas 2", "Power Query",
    "Paneles de control", "Proyecto de cierre",
  ],
  mat1: [
    "Números y operaciones", "Porcentajes", "Regla de tres y proporciones", "Álgebra básica 1",
    "Álgebra básica 2", "Funciones 1", "Funciones 2", "Funciones cuadráticas y exponenciales",
    "Logaritmos y escalas", "Práctica integradora",
  ],
  est: [
    "Qué es la estadística", "Tablas de frecuencia y gráficos", "Medidas de tendencia central",
    "Medidas de dispersión", "Valores atípicos y diagrama de cajas", "Probabilidad básica",
    "Distribución normal", "Muestreo e intervalos de confianza", "Correlación y regresión simple",
    "Cómo no dejarte engañar por los datos",
  ],
  est2: [
    "Repaso de distribuciones y muestreo", "Estimación puntual y por intervalos",
    "Pruebas de hipótesis 1", "Pruebas de hipótesis 2", "Pruebas A/B aplicadas a negocio",
    "Análisis de varianza (ANOVA)", "Chi-cuadrado y tablas de contingencia",
    "Regresión lineal múltiple 1", "Regresión lineal múltiple 2", "Proyecto de inferencia con datos reales",
  ],
  mat2: [
    "Repaso y funciones", "Sucesiones y series", "Vectores", "Matrices 1", "Matrices 2", "Cálculo 1",
    "Cálculo 2", "Optimización", "Matemática del Machine Learning", "Práctica integradora",
  ],
};

/**
- @typedef {Object} OfficialCourse
- @property {string} group        - Grupo (G01…)
- @property {string} route        - Ruta / herramienta (clave de ROUTE_COLORS)
- @property {string} name
- @property {string} days
- @property {string} time         - Hora de Lima (UTC-5)
- @property {number} classes      - Número de clases
- @property {string} dur          - Duración de cada clase
- @property {string} start        - Inicio, dd/mm/aaaa
- @property {string} end          - Fin, dd/mm/aaaa
- @property {string} requirement
- @property {string} learn        - Qué aprenderás
- @property {string} syllabus     - Clave de SYLLABI
 */


const LEARN = {
  mat1: "Álgebra, funciones y porcentajes aplicados a datos y negocios.",
  py1: "Variables, condicionales y bucles. Resuelves ejercicios reales desde la primera clase.",
  sql1: "SELECT, filtros, orden y funciones. Instalas PostgreSQL y consultas datos reales.",
  sql1i: "Todo SQL Básico 1 en versión intensiva de fin de semana: 6 clases de 1 h 30 min.",
  est: "Promedios, dispersión, probabilidad básica y cómo leer datos sin que te engañen.",
  est2: "Pruebas de hipótesis, pruebas A/B, regresión múltiple e inferencia estadística aplicada.",
  xl1: "Lo esencial de Excel en 8 clases: fórmulas, funciones, tablas, gráficos y un reporte final.",
  py2: "Funciones, estructuras de datos, archivos y errores. Cierras con un mini proyecto.",
  py2i: "Todo Python Básico 2 en versión intensiva de fin de semana: 6 clases de 1 h 30 min.",
  sql2: "JOINs, GROUP BY, HAVING y diseño básico de tablas con datos de un negocio.",
  sql2i: "Todo SQL Básico 2 en versión intensiva de fin de semana: 6 clases de 1 h 30 min.",
  xl2: "Funciones avanzadas, tablas dinámicas, Power Query y paneles de control en 8 clases.",
  py1i: "Todo el Básico 1 en versión intensiva de fin de semana: 6 clases de 1 h 30 min.",
  pbi1: "Conectas datos, los limpias, creas gráficos e indicadores y publicas un dashboard completo.",
  mat2: "Funciones, álgebra lineal básica y optimización para análisis de datos.",
  pylimpieza: "Limpia datos sucios, cruza múltiples archivos Excel/CSV y automatiza reportes listos para analizar.",
  sqlavz: "Domina CTEs, Window Functions, rankings, cohortes y métricas avanzadas de negocio en SQL.",
  sqlserver_bi: "Conecta SQL Server con Python y Power BI en un flujo real de trabajo empresarial.",
  pbi2: "Modelo estrella, relaciones, medidas DAX, inteligencia de tiempo y buenas prácticas.",
  scrap: "HTML esencial, requests y BeautifulSoup para extraer datos de páginas web y guardarlos en un archivo.",
  scrap2: "Paginación, limpieza de datos extraídos y automatización de scraping a escala.",
  pydatos: "Análisis exploratorio con Pandas y visualización profesional de datos con Matplotlib y Seaborn.",
  ml: "Preparas datos, entrenas, evalúas y guardas un modelo de Machine Learning que ya predice.",
  ia1: "Construye modelos de regresión, clasificación y descenso del gradiente desde cero con Python puro.",
  ia2: "Programa árboles de decisión, clustering y redes neuronales con backpropagation desde cero.",
  looker: "Un reporte online gratuito conectado a Google Sheets, listo para compartir.",
};

const MAT = "Matemática y Estadística";
const IA = "Inteligencia Artificial";

/** @type {OfficialCourse[]} Todos los grupos de noviembre a mayo (sin cruces ni sáb/dom 3-5 pm) */
const OFFICIAL_COURSES = [
  // Noviembre 2026
  { group: "G01", route: MAT, name: "Matemática aplicada 1", days: "Lun, mié y vie", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "02/11/2026", end: "23/11/2026", requirement: "Ninguno", syllabus: "mat1", learn: LEARN.mat1 },
  { group: "G02", route: "Python", name: "Python Básico 1 · Tu primer programa desde cero", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "02/11/2026", end: "23/11/2026", requirement: "Ninguno", syllabus: "py1", learn: LEARN.py1 },
  { group: "G03", route: "SQL", name: "SQL Básico 1 · Consultas con PostgreSQL", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 10, dur: "1 h", start: "02/11/2026", end: "23/11/2026", requirement: "Ninguno", syllabus: "sql1", learn: LEARN.sql1 },
  { group: "G04", route: MAT, name: "Introducción a la Estadística", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "03/11/2026", end: "03/12/2026", requirement: "Ninguno", syllabus: "est", learn: LEARN.est },
  { group: "G05", route: "Excel", name: "Excel Básico · Tablas, fórmulas y gráficos", days: "Mié y vie", time: "9:00 – 10:00 am", classes: 8, dur: "1 h", start: "04/11/2026", end: "27/11/2026", requirement: "Ninguno", syllabus: "xl1", learn: LEARN.xl1 },

  // Diciembre 2026
  { group: "G06", route: "SQL", name: "SQL Básico 2 · JOINs y agrupaciones", days: "Lun y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "17/12/2026", end: "28/01/2027", requirement: "SQL Básico 1", syllabus: "sql2", learn: LEARN.sql2 },
  { group: "G07", route: "Python", name: "Python Básico 2 · Funciones, listas y diccionarios", days: "Lun y jue", time: "7:30 – 8:30 pm", classes: 10, dur: "1 h", start: "17/12/2026", end: "28/01/2027", requirement: "Python Básico 1", syllabus: "py2", learn: LEARN.py2 },
  { group: "G08", route: MAT, name: "Matemática aplicada 1", days: "Lun, mié y vie", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "18/01/2027", requirement: "Ninguno", syllabus: "mat1", learn: LEARN.mat1 },
  { group: "G09", route: "SQL", name: "SQL Básico 1 · Consultas con PostgreSQL", days: "Mié y vie", time: "8:00 – 9:00 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "29/01/2027", requirement: "Ninguno", syllabus: "sql1", learn: LEARN.sql1 },
  { group: "G10", route: "Python", name: "Python Básico 1 · Tu primer programa desde cero", days: "Mié y vie", time: "9:30 – 10:30 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "29/01/2027", requirement: "Ninguno", syllabus: "py1", learn: LEARN.py1 },
  { group: "G11", route: "Power BI", name: "Power BI Básico · Tu primer dashboard", days: "Sáb y dom", time: "8:30 – 10:00 pm", classes: 10, dur: "1 h 30 min", start: "19/12/2026", end: "31/01/2027", requirement: "Ninguno", syllabus: "pbi1", learn: LEARN.pbi1 },

  // Enero 2027
  { group: "G12", route: MAT, name: "Introducción a la Estadística", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "05/01/2027", end: "04/02/2027", requirement: "Ninguno", syllabus: "est", learn: LEARN.est },
  { group: "G13", route: "Python", name: "Python Básico 1 Intensivo · 6 clases", days: "Sáb y dom", time: "5:30 – 7:00 pm", classes: 6, dur: "1 h 30 min", start: "09/01/2027", end: "24/01/2027", requirement: "Ninguno", syllabus: "py1i", learn: LEARN.py1i },
  { group: "G14", route: "SQL", name: "SQL Básico 1 Intensivo · 6 clases", days: "Sáb y dom", time: "7:00 – 8:30 pm", classes: 6, dur: "1 h 30 min", start: "09/01/2027", end: "24/01/2027", requirement: "Ninguno", syllabus: "sql1i", learn: LEARN.sql1i },
  { group: "G15", route: MAT, name: "Matemática aplicada 2 · Continuación", days: "Lun, mié y vie", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "27/01/2027", end: "17/02/2027", requirement: "Matemática aplicada 1", syllabus: "mat2", learn: LEARN.mat2 },

  // Febrero 2027
  { group: "G16", route: "Python", name: "Python para Limpieza y Preparación de Datos", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "01/02/2027", end: "22/02/2027", requirement: "Python Básico 2", syllabus: "pylimpieza", learn: LEARN.pylimpieza },
  { group: "G17", route: "SQL", name: "SQL Avanzado para Análisis de Datos · CTEs y Window Functions", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 10, dur: "1 h", start: "01/02/2027", end: "22/02/2027", requirement: "SQL Básico 2", syllabus: "sqlavz", learn: LEARN.sqlavz },
  { group: "G18", route: "Python", name: "Python Básico 1 Intensivo · 6 clases", days: "Sáb y dom", time: "5:30 – 7:00 pm", classes: 6, dur: "1 h 30 min", start: "06/02/2027", end: "21/02/2027", requirement: "Ninguno", syllabus: "py1i", learn: LEARN.py1i },
  { group: "G19", route: "SQL", name: "SQL Básico 1 Intensivo · 6 clases", days: "Sáb y dom", time: "7:00 – 8:30 pm", classes: 6, dur: "1 h 30 min", start: "06/02/2027", end: "21/02/2027", requirement: "Ninguno", syllabus: "sql1i", learn: LEARN.sql1i },
  { group: "G20", route: "Power BI", name: "Power BI Intermedio · Modelo de datos y DAX", days: "Sáb y dom", time: "8:30 – 10:00 pm", classes: 10, dur: "1 h 30 min", start: "06/02/2027", end: "07/03/2027", requirement: "Power BI Básico", syllabus: "pbi2", learn: LEARN.pbi2 },
  { group: "G21", route: "Python", name: "Web Scraping Básico 1 · HTML, requests y BeautifulSoup", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "10/02/2027", end: "26/02/2027", requirement: "Python Básico 2", syllabus: "scrap", learn: LEARN.scrap },
  { group: "G22", route: MAT, name: "Estadística aplicada 2 · Continuación e inferencia", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "11/02/2027", end: "16/03/2027", requirement: "Introducción a la Estadística", syllabus: "est2", learn: LEARN.est2 },
  { group: "G23", route: "Python", name: "Python para Análisis de Datos y Gráficos · Pandas, Matplotlib y Seaborn", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "23/02/2027", end: "18/03/2027", requirement: "Python para Limpieza de Datos", syllabus: "pydatos", learn: LEARN.pydatos },
  { group: "G24", route: "Excel", name: "Excel Básico · Tablas, fórmulas y gráficos", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 8, dur: "1 h", start: "23/02/2027", end: "15/03/2027", requirement: "Ninguno", syllabus: "xl1", learn: LEARN.xl1 },
  { group: "G25", route: "Python", name: "Python Básico 2 Intensivo · 6 clases", days: "Sáb y dom", time: "5:30 – 7:00 pm", classes: 6, dur: "1 h 30 min", start: "27/02/2027", end: "14/03/2027", requirement: "Python Básico 1", syllabus: "py2i", learn: LEARN.py2i },
  { group: "G26", route: "SQL", name: "SQL Básico 2 Intensivo · 6 clases", days: "Sáb y dom", time: "7:00 – 8:30 pm", classes: 6, dur: "1 h 30 min", start: "27/02/2027", end: "14/03/2027", requirement: "SQL Básico 1", syllabus: "sql2i", learn: LEARN.sql2i },

  // Marzo 2027
  { group: "G27", route: "Python", name: "Web Scraping Básico 2 · Paginación, limpieza y automatización", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "10/03/2027", end: "26/03/2027", requirement: "Web Scraping Básico 1", syllabus: "scrap2", learn: LEARN.scrap2 },
  { group: "G28", route: IA, name: "Inteligencia Artificial Parte 1 · Modelos de Machine Learning desde cero", days: "Mié y vie", time: "8:00 – 9:30 pm", classes: 6, dur: "1 h 30 min", start: "10/03/2027", end: "26/03/2027", requirement: "Python Básico 2, Matemática aplicada 1 y Estadística", syllabus: "ia1", learn: LEARN.ia1 },
  { group: "G29", route: "Power BI", name: "Power BI Básico · Tu primer dashboard", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 10, dur: "1 h", start: "16/03/2027", end: "06/04/2027", requirement: "Ninguno", syllabus: "pbi1", learn: LEARN.pbi1 },
  { group: "G30", route: MAT, name: "Estadística aplicada 2 · Continuación e inferencia", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "18/03/2027", end: "20/04/2027", requirement: "Introducción a la Estadística", syllabus: "est2", learn: LEARN.est2 },
  { group: "G31", route: "Python", name: "Machine Learning con scikit-learn · 6 clases", days: "Sáb y dom", time: "7:00 – 8:30 pm", classes: 6, dur: "1 h 30 min", start: "20/03/2027", end: "04/04/2027", requirement: "Python para Análisis de Datos", syllabus: "ml", learn: LEARN.ml },
  { group: "G32", route: "SQL", name: "Taller Integrador: SQL Server + Python y Power BI", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "31/03/2027", end: "16/04/2027", requirement: "SQL Básico 2 y Power BI Básico", syllabus: "sqlserver_bi", learn: LEARN.sqlserver_bi },

  // Abril 2027
  { group: "G33", route: "Python", name: "Python para Análisis de Datos y Gráficos · Pandas, Matplotlib y Seaborn", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "05/04/2027", end: "26/04/2027", requirement: "Python para Limpieza de Datos", syllabus: "pydatos", learn: LEARN.pydatos },
  { group: "G34", route: "Python", name: "Web Scraping Básico 1 · HTML, requests y BeautifulSoup", days: "Sáb y dom", time: "5:30 – 7:00 pm", classes: 6, dur: "1 h 30 min", start: "10/04/2027", end: "25/04/2027", requirement: "Python Básico 2", syllabus: "scrap", learn: LEARN.scrap },
  { group: "G35", route: IA, name: "Inteligencia Artificial Parte 2 · Algoritmos y Redes Neuronales desde cero", days: "Sáb y dom", time: "7:30 – 9:00 pm", classes: 6, dur: "1 h 30 min", start: "10/04/2027", end: "25/04/2027", requirement: "Inteligencia Artificial Parte 1", syllabus: "ia2", learn: LEARN.ia2 },
  { group: "G36", route: "Power BI", name: "Power BI Intermedio · Modelo de datos y DAX", days: "Mié y vie", time: "7:00 – 8:30 pm", classes: 10, dur: "1 h 30 min", start: "21/04/2027", end: "21/05/2027", requirement: "Power BI Básico", syllabus: "pbi2", learn: LEARN.pbi2 },
];

/** Temas oficiales que entran con la suscripción — cada uno en su propio horario */
const SUBSCRIPTION_TOPICS = [
  { icon: "📊", name: "Excel básico e intermedio", color: "#2ed3c0" },
  { icon: "📈", name: "Power BI básico e intermedio", color: "#f2b134" },
  { icon: "🗄️", name: "SQL desde cero hasta SQL Avanzado para Análisis de Datos", color: "#3ddc97" },
  { icon: "🔌", name: "Integración empresarial: SQL Server + Python y Power BI", color: "#3ddc97" },
  { icon: "🐍", name: "Python desde cero y Limpieza de Datos", color: "#4da3ff" },
  { icon: "📉", name: "Python para Análisis de Datos y Gráficos (Pandas, Matplotlib, Seaborn)", color: "#5ec8ff" },
  { icon: "🕸️", name: "Web scraping con BeautifulSoup (Niveles 1 y 2)", color: "#9b8cff" },
  { icon: "🤖", name: "Inteligencia Artificial (Partes 1 y 2): Modelos de ML y Redes Neuronales desde cero", color: "#ff6bb5" },
  { icon: "🧠", name: "Machine Learning aplicado con scikit-learn", color: "#ff6bb5" },
  { icon: "➗", name: "Matemática aplicada 1 y 2", color: "#ff8a65" },
  { icon: "📐", name: "Estadística descriptiva e inferencial", color: "#ff8a65" },
];

/** Qué incluye la suscripción */
const SUBSCRIPTION_INCLUDES = [
  { icon: "🔓", text: `Acceso a todos los cursos hasta el ${SUBSCRIPTION_ACCESS_UNTIL_LABEL}` },
  { icon: "🎯", text: "Cursos 100% enfocados en análisis de datos" },
  { icon: "🗂️", text: "Proyectos reales, con data real" },
  { icon: "📝", text: "Asesoría para armar tu CV de analista de datos" },
  { icon: "🔗", text: "Cómo usar LinkedIn para mostrar tu trabajo" },
  { icon: "🎥", text: "Todas las clases grabadas" },
  { icon: "👥", text: "Comunidad privada de estudiantes" },
  { icon: "📄", text: "Material y ejercicios" },
  { icon: "✨", text: "Cursos nuevos incluidos mientras dure tu suscripción" },
  { icon: "🏅", text: `Certificado de finalización por cada curso (costo aparte: S/ ${CERTIFICATE_PRICE} por curso)` },
];

/** Preguntas frecuentes */
const FAQ_ITEMS = [
  {
    q: "¿Necesito experiencia previa?",
    a: "No, ninguna. Los cursos están pensados para quien nunca ha usado datos. Empezamos desde cero y avanzamos paso a paso.",
  },
  {
    q: "¿Y si no puedo conectarme en vivo?",
    a: "No hay problema: todas las clases quedan grabadas y puedes verlas cuando quieras durante tu acceso.",
  },
  {
    q: "¿Cuánto dura el acceso?",
    a: `Tu suscripción con pago único te da acceso a todos los cursos hasta el ${SUBSCRIPTION_ACCESS_UNTIL_LABEL}.`,
  },
  {
    q: "¿Cómo pago?",
    a: "Yapea al +51 900 604 267 o paga por PayPal en paypal.me/yoshioriveraa. Luego envía la captura de tu pago por WhatsApp y rellena el formulario de inscripción que está en esta página.",
  },
  {
    q: "¿Qué pasa después del 7 de mayo?",
    a: "Tu acceso a los cursos y comunidad vence en esa fecha. Si quieres seguir, te avisaremos de las condiciones para renovar.",
  },
  {
    q: "¿Necesito instalar algo?",
    a: "Lo único que necesitas instalar en todo el programa es Excel y Power BI; el resto de herramientas son en la nube. Esas instalaciones las haces de forma asíncrona, a tu propio ritmo y antes de la clase que las usa — no se pierde tiempo de clase instalando software.",
  },
  {
    q: "¿Las clases son teoría o práctica?",
    a: "30% teoría y 70% práctica. Las sesiones de aprendizaje son sincrónicas (en vivo), y además tendrás ejercicios de práctica de forma diaria para afianzar lo visto en cada clase.",
  },
  {
    q: "¿Obtengo un certificado al finalizar?",
    a: `Sí. El certificado de finalización de cada curso tiene un costo adicional de S/ ${CERTIFICATE_PRICE} (no está incluido en el pago único de la suscripción). Para obtenerlo necesitas presentar el proyecto final del curso que completes.`,
  },
  {
    q: "¿Hay devoluciones si me arrepiento después de pagar?",
    a: "No hay devoluciones. Al confirmar tu pago se reserva tu vacante y se le retira el cupo a otras personas interesadas, por lo que el pago no es reembolsable. Antes de inscribirte, resuelve todas tus dudas por WhatsApp.",
  },
  {
    q: "¿Hay clases los días feriados?",
    a: "No. No hay clases en feriados ni el 8 y 9 de diciembre, 24, 25, 30 y 31 de diciembre, y 1 de enero. Además hay semanas de descanso del 26 de diciembre al 1 de enero y del 1 al 5 de marzo. Las clases quedan grabadas.",
  },
];