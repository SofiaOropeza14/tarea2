// ==========================================
// VARIABLES GLOBALES
// ==========================================

let allBooks = [];
let currentBook = null;
let savedBooks = [];
let currentImageURL = null; // Guardar la URL de la imagen subida

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    initializeEventListeners();
    loadSavedBooks();
    renderAllBooks();
});

// ==========================================
// CARGAR DATOS DE LIBROS
// ==========================================

function loadBooks() {
    fetch('data/books.json')
        .then(response => response.json())
        .then(data => {
            allBooks = data;
            console.log('Libros cargados:', allBooks);
        })
        .catch(error => console.error('Error cargando libros:', error));
}

// ==========================================
// INICIALIZAR EVENT LISTENERS
// ==========================================

function initializeEventListeners() {
    // Drag and Drop
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');

    dropZone.addEventListener('click', () => fileInput.click());
    
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelection(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelection(e.target.files[0]);
        }
    });

    // Botones de acción
    document.getElementById('analyzeBtn').addEventListener('click', analyzeImage);
    document.getElementById('resetBtn').addEventListener('click', resetForm);
    document.getElementById('saveBtn').addEventListener('click', saveBook);
    document.getElementById('closePreview').addEventListener('click', closePreview);

    // Navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            navigateTo(target);
        });
    });
}

// ==========================================
// MANEJO DE ARCHIVOS
// ==========================================

function handleFileSelection(file) {
    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona una imagen');
        return;
    }

    // Mostrar preview
    const reader = new FileReader();
    reader.onload = function(e) {
        currentImageURL = e.target.result; // Guardar URL de la imagen
        document.getElementById('previewImg').src = e.target.result;
        document.getElementById('imagePreview').classList.remove('hidden');
    };
    reader.readAsDataURL(file);

    // Guardar nombre de archivo para análisis
    currentBook = null;
}

function closePreview() {
    document.getElementById('imagePreview').classList.add('hidden');
    document.getElementById('fileInput').value = '';
    currentImageURL = null;
}

// ==========================================
// ANÁLISIS DE IMAGEN (RECONOCIMIENTO SIMPLE)
// ==========================================

function analyzeImage() {
    const fileInput = document.getElementById('fileInput');
    
    if (!fileInput.files || fileInput.files.length === 0) {
        alert('Por favor selecciona una imagen primero');
        return;
    }

    const fileName = fileInput.files[0].name.toLowerCase();
    
    // Buscar coincidencia en libros
    const matchedBook = findBookByFileName(fileName);

    if (matchedBook) {
        currentBook = matchedBook;
        // Cerrar preview
        document.getElementById('imagePreview').classList.add('hidden');
        // Mostrar resultados
        document.getElementById('upload-section').classList.add('hidden');
        document.getElementById('results-section').classList.remove('hidden');
        // Mostrar información del libro
        displayBookInfo(matchedBook);
        // Scroll a los resultados
        window.scrollTo(0, 200);
    } else {
        alert(`📚 No encontramos información para "${fileName}"\n\nIntenta con uno de estos nombres:\n\n✓ rayuela.jpg\n✓ el-tunel.jpg\n✓ la-nausea.jpg\n✓ cien-anos.jpg\n✓ el-extranjero.jpg\n✓ ficciones.jpg\n✓ crimen-castigo.jpg\n✓ la-metamorfosis.jpg`);
    }
}

// ==========================================
// BÚSQUEDA DE LIBRO POR NOMBRE DE ARCHIVO
// ==========================================

function findBookByFileName(fileName) {
    // Mapeo de nombres de archivo a títulos de libros
    const fileMapping = {
        'rayuela': 'Rayuela',
        'tunel': 'El Túnel',
        'nausea': 'La Náusea',
        'cien': 'Cien años de soledad',
        'extranjero': 'El Extranjero',
        'ficcion': 'Ficciones',
        'crimen': 'Crimen y Castigo',
        'metamorfosis': 'La Metamorfosis'
    };

    // Buscar palabra clave en el nombre del archivo
    for (const [key, title] of Object.entries(fileMapping)) {
        if (fileName.includes(key)) {
            return allBooks.find(book => book.titulo === title);
        }
    }

    return null;
}

// ==========================================
// MOSTRAR INFORMACIÓN DEL LIBRO
// ==========================================

function displayBookInfo(book) {
    // Datos básicos
    document.getElementById('bookTitulo').textContent = book.titulo;
    document.getElementById('bookAutor').textContent = book.autor;
    document.getElementById('bookAnio').textContent = book.anioEdicion;
    document.getElementById('bookGenero').textContent = book.genero;
    document.getElementById('bookValoracion').innerHTML = generateStars(book.valoracion);

    // Sinopsis y temas
    document.getElementById('bookSinopsis').textContent = book.sinopsis;
    
    const temasList = document.getElementById('bookTemas');
    temasList.innerHTML = '';
    book.temasClaves.forEach(tema => {
        const li = document.createElement('li');
        li.textContent = tema;
        temasList.appendChild(li);
    });

    // Detalles adicionales
    document.getElementById('bookEstructura').textContent = book.estructura;
    document.getElementById('bookTraducciones').textContent = `${book.traducciones}+ idiomas`;
    document.getElementById('bookImpacto').textContent = book.impacto;

    // Cita destacada
    document.getElementById('bookCita').textContent = book.citaDestacada;

    // Imagen del libro - usar la imagen subida por el usuario
    if (currentImageURL) {
        document.getElementById('bookImage').src = currentImageURL;
    } else {
        document.getElementById('bookImage').src = `img/${book.imagen}`;
    }

    // Libros relacionados
    displayRelatedBooks(book.librosRelacionados);
}

// ==========================================
// GENERAR ESTRELLAS DE VALORACIÓN
// ==========================================

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    stars += '☆'.repeat(emptyStars);

    return `${stars} (${rating}/5)`;
}

// ==========================================
// MOSTRAR LIBROS RELACIONADOS
// ==========================================

function displayRelatedBooks(relatedIds) {
    const container = document.getElementById('relatedBooks');
    container.innerHTML = '';

    relatedIds.forEach(id => {
        const relatedBook = allBooks.find(book => book.id === id);
        if (relatedBook) {
            const card = document.createElement('div');
            card.className = 'related-book-card';
            card.innerHTML = `
                <img src="img/${relatedBook.imagen}" alt="${relatedBook.titulo}">
                <div class="related-book-card-info">
                    <div class="related-book-card-title">${relatedBook.titulo}</div>
                    <div class="related-book-card-author">${relatedBook.autor}</div>
                </div>
            `;
            card.addEventListener('click', () => loadRelatedBook(relatedBook));
            container.appendChild(card);
        }
    });
}

// ==========================================
// CARGAR UN LIBRO RELACIONADO
// ==========================================

function loadRelatedBook(book) {
    currentBook = book;
    displayBookInfo(book);
    window.scrollTo(0, 0);
}

// ==========================================
// GUARDAR LIBRO EN MIS LIBROS
// ==========================================

function saveBook() {
    if (!currentBook) return;

    // Verificar si ya está guardado
    if (savedBooks.find(book => book.id === currentBook.id)) {
        alert('Este libro ya está en Mis Libros');
        return;
    }

    savedBooks.push(currentBook);
    localStorage.setItem('savedBooks', JSON.stringify(savedBooks));
    alert('Libro guardado en Mis Libros ✓');
}

// ==========================================
// CARGAR LIBROS GUARDADOS (LOCALSTORAGE)
// ==========================================

function loadSavedBooks() {
    const saved = localStorage.getItem('savedBooks');
    if (saved) {
        savedBooks = JSON.parse(saved);
    }
}

// ==========================================
// RENDERIZAR TODOS LOS LIBROS (SECCIÓN EXPLORAR)
// ==========================================

function renderAllBooks() {
    const container = document.getElementById('allBooksGrid');
    container.innerHTML = '';

    allBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-item';
        card.innerHTML = `
            <img src="img/${book.imagen}" alt="${book.titulo}" class="book-item-image">
            <div class="book-item-info">
                <div class="book-item-title">${book.titulo}</div>
                <div class="book-item-author">${book.autor}</div>
                <div class="book-item-year">${book.anioEdicion}</div>
            </div>
        `;
        card.addEventListener('click', () => selectBookFromExplore(book));
        container.appendChild(card);
    });
}

// ==========================================
// SELECCIONAR LIBRO DESDE EXPLORAR
// ==========================================

function selectBookFromExplore(book) {
    currentBook = book;
    document.getElementById('upload-section').classList.add('hidden');
    document.getElementById('results-section').classList.remove('hidden');
    document.getElementById('explorar').classList.add('hidden');
    document.getElementById('mis-libros').classList.add('hidden');
    displayBookInfo(book);
    window.scrollTo(0, 0);
}

// ==========================================
// RENDERIZAR MIS LIBROS GUARDADOS
// ==========================================

function renderSavedBooks() {
    const container = document.getElementById('savedBooksGrid');
    const emptyMessage = document.getElementById('noSavedBooks');

    if (savedBooks.length === 0) {
        container.innerHTML = '';
        emptyMessage.classList.remove('hidden');
        return;
    }

    emptyMessage.classList.add('hidden');
    container.innerHTML = '';

    savedBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-item';
        card.innerHTML = `
            <img src="img/${book.imagen}" alt="${book.titulo}" class="book-item-image">
            <div class="book-item-info">
                <div class="book-item-title">${book.titulo}</div>
                <div class="book-item-author">${book.autor}</div>
                <div class="book-item-year">${book.anioEdicion}</div>
            </div>
        `;
        card.addEventListener('click', () => selectBookFromExplore(book));
        container.appendChild(card);
    });
}

// ==========================================
// RESETEAR FORMULARIO
// ==========================================

function resetForm() {
    // Limpiar input
    document.getElementById('fileInput').value = '';
    
    // Mostrar upload section
    document.getElementById('upload-section').classList.remove('hidden');
    document.getElementById('results-section').classList.add('hidden');
    
    // Reset variables
    currentBook = null;
    currentImageURL = null;
    
    // Scroll al principio
    window.scrollTo(0, 0);
}

// ==========================================
// NAVEGACIÓN ENTRE SECCIONES
// ==========================================

function navigateTo(target) {
    // Ocultar todas las secciones
    document.getElementById('upload-section').classList.add('hidden');
    document.getElementById('results-section').classList.add('hidden');
    document.getElementById('explorar').classList.add('hidden');
    document.getElementById('mis-libros').classList.add('hidden');

    // Actualizar navegación activa
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Mostrar sección seleccionada
    if (target === '#') {
        document.getElementById('upload-section').classList.remove('hidden');
        document.querySelector('a[href="#"]').classList.add('active');
    } else if (target === '#explorar') {
        document.getElementById('explorar').classList.remove('hidden');
        document.querySelector('a[href="#explorar"]').classList.add('active');
    } else if (target === '#mis-libros') {
        document.getElementById('mis-libros').classList.remove('hidden');
        document.querySelector('a[href="#mis-libros"]').classList.add('active');
        renderSavedBooks();
    }

    window.scrollTo(0, 0);
}

// ==========================================
// INICIALIZAR NAVEGACIÓN
// ==========================================

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        
        // Actualizar clase activa
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        navigateTo(target);
    });
});

// Establecer "Inicio" como activo por defecto
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('a[href="#"]').classList.add('active');
});
