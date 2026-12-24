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
  "Git y GitHub": "#c9d1d9",
  "Inteligencia Artificial": "#ff6bb5",
  Proyectos: "#a78bfa",
};

/** Ícono grande de cada ruta */
const ROUTE_ICONS = {
  "Matemática y Estadística": "🧮",
  Python: "🐍",
  SQL: "🗄️",
  Excel: "📊",
  "Power BI": "📈",
  "Git y GitHub": "🔀",
  "Inteligencia Artificial": "🤖",
  Proyectos: "🚀",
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
    "Básico 1: Configuración del entorno (VS Code / Colab), primer programa, variables, tipos de datos y entrada/salida",
    "Básico 2: Operadores aritméticos, lógicos y relacionales, condicionales (if / elif / else) y lógica aplicada a negocio",
    "Básico 3: Bucles while y for, range, acumuladores, contadores, break/continue y validación de datos",
    "Básico 4: Cadenas de texto (slicing y métodos de limpieza), listas, indexación y manipulación de colecciones",
    "Básico 5: Tuplas, conjuntos (sets), diccionarios y estructuras anidadas para representar registros y tablas",
    "Intermedio 1: Funciones en profundidad (parámetros por defecto, *args/**kwargs, retorno múltiple), scope y lambda",
    "Intermedio 2: List/Dict comprehensions, map/filter/zip/enumerate y manejo robusto de errores (try/except/finally)",
    "Intermedio 3: Lectura y escritura de archivos (TXT, CSV, Excel y JSON), módulos, entornos virtuales y fechas (datetime)",
    "Intermedio 4: Expresiones regulares (regex) para limpieza de texto, consumo básico de APIs/HTTP con requests y automatización",
    "Intermedio 5 (Cierre para datos): Bases de NumPy y Pandas (Series y DataFrames) + proyecto integrador de inicio a fin",
  ],
  py2: [
    "Repaso exprés y funciones", "Funciones en profundidad", "Listas avanzadas", "Tuplas y conjuntos",
    "Diccionarios avanzados", "Archivos de texto", "Archivos CSV", "Manejo de errores",
    "Módulos y librerías", "Mini proyecto de cierre",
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
    "Básico 1: Bases de datos relacionales, instalación y entorno SQL Server (SSMS), tipos de datos y primeras consultas SELECT",
    "Básico 2: Filtros con WHERE, operadores lógicos (AND, OR, IN, BETWEEN, LIKE, IS NULL), DISTINCT, ORDER BY y TOP",
    "Básico 3: Funciones de texto, matemáticas y manejo de fechas en T-SQL (CAST, CONVERT, DATEDIFF, DATEPART, FORMAT)",
    "Básico 4: Lógica condicional con CASE WHEN, manejo de nulos (ISNULL, COALESCE) y agregaciones (COUNT, SUM, AVG, MIN, MAX)",
    "Básico 5: Agrupación de datos con GROUP BY, filtros sobre grupos con HAVING y métricas comerciales básicas",
    "Intermedio 1: Definición y manipulación de datos (DDL y DML): CREATE/ALTER TABLE, claves (PK/FK), restricciones, INSERT, UPDATE y DELETE",
    "Intermedio 2: Relaciones entre tablas y cruces esenciales: INNER JOIN, LEFT JOIN, RIGHT JOIN y FULL OUTER JOIN",
    "Intermedio 3: JOINs con múltiples tablas, self-joins, registros sin coincidencia y conjuntos (UNION, UNION ALL, INTERSECT, EXCEPT)",
    "Intermedio 4: Subconsultas (escalares, IN/EXISTS y en FROM), tablas derivadas, vistas (VIEW) y tablas temporales en SQL Server",
    "Intermedio 5 (Puente a Avanzado): Introducción práctica a CTEs (WITH), cálculo de KPIs y proyecto integrador en SQL Server",
  ],
  sql2: [
    "Repaso y GROUP BY", "HAVING y agrupaciones múltiples", "Relaciones entre tablas", "INNER JOIN",
    "LEFT y RIGHT JOIN", "Más de dos tablas", "UNION y operaciones de conjuntos",
    "Crear tablas y restricciones", "Vistas y diseño básico", "Proyecto de cierre",
  ],
  sqlint: [
    "Repaso exprés en SQL Server (SSMS), GROUP BY y agregaciones",
    "HAVING, filtros sobre grupos y agrupaciones múltiples",
    "Modelado relacional, claves (PK/FK) y relaciones entre tablas",
    "INNER JOIN y cruce práctico de tablas de negocio",
    "LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN y detección de datos faltantes",
    "JOINs con múltiples tablas y operaciones UNION / INTERSECT / EXCEPT",
    "Subconsultas escalares, IN / EXISTS y en cláusulas SELECT / FROM",
    "Introducción a CTEs (WITH) y tablas temporales en T-SQL",
    "Creación de tablas, restricciones, vistas (VIEW) y diseño para reporting",
    "Proyecto integrador: consultas SQL Server intermedias sobre caso real",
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
  git: [
    "Qué es Git y GitHub: instalación, configuración inicial y creación de tu cuenta",
    "Tu primer repositorio local: git init, status, add, commit e historial",
    "Conexión con GitHub y subida de repositorios: remote, push y archivo .gitignore",
    "Ramas (branches), merge y organización de versiones en proyectos",
    "Sincronización y trabajo con repositorios: clone, pull y solución de conflictos básicos",
    "Portafolio profesional en GitHub: README claro y publicación de tu proyecto de datos",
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
  xlanalistas: [
    "Entorno de trabajo, formatos y limpieza inicial", "Fórmulas esenciales y referencias relativas/absolutas",
    "Funciones lógicas: SI, Y, O y SI.CONJUNTO", "Funciones de texto, fechas y validación de datos",
    "Búsquedas y cruces: BUSCARV, BUSCARX e ÍNDICE/COINCIDIR", "Funciones de resumen condicional y matrices dinámicas",
    "Tablas dinámicas 1: estructura, agrupación y campos calculados", "Tablas dinámicas 2: segmentadores, escalas y análisis",
    "Power Query Básico 1: importación de archivos y limpieza de filas/columnas", "Power Query Básico 2: tipos de datos, texto, fechas y columnas condicionales",
    "Power Query Intermedio 1: combinar (Merge) y anexar (Append) consultas", "Power Query Intermedio 2: anulación de dinamización (Unpivot) y agrupación",
    "Power Query Intermedio 3: consolidación automática de carpetas y actualización", "Diseño de dashboards y KPIs ejecutivos en Excel",
    "Proyecto final: flujo completo de limpieza con Power Query y dashboard",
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
  proy_bi: [
    "Definición de caso de negocio y arquitectura de datos",
    "Extracción y limpieza masiva con Power Query y SQL",
    "Modelado estrella y consultas analíticas en SQL Server",
    "Cálculo de KPIs ejecutivos con DAX y análisis en Excel",
    "Diseño de dashboard interactivo de alto impacto en Power BI",
    "Storytelling con datos, presentación y armado de portafolio",
  ],
  proy_py: [
    "Planteamiento del problema y fuentes de datos reales",
    "Extracción automatizada con Web Scraping (BeautifulSoup)",
    "Limpieza, cruce y transformación de datos con Pandas",
    "Análisis exploratorio (EDA) y pruebas estadísticas aplicadas",
    "Visualización profesional y reportes con Matplotlib y Seaborn",
    "Documentación en GitHub, LinkedIn y presentación final",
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
  sql1: "SELECT, filtros, orden y funciones. Instalas SQL Server y consultas datos reales.",
  sql1i: "Solo SQL Básico e Intermedio con SQL Server en 10 domingos de 2 h 30 min (25 h en total): desde SELECT hasta JOINs, subconsultas, vistas y base de CTEs, listo para SQL Avanzado.",
  est: "Promedios, dispersión, probabilidad básica y cómo leer datos sin que te engañen.",
  est2: "Pruebas de hipótesis, pruebas A/B, regresión múltiple e inferencia estadística aplicada.",
  xl1: "Lo esencial de Excel en 8 clases: fórmulas, funciones, tablas, gráficos y un reporte final.",
  py2: "Funciones, estructuras de datos, archivos y errores. Cierras con un mini proyecto.",
  sql2: "JOINs, GROUP BY, HAVING y diseño básico de tablas con datos de un negocio.",
  sqlint: "Domina GROUP BY, HAVING, JOINs, UNION, subconsultas, vistas y base de CTEs en SQL Server para entrar directo a SQL Avanzado.",
  xl2: "Funciones avanzadas, tablas dinámicas, Power Query y paneles de control en 8 clases.",
  xlanalistas: "Programa completo de 15 clases: funciones avanzadas, tablas dinámicas, Power Query básico e intermedio y dashboards.",
  py1i: "Full Python Básico e Intermedio en 10 sábados de 2 h 30 min (25 h en total): lógica, funciones, archivos, regex, APIs y base de NumPy/Pandas para análisis de datos.",
  pbi1: "Conectas datos, los limpias, creas gráficos e indicadores y publicas un dashboard completo.",
  mat2: "Funciones, álgebra lineal básica y optimización para análisis de datos.",
  pylimpieza: "Limpia datos sucios, cruza múltiples archivos Excel/CSV y automatiza reportes listos para analizar.",
  sqlavz: "Domina CTEs, Window Functions, rankings, cohortes y métricas avanzadas de negocio en SQL.",
  sqlserver_bi: "Conecta SQL Server con Python y Power BI en un flujo real de trabajo empresarial.",
  pbi2: "Modelo estrella, relaciones, medidas DAX, inteligencia de tiempo y buenas prácticas.",
  git: "Aprende Git y GitHub desde cero en 6 clases para versionar tu código, subir repositorios y armar tu portafolio de datos.",
  scrap: "HTML esencial, requests y BeautifulSoup para extraer datos de páginas web y guardarlos en un archivo.",
  scrap2: "Paginación, limpieza de datos extraídos y automatización de scraping a escala.",
  pydatos: "Análisis exploratorio con Pandas y visualización profesional de datos con Matplotlib y Seaborn.",
  ia1: "Construye modelos de regresión, clasificación y descenso del gradiente desde cero con Python puro.",
  ia2: "Programa árboles de decisión, clustering y redes neuronales con backpropagation desde cero.",
  proy_bi: "Construye de inicio a fin un proyecto empresarial real integrando Excel, Power Query, SQL Server y Power BI para tu portafolio.",
  proy_py: "Desarrolla un proyecto real de ciencia de datos: extrae datos con Web Scraping, límpialos con Pandas y preséntalos con gráficos.",
};

const MAT = "Matemática y Estadística";
const IA = "Inteligencia Artificial";
const PROY = "Proyectos";

/** @type {OfficialCourse[]} Todos los grupos de diciembre a mayo (sin cruces horarios ni sáb/dom 3-5 pm ni lun/mar/jue 9-10:30 pm) */
const OFFICIAL_COURSES = [
  // Diciembre 2026
  { group: "G08", route: MAT, name: "Matemática aplicada 1", days: "Lun, mié y vie", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "18/01/2027", requirement: "Ninguno", syllabus: "mat1", learn: LEARN.mat1 },
  { group: "G09", route: "SQL", name: "SQL Básico 1 · Consultas con SQL Server", days: "Mié y vie", time: "8:00 – 9:00 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "29/01/2027", requirement: "Ninguno", syllabus: "sql1", learn: LEARN.sql1 },
  { group: "G10", route: "Python", name: "Python Básico 1 · Tu primer programa desde cero", days: "Mié y vie", time: "9:30 – 10:30 pm", classes: 10, dur: "1 h", start: "18/12/2026", end: "29/01/2027", requirement: "Ninguno", syllabus: "py1", learn: LEARN.py1 },
  { group: "G11", route: "Power BI", name: "Power BI Básico · Tu primer dashboard", days: "Sáb y dom", time: "8:30 – 10:00 pm", classes: 10, dur: "1 h 30 min", start: "20/12/2026", end: "31/01/2027", requirement: "Ninguno", syllabus: "pbi1", learn: LEARN.pbi1 },

  // Enero 2027
  { group: "G12", route: MAT, name: "Introducción a la Estadística", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "07/01/2027", end: "04/02/2027", requirement: "Ninguno", syllabus: "est", learn: LEARN.est },
  { group: "G13", route: "Python", name: "Python Intensivo (Básico e Intermedio) · 10 clases", days: "Solo sábados", time: "5:30 – 8:00 pm", classes: 10, dur: "2 h 30 min", start: "09/01/2027", end: "13/03/2027", requirement: "Ninguno", syllabus: "py1i", learn: LEARN.py1i },
  { group: "G14", route: "SQL", name: "SQL Intensivo (Básico e Intermedio) · 10 clases", days: "Solo domingos", time: "5:30 – 8:00 pm", classes: 10, dur: "2 h 30 min", start: "10/01/2027", end: "14/03/2027", requirement: "Ninguno", syllabus: "sql1i", learn: LEARN.sql1i },
  { group: "G15", route: MAT, name: "Matemática aplicada 2 · Continuación", days: "Lun, mié y vie", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "27/01/2027", end: "17/02/2027", requirement: "Matemática aplicada 1", syllabus: "mat2", learn: LEARN.mat2 },

  // Febrero 2027
  { group: "G16", route: "Python", name: "Python para Limpieza y Preparación de Datos", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "01/02/2027", end: "22/02/2027", requirement: "Python Básico 2 (o en curso Python Intensivo)", syllabus: "pylimpieza", learn: LEARN.pylimpieza },
  { group: "G17", route: "SQL", name: "SQL Server Nivel Intermedio · JOINs, Subconsultas, Vistas y CTEs", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 10, dur: "1 h", start: "01/02/2027", end: "22/02/2027", requirement: "SQL Básico 1 (o en curso SQL Intensivo)", syllabus: "sqlint", learn: LEARN.sqlint },
  { group: "G18", route: "SQL", name: "SQL Server Nivel Intermedio · JOINs, Subconsultas, Vistas y CTEs", days: "Mié y vie", time: "8:00 – 9:00 pm", classes: 10, dur: "1 h", start: "03/02/2027", end: "12/03/2027", requirement: "SQL Básico 1 (continuación de G09)", syllabus: "sqlint", learn: LEARN.sqlint },
  { group: "G19", route: "Power BI", name: "Power BI Intermedio · Modelo de datos y DAX", days: "Sáb y dom", time: "8:30 – 10:00 pm", classes: 10, dur: "1 h 30 min", start: "06/02/2027", end: "07/03/2027", requirement: "Power BI Básico (continuación de G11)", syllabus: "pbi2", learn: LEARN.pbi2 },
  { group: "G20", route: "Python", name: "Web Scraping Básico 1 · HTML, requests y BeautifulSoup", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "10/02/2027", end: "26/02/2027", requirement: "Python Básico 2 (o en curso Python Intensivo)", syllabus: "scrap", learn: LEARN.scrap },
  { group: "G21", route: MAT, name: "Estadística aplicada 2 · Continuación e inferencia", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "11/02/2027", end: "16/03/2027", requirement: "Introducción a la Estadística", syllabus: "est2", learn: LEARN.est2 },
  { group: "G22", route: "Python", name: "Python para Análisis de Datos y Gráficos · Pandas, Matplotlib y Seaborn", days: "Lun, mar y jue", time: "6:00 – 7:00 pm", classes: 10, dur: "1 h", start: "23/02/2027", end: "18/03/2027", requirement: "Python para Limpieza de Datos", syllabus: "pydatos", learn: LEARN.pydatos },
  { group: "G23", route: "Excel", name: "Excel para Analistas · Funciones, Tablas Dinámicas y Power Query", days: "Lun, mar y jue", time: "7:30 – 8:30 pm", classes: 15, dur: "1 h", start: "23/02/2027", end: "01/04/2027", requirement: "Ninguno", syllabus: "xlanalistas", learn: LEARN.xlanalistas },

  // Marzo 2027
  { group: "G24", route: "Python", name: "Web Scraping Básico 2 · Paginación, limpieza y automatización", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "10/03/2027", end: "26/03/2027", requirement: "Web Scraping Básico 1", syllabus: "scrap2", learn: LEARN.scrap2 },
  { group: "G25", route: IA, name: "Inteligencia Artificial Parte 1 · Modelos de Machine Learning desde cero", days: "Mié y vie", time: "8:00 – 9:30 pm", classes: 6, dur: "1 h 30 min", start: "17/03/2027", end: "07/04/2027", requirement: "Python Intensivo (o Básico 2), Matemática aplicada 1 y Estadística", syllabus: "ia1", learn: LEARN.ia1 },
  { group: "G26", route: "SQL", name: "SQL Avanzado para Análisis de Datos · CTEs y Window Functions", days: "Mar y jue", time: "4:30 – 5:30 pm", classes: 10, dur: "1 h", start: "18/03/2027", end: "22/04/2027", requirement: "SQL Server Nivel Intermedio o SQL Intensivo", syllabus: "sqlavz", learn: LEARN.sqlavz },
  { group: "G27", route: "SQL", name: "Taller Integrador: SQL Server + Python y Power BI", days: "Mié y vie", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "31/03/2027", end: "16/04/2027", requirement: "SQL Server Nivel Intermedio (o Intensivo) y Power BI Básico", syllabus: "sqlserver_bi", learn: LEARN.sqlserver_bi },

  // Abril 2027
  { group: "G28", route: PROY, name: "Proyecto Final de Portafolio 1 · Flujo Empresarial (Excel, SQL y Power BI)", days: "Lun y jue", time: "6:00 – 7:30 pm", classes: 6, dur: "1 h 30 min", start: "05/04/2027", end: "22/04/2027", requirement: "Excel, SQL Básico y Power BI Básico", syllabus: "proy_bi", learn: LEARN.proy_bi },
  { group: "G29", route: PROY, name: "Proyecto Final de Portafolio 2 · Ciencia de Datos con Python (Scraping, Pandas y Gráficos)", days: "Sáb y dom", time: "5:30 – 7:00 pm", classes: 6, dur: "1 h 30 min", start: "10/04/2027", end: "25/04/2027", requirement: "Python para Análisis de Datos y Web Scraping", syllabus: "proy_py", learn: LEARN.proy_py },
  { group: "G30", route: IA, name: "Inteligencia Artificial Parte 2 · Algoritmos y Redes Neuronales desde cero", days: "Sáb y dom", time: "7:30 – 9:00 pm", classes: 6, dur: "1 h 30 min", start: "10/04/2027", end: "25/04/2027", requirement: "Inteligencia Artificial Parte 1", syllabus: "ia2", learn: LEARN.ia2 },
  { group: "G31", route: "Git y GitHub", name: "Git y GitHub desde cero · Sube tus repositorios y portafolio", days: "Mié y vie", time: "7:00 – 8:30 pm", classes: 6, dur: "1 h 30 min", start: "21/04/2027", end: "07/05/2027", requirement: "Ninguno", syllabus: "git", learn: LEARN.git },
];

/** Temas oficiales que entran con la suscripción — cada uno en su propio horario */
const SUBSCRIPTION_TOPICS = [
  { icon: "📊", name: "Excel para Analistas (incluye Power Query básico e intermedio)", color: "#2ed3c0" },
  { icon: "📈", name: "Power BI básico e intermedio", color: "#f2b134" },
  { icon: "🗄️", name: "SQL desde cero (Básico, Intermedio e Intensivo) hasta SQL Avanzado", color: "#3ddc97" },
  { icon: "🔌", name: "Integración empresarial: SQL Server + Python y Power BI", color: "#3ddc97" },
  { icon: "🐍", name: "Python desde cero (Básico, Intermedio e Intensivo) y Limpieza de Datos", color: "#4da3ff" },
  { icon: "📉", name: "Python para Análisis de Datos y Gráficos (Pandas, Matplotlib, Seaborn)", color: "#5ec8ff" },
  { icon: "🕸️", name: "Web scraping con BeautifulSoup (Niveles 1 y 2)", color: "#9b8cff" },
  { icon: "🤖", name: "Inteligencia Artificial (Partes 1 y 2): Modelos de ML y Redes Neuronales desde cero", color: "#ff6bb5" },
  { icon: "➗", name: "Matemática aplicada 1 y 2", color: "#ff8a65" },
  { icon: "📐", name: "Estadística descriptiva e inferencial", color: "#ff8a65" },
  { icon: "🔀", name: "Git y GitHub para análisis de datos y portafolio de repositorios", color: "#c9d1d9" },
  { icon: "🚀", name: "Proyectos finales de portafolio integrando todas las herramientas", color: "#a78bfa" },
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