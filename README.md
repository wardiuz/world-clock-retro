# World Clock Retro - Reloj Mundial Vintage

<div align="center">

🕐 Una aplicación web retro-futurista para visualizar la hora en múltiples países del mundo

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Estado](https://img.shields.io/badge/estado-estable-brightgreen?style=for-the-badge)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue?style=for-the-badge)

</div>

---

## 📖 Índice

- [Descripción](#-descripción)
- [Características](#-características)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Funcionalidades Detalladas](#-funcionalidades-detalladas)
- [API de Banderas](#-api-de-banderas)
- [Roadmap](#-roadmap)
- [Contribución](#-contribución)
- [Licencia](#-licencia)
- [Autor](#-autor)

---

## 🌟 Descripción

**World Clock Retro** es una aplicación web que permite visualizar la hora actual en diferentes países alrededor del mundo con un diseño inspirado en la estética retro-futurista de los años 80s. 

Con un estilo neón vibrante y efectos CRT nostálgicos, esta aplicación no solo es funcional sino también visualmente atractiva para los amantes del diseño vintage tecnológico.

Perfecta para:
- 👨‍💼 Profesionales que trabajan con equipos internacionales
- 🌍 Personas con familia o amigos en el extranjero
- 🕐 Cualquiera que necesite monitorear múltiples zonas horarias

---

## ✨ Características

- 🌐 **Más de 200 países** disponibles de todos los continentes
- 🎨 **Diseño retro-futurista** con estética neón y efectos CRT
- 🇦🇷 **Banderas reales** de cada país (vía flagcdn.com)
- 💾 **Persistencia local** - Tus relojes se guardan en el navegador
- 🔄 **Actualización en tiempo real** - Cada segundo
- 📱 **Diseño responsivo** - Funciona en desktop y móviles
- 🎯 **Fácil de usar** - Interfaz intuitiva y rápida
- 🌙 **Modo oscuro** por defecto - Cero fatiga visual

---

## 📸 Capturas de Pantalla

<div align="center">

![Captura de Pantalla](images/screenshot.png)
![Captura de Pantalla](images/screenshot2.png)

</div>

> 💡 *World Clock Retro - Interfaz neón con relojes en tiempo real*

---

## 🛠 Tecnologías Utilizadas

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **HTML5** | 5 | Estructura semántica del proyecto |
| **CSS3** | 3 | Estilos con variables CSS, animaciones y Grid |
| **JavaScript** | ES6+ | Lógica de la aplicación sin frameworks |
| **Google Fonts** | - | Fuentes 'Orbitron' y 'Press Start 2P' |
| **FlagCDN** | API | Servicio de banderas de países |
| **LocalStorage** | - | Persistencia de datos en el navegador |

### Dependencias Externas

```html
<!-- Fuentes de Google -->
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Press+Start+2P&display=swap" rel="stylesheet">

<!-- Banderas (cargadas dinámicamente) -->
https://flagcdn.com/w40/{codigo-pais}.png
```

---

## 📦 Instalación

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Conexión a internet (para cargar fuentes y banderas)

### Pasos de Instalación

1. **Clona el repositorio**
```bash
git clone https://github.com/wardiuz/world-clock-retro.git
cd world-clock-retro
```

2. **Abre el archivo HTML**

# Abrir directamente en el navegador
open index.html

---

## 🚀 Uso

### Agregar un Reloj

1. Haz clic en el dropdown **"AGREGAR PAÍS"**
2. Selecciona el país que deseas agregar
3. Presiona el botón **"AGREGAR RELOJ"**
4. El reloj aparecerá en la cuadrícula principal

### Eliminar un Reloj

- Haz clic en el botón **"X"** rojo en la esquina de cada reloj

### Eliminar Todos los Relojes

- Presiona el botón **"ELIMINAR TODOS"** en la barra de controles

### Persistencia de Datos

Los relojes agregados se guardan automáticamente en el **LocalStorage** de tu navegador. Esto significa que:
- ✅ Puedes cerrar la pestaña y volver más tarde
- ✅ Tus relojes seguirán ahí cuando regreses
- ✅ Los datos se mantienen solo en tu navegador (privado)

---

## 📁 Estructura del Proyecto

```
world-clock/
├── index.html          # Archivo HTML principal
├── css/
│   └── styles.css      # Todos los estilos de la aplicación
├── js/
│   └── app.js          # Lógica y funcionalidad de la aplicación
├── images/             # Carpeta para imágenes locales (vacía por defecto)
└── README.md           # Este archivo
```

### Descripción de Archivos

| Archivo | Tamaño | Descripción |
|---------|--------|-------------|
| `index.html` | ~1.2 KB | Estructura HTML y contenedores principales |
| `css/styles.css` | ~9 KB | Estilos, animaciones, variables CSS y diseño responsivo |
| `js/app.js` | ~26 KB | Lógica de la aplicación, manejo de tiempo y almacenamiento |

---

## ⚙️ Funcionalidades Detalladas

### Sistema de Zonas Horarias

La aplicación utiliza la **Intl.DateTimeFormat API** de JavaScript para obtener la hora precisa en cada zona horaria:

```javascript
const options = {
  timeZone: 'America/Argentina/Buenos_Aires',
  hour12: true,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  weekday: 'long',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
};
```

### Países Disponibles

La aplicación incluye más de **200 países** organizados por región:

| Región | Cantidad |
|--------|----------|
| 🌎 América del Sur | 12 |
| 🌎 América Central | 8 |
| 🌎 Caribe | 6 |
| 🌎 América del Norte | 4 |
| 🌍 Europa | 45+ |
| 🌍 África | 54+ |
| 🌏 Asia | 48+ |
| 🌏 Oceanía | 14+ |

### Variantes de Color

Cada reloj agregado recibe automáticamente un color neón diferente:

| Variante | Color | Uso |
|----------|-------|-----|
| `variant-1` | 🟢 Verde Neón | Países 1, 5, 9... |
| `variant-2` | 🔵 Azul Neón | Países 2, 6, 10... |
| `variant-3` | 🟣 Rosa Neón | Países 3, 7, 11... |
| `variant-4` | 🟠 Naranja Neón | Países 4, 8, 12... |

---

## 🏳️ API de Banderas

Las banderas se cargan desde **FlagCDN** (https://flagcdn.com), un servicio gratuito que proporciona banderas de países en formato SVG/PNG.

### Formato de URL

```
https://flagcdn.com/w40/{codigo-iso}.png
```

### Ejemplos

| País | Código | URL |
|------|--------|-----|
| Argentina | `ar` | https://flagcdn.com/w40/ar.png |
| España | `es` | https://flagcdn.com/w40/es.png |
| Estados Unidos | `us` | https://flagcdn.com/w40/us.png |
| Japón | `jp` | https://flagcdn.com/w40/jp.png |

### Usar Banderas Locales (Opcional)

Si prefieres no depender de un servicio externo, puedes descargar las banderas:

```bash
# En la carpeta js/app.js, cambia:
flag: 'https://flagcdn.com/w40/ar.png'

# Por:
flag: 'images/flags/ar.png'
```

---

## 🗺️ Roadmap

### ✅ Completado
- [x] Diseño retro con efectos CRT
- [x] 194 países disponibles
- [x] Persistencia con LocalStorage
- [x] Diseño responsivo
- [x] Actualización en tiempo real

### 📋 Planeado
- [ ] Exportar/importar configuración de relojes
- [ ] Temas de color personalizables
- [ ] Alarmas para zonas horarias
- [ ] Vista de mapa mundial
- [ ] PWA (Progressive Web App)

---

## 👨‍💻 Autor

**Wardiuz**  
[GitHub](https://github.com/wardiuz)

---

<div align="center">

Hecho con 💚 y mucha ☕

</div>
