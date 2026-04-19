# 📚 BookInfo - Información de Libros

Una aplicación web interactiva que permite subir fotos de libros y obtener información detallada sobre ellos de manera estática.

## ✨ Características

- **📷 Subida de fotos**: Arrastra y suelta o selecciona fotos de libros
- **🔍 Análisis inteligente**: Reconoce libros por el nombre del archivo
- **📖 Información completa**: Muestra título, autor, sinopsis, temas y más
- **⭐ Valoraciones**: Sistema de estrellas para calificar libros
- **📚 Libros relacionados**: Sugerencias de libros similares
- **💾 Mis Libros**: Guarda tus libros favoritos localmente
- **📱 Responsive**: Funciona en desktop, tablet y móvil

## 🚀 Cómo usar

### Requisitos previos
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (solo para cargar la página)

### Instalación
1. **Clona o descarga** este repositorio
2. **Abre** `index.html` en tu navegador web

### Uso básico
1. **Sube una foto** de un libro (arrastra o haz clic en la zona punteada)
2. **Revisa el preview** de tu imagen
3. **Haz clic en "Analizar Foto"**
4. **¡Disfruta la información!** del libro aparecerá automáticamente

## 📁 Estructura del proyecto

```
Tarea2/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos y diseño
├── js/
│   └── app.js          # Lógica de la aplicación
├── data/
│   └── books.json      # Base de datos estática de libros
├── img/                # Imágenes de portadas de libros
└── .gitignore         # Archivos ignorados por Git
```

## 📚 Libros disponibles

La aplicación reconoce estos libros por el nombre del archivo:

| Archivo | Libro | Autor |
|---------|-------|-------|
| `rayuela.jpg` | Rayuela | Julio Cortázar |
| `el-tunel.jpg` | El Túnel | Ernesto Sábato |
| `la-nausea.jpg` | La Náusea | Jean-Paul Sartre |
| `cien-anos.jpg` | Cien años de soledad | Gabriel García Márquez |
| `el-extranjero.jpg` | El Extranjero | Albert Camus |
| `ficciones.jpg` | Ficciones | Jorge Luis Borges |
| `crimen-castigo.jpg` | Crimen y castigo | Fiódor Dostoievski |
| `la-metamorfosis.jpg` | La Metamorfosis | Franz Kafka |

## 🎯 Funcionalidades

### 📷 Subida de fotos
- **Drag & Drop**: Arrastra archivos directamente
- **Click to select**: Haz clic para abrir el explorador de archivos
- **Preview**: Visualiza tu foto antes de analizar
- **Validación**: Solo acepta archivos de imagen

### 📖 Información del libro
Cada libro muestra:
- **Datos básicos**: Título, autor, año, género
- **Valoración**: Sistema de estrellas (★☆☆☆☆)
- **Sinopsis**: Descripción completa del libro
- **Temas clave**: Lista de temas principales
- **Detalles**: Estructura, traducciones, impacto
- **Cita destacada**: Frase memorable del libro
- **Libros relacionados**: 3 sugerencias similares

### 💾 Mis Libros
- **Guardar**: Almacena libros en tu navegador (localStorage)
- **Ver colección**: Accede desde el menú "Mis Libros"
- **Persistencia**: Tus libros guardados permanecen entre sesiones

### 🧭 Navegación
- **Inicio**: Subida y análisis de fotos
- **Explorar**: Galería de todos los libros disponibles
- **Mis Libros**: Tu colección personal

## 🛠️ Tecnologías utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsive con Flexbox/Grid
- **JavaScript (ES6+)**: Lógica interactiva
- **JSON**: Base de datos estática
- **LocalStorage**: Almacenamiento local

## 📱 Diseño responsive

La aplicación se adapta automáticamente a:
- **Desktop**: Layout completo con múltiples columnas
- **Tablet**: Ajustes en el espaciado y tamaño de elementos
- **Móvil**: Diseño de una sola columna, botones más grandes

## 🔧 Personalización

### Agregar nuevos libros
1. Edita `data/books.json`
2. Agrega un nuevo objeto con la estructura existente
3. Incluye una imagen en la carpeta `img/`
4. El nombre del archivo debe coincidir con el campo `imagen`

### Modificar estilos
- Edita `css/styles.css`
- Variables CSS disponibles para colores y espaciado
- Diseño modular y fácil de mantener

## 📋 Notas importantes

- **Sin base de datos**: Toda la información es estática
- **Reconocimiento simple**: Basado en nombres de archivo, no en IA
- **Almacenamiento local**: Los libros guardados se pierden al limpiar el navegador
- **Imágenes requeridas**: Necesitas las portadas en la carpeta `img/`

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de la Tarea 2 del curso IA 103.

---

**Desarrollado con ❤️ para el curso IA 103**