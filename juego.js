const bank = [
    // ================= WORD (1 a 20) =================
    { id: 1, app: "WORD", color: "#2b579a", q: "¿Cuál es el ícono clásico del programa Microsoft Word?", opts: [{text:"Letra W azul"}, {text:"Letra X verde"}, {text:"Letra P naranja"}, {text:"Letra O roja"}], a: 0 },
    { id: 2, app: "WORD", color: "#2b579a", q: "¿Qué combinación de teclas pone el texto seleccionado en NEGRITA?", opts: [{text:"Ctrl + N"}, {text:"Ctrl + B"}, {text:"Ctrl + G"}, {text:"Ctrl + P"}], a: 0 },
    { id: 3, app: "WORD", color: "#2b579a", q: "¿Qué alineación deja el texto parejo tanto en el margen izquierdo como en el derecho?", opts: [{text:"Centrado"}, {text:"A la derecha"}, {text:"Justificado"}, {text:"Sangría"}], a: 2 },
    { id: 4, app: "WORD", color: "#2b579a", q: "¿Dónde se coloca el texto o logo que se repite arriba de todas las páginas?", opts: [{text:"Pie de página"}, {text:"Encabezado"}, {text:"Portada"}, {text:"Nota al pie"}], a: 1 },
    { id: 5, app: "WORD", color: "#2b579a", q: "¿Qué atajo de teclado deshace la última acción realizada?", opts: [{text:"Ctrl + Z"}, {text:"Ctrl + X"}, {text:"Ctrl + C"}, {text:"Ctrl + Y"}], a: 0 },
    { id: 6, app: "WORD", color: "#2b579a", q: "¿Cuál es la extensión clásica con la que se guardan los archivos de Word modernos?", opts: [{text:".xlsx"}, {text:".pptx"}, {text:".docx"}, {text:".mp4"}], a: 2 },
    { id: 7, app: "WORD", color: "#2b579a", q: "¿Qué combinación de teclas sirve para COPIAR un texto seleccionado?", opts: [{text:"Ctrl + V"}, {text:"Ctrl + C"}, {text:"Ctrl + X"}, {text:"Ctrl + A"}], a: 1 },
    { id: 8, app: "WORD", color: "#2b579a", q: "¿Qué combinación de teclas sirve para PEGAR un texto copiado?", opts: [{text:"Ctrl + P"}, {text:"Ctrl + C"}, {text:"Ctrl + V"}, {text:"Ctrl + Z"}], a: 2 },
    { id: 9, app: "WORD", color: "#2b579a", q: "¿Qué herramienta subraya con rojo las palabras mal escritas?", opts: [{text:"Traductor"}, {text:"Corrector ortográfico"}, {text:"Control de cambios"}, {text:"Sinónimos"}], a: 1 },
    { id: 10, app: "WORD", color: "#2b579a", q: "¿Qué orientación de página conviene usar si la hoja es más ancha que alta?", opts: [{text:"Vertical"}, {text:"Horizontal"}, {text:"Cuadrada"}, {text:"Doble cara"}], a: 1 },
    { id: 11, app: "WORD", color: "#2b579a", q: "¿Para qué sirve la herramienta 'Interlineado'?", opts: [{text:"Cambiar el color de letra"}, {text:"Ajustar el espacio vertical entre renglones"}, {text:"Subrayar títulos"}, {text:"Dividir en columnas"}], a: 1 },
    { id: 12, app: "WORD", color: "#2b579a", q: "¿Qué tecla borra el carácter que está a la IZQUIERDA del cursor?", opts: [{text:"Suprimir (Del)"}, {text:"Retroceso (Backspace)"}, {text:"Tabulador"}, {text:"Escape"}], a: 1 },
    { id: 13, app: "WORD", color: "#2b579a", q: "¿Qué herramienta permite crear una lista con puntos o símbolos al inicio de cada ítem?", opts: [{text:"Numeración"}, {text:"Viñetas"}, {text:"Sangría"}, {text:"Bordes"}], a: 1 },
    { id: 14, app: "WORD", color: "#2b579a", q: "¿Qué combinación de teclas selecciona TODO el contenido del documento?", opts: [{text:"Ctrl + E"}, {text:"Ctrl + T"}, {text:"Ctrl + S"}, {text:"Ctrl + G"}], a: 0 },
    { id: 15, app: "WORD", color: "#2b579a", q: "¿En qué pestaña de Word se encuentran las opciones para agregar una tabla o una imagen?", opts: [{text:"Inicio"}, {text:"Insertar"}, {text:"Revisar"}, {text:"Vista"}], a: 1 },
    { id: 16, app: "WORD", color: "#2b579a", q: "¿Qué función cumple el atajo Ctrl + X?", opts: [{text:"Cerrar el programa"}, {text:"Cortar el texto seleccionado"}, {text:"Borrar todo"}, {text:"Poner en cursiva"}], a: 1 },
    { id: 17, app: "WORD", color: "#2b579a", q: "¿Cómo se llama el espacio en blanco que rodea los bordes de la hoja?", opts: [{text:"Sangría"}, {text:"Márgenes"}, {text:"Encabezado"}, {text:"Párrafo"}], a: 1 },
    { id: 18, app: "WORD", color: "#2b579a", q: "¿Qué herramienta sirve para poner el texto inclinado hacia la derecha?", opts: [{text:"Negrita"}, {text:"Subrayado"}, {text:"Cursiva"}, {text:"Tachado"}], a: 2 },
    { id: 19, app: "WORD", color: "#2b579a", q: "¿Qué atajo abre la ventana para GUARDAR el documento?", opts: [{text:"Ctrl + G"}, {text:"Ctrl + I"}, {text:"Ctrl + D"}, {text:"Ctrl + M"}], a: 0 },
    { id: 20, app: "WORD", color: "#2b579a", q: "¿Qué elemento permite numerar automáticamente todas las hojas abajo?", opts: [{text:"Marca de agua"}, {text:"Número de página"}, {text:"Cuadro de texto"}, {text:"WordArt"}], a: 1 },
    // ================= EXCEL (21 a 40) =================
    { id: 21, app: "EXCEL", color: "#217346", q: "¿Cómo se llama el programa de hojas de cálculo de Microsoft Office?", opts: [{text:"Word"}, {text:"Excel"}, {text:"PowerPoint"}, {text:"Access"}], a: 1 },
    { id: 22, app: "EXCEL", color: "#217346", q: "¿Con qué símbolo debe empezar SIEMPRE una fórmula en Excel?", opts: [{text:"#"}, {text:"$"}, {text:"="}, {text:"@"}], a: 2 },
    { id: 23, app: "EXCEL", color: "#217346", q: "¿Cómo se llama la intersección entre una fila y una columna?", opts: [{text:"Tabla"}, {text:"Celda"}, {text:"Rango"}, {text:"Cuadro"}], a: 1 },
    { id: 24, app: "EXCEL", color: "#217346", q: "¿Qué función calcula la media aritmética de un grupo de números?", opts: [{text:"=SUMA()"}, {text:"=MAX()"}, {text:"=PROMEDIO()"}, {text:"=CONTAR()"}], a: 2 },
    { id: 25, app: "EXCEL", color: "#217346", q: "¿Cómo se identifican las COLUMNAS en Excel?", opts: [{text:"Con números (1, 2, 3)"}, {text:"Con letras (A, B, C)"}, {text:"Con símbolos"}, {text:"Con colores"}], a: 1 },
    { id: 26, app: "EXCEL", color: "#217346", q: "¿Cómo se identifican las FILAS en una hoja de cálculo?", opts: [{text:"Con letras (A, B, C)"}, {text:"Con números (1, 2, 3)"}, {text:"Con fechas"}, {text:"Con códigos"}], a: 1 },
    { id: 27, app: "EXCEL", color: "#217346", q: "¿Qué función devuelve el valor MÁS ALTO de una lista de números?", opts: [{text:"=MIN()"}, {text:"=SUMA()"}, {text:"=MAX()"}, {text:"=SI()"}], a: 2 },
    { id: 28, app: "EXCEL", color: "#217346", q: "¿Qué función devuelve el valor MÁS BAJO de un grupo de celdas?", opts: [{text:"=MIN()"}, {text:"=MAX()"}, {text:"=MENOR()"}, {text:"=BAJO()"}], a: 0 },
    { id: 29, app: "EXCEL", color: "#217346", q: "¿Cómo se escribe correctamente la referencia a la celda de la columna B y fila 5?", opts: [{text:"5B"}, {text:"B5"}, {text:"B-5"}, {text:"5.B"}], a: 1 },
    { id: 30, app: "EXCEL", color: "#217346", q: "¿Qué símbolo se usa en Excel para realizar una MULTIPLICACIÓN?", opts: [{text:"x"}, {text:"*"}, {text:"#"}, {text:"&"}], a: 1 },
    { id: 31, app: "EXCEL", color: "#217346", q: "¿Qué símbolo se usa en Excel para realizar una DIVISIÓN?", opts: [{text:"\\"}, {text:"/"}, {text:"%"}, {text:":"}], a: 1 },
    { id: 32, app: "EXCEL", color: "#217346", q: "¿Cómo se llama a un conjunto de varias celdas seleccionadas (ej: A1:A10)?", opts: [{text:"Libro"}, {text:"Rango"}, {text:"Fórmula"}, {text:"Filtro"}], a: 1 },
    { id: 33, app: "EXCEL", color: "#217346", q: "¿Qué herramienta sirve para representar datos numéricos de forma visual con barras o tortas?", opts: [{text:"Filtros"}, {text:"Gráficos"}, {text:"Macros"}, {text:"Comentarios"}], a: 1 },
    { id: 34, app: "EXCEL", color: "#217346", q: "¿Cuál es la extensión clásica de los archivos de Excel?", opts: [{text:".docx"}, {text:".xlsx"}, {text:".pptx"}, {text:".txt"}], a: 1 },
    { id: 35, app: "EXCEL", color: "#217346", q: "¿Qué hace el botón 'Autosuma' (Σ)?", opts: [{text:"Ordena de la A a la Z"}, {text:"Suma automáticamente un grupo de celdas"}, {text:"Borra los números"}, {text:"Cambia la moneda"}], a: 1 },
    { id: 36, app: "EXCEL", color: "#217346", q: "¿Qué herramienta une dos o más celdas en una sola celda grande?", opts: [{text:"Ajustar texto"}, {text:"Combinar y centrar"}, {text:"Inmovilizar paneles"}, {text:"Formato condicional"}], a: 1 },
    { id: 37, app: "EXCEL", color: "#217346", q: "¿Para qué sirve el 'Formato de Moneda' ($)?", opts: [{text:"Para sumar impuestos"}, {text:"Para mostrar los números como dinero"}, {text:"Para bloquear la celda"}, {text:"Para contar billetes"}], a: 1 },
    { id: 38, app: "EXCEL", color: "#217346", q: "¿Cómo se llama un archivo completo de Excel que puede contener varias hojas adentro?", opts: [{text:"Documento"}, {text:"Libro"}, {text:"Cuaderno"}, {text:"Carpeta"}], a: 1 },
    { id: 39, app: "EXCEL", color: "#217346", q: "¿Qué función cuenta cuántas celdas contienen números en un rango?", opts: [{text:"=SUMA()"}, {text:"=CONTAR()"}, {text:"=LEER()"}, {text:"=PROMEDIO()"}], a: 1 },
    { id: 40, app: "EXCEL", color: "#217346", q: "¿Qué aparece en una celda si un número es muy largo y no entra en el ancho de la columna?", opts: [{text:"ERROR"}, {text:"######"}, {text:"??????"}, {text:"000000"}], a: 1 },
    // ================= POWERPOINT (41 a 60) =================
    { id: 41, app: "POWERPOINT", color: "#d24726", q: "¿Cómo se llama el programa de Office diseñado para hacer presentaciones visuales?", opts: [{text:"Word"}, {text:"Excel"}, {text:"PowerPoint"}, {text:"Outlook"}], a: 2 },
    { id: 42, app: "POWERPOINT", color: "#d24726", q: "¿Cómo se llama cada una de las páginas individuales de una presentación?", opts: [{text:"Hoja"}, {text:"Documento"}, {text:"Diapositiva"}, {text:"Lienzo"}], a: 2 },
    { id: 43, app: "POWERPOINT", color: "#d24726", q: "¿Qué tecla inicia la presentación en pantalla completa desde la primera diapositiva?", opts: [{text:"F1"}, {text:"F5"}, {text:"Esc"}, {text:"Enter"}], a: 1 },
    { id: 44, app: "POWERPOINT", color: "#d24726", q: "¿Cómo se llama el efecto visual al pasar de una diapositiva a otra?", opts: [{text:"Animación"}, {text:"Transición"}, {text:"Diseño"}, {text:"Hipervínculo"}], a: 1 },
    { id: 45, app: "POWERPOINT", color: "#d24726", q: "¿Qué herramienta aplica movimiento a un texto, foto o forma puntual?", opts: [{text:"Transición"}, {text:"Patrón"}, {text:"Animación"}, {text:"Tema"}], a: 2 },
    { id: 46, app: "POWERPOINT", color: "#d24726", q: "¿Qué tecla se presiona para SALIR de la presentación en pantalla completa?", opts: [{text:"F5"}, {text:"Esc"}, {text:"Tab"}, {text:"Inicio"}], a: 1 },
    { id: 47, app: "POWERPOINT", color: "#d24726", q: "¿Cuál es la extensión clásica con la que se guardan las presentaciones de PowerPoint?", opts: [{text:".docx"}, {text:".xlsx"}, {text:".pptx"}, {text:".jpg"}], a: 2 },
    { id: 48, app: "POWERPOINT", color: "#d24726", q: "¿Qué atajo de teclado inserta rápidamente una NUEVA diapositiva?", opts: [{text:"Ctrl + M"}, {text:"Ctrl + N"}, {text:"Ctrl + D"}, {text:"Ctrl + P"}], a: 0 },
    { id: 49, app: "POWERPOINT", color: "#d24726", q: "¿Qué herramienta sirve para crear organigramas, ciclos o esquemas visuales ya diseñados?", opts: [{text:"WordArt"}, {text:"SmartArt"}, {text:"Notas del orador"}, {text:"Regla"}], a: 1 },
    { id: 50, app: "POWERPOINT", color: "#d24726", q: "¿Para qué sirven las 'Notas del orador' en la parte inferior de la pantalla?", opts: [{text:"Se ven gigantes en el proyector"}, {text:"Son apuntes guía solo para quien expone"}, {text:"Son títulos automáticos"}, {text:"Sirven para poner música"}], a: 1 },
    { id: 51, app: "POWERPOINT", color: "#d24726", q: "¿Qué pestaña permite elegir combinaciones de colores y fondos prearmados para toda la presentación?", opts: [{text:"Transiciones"}, {text:"Diseño"}, {text:"Revisar"}, {text:"Animaciones"}], a: 1 },
    { id: 52, app: "POWERPOINT", color: "#d24726", q: "¿Qué objeto se usa para escribir texto en cualquier parte libre de una diapositiva?", opts: [{text:"Cuadro de texto"}, {text:"Tabla dinámica"}, {text:"Celda"}, {text:"Marcador"}], a: 0 },
    { id: 53, app: "POWERPOINT", color: "#d24726", q: "¿Qué vista muestra todas las diapositivas en miniatura juntas para ordenarlas fácil?", opts: [{text:"Vista Lectura"}, {text:"Clasificador de diapositivas"}, {text:"Página de notas"}, {text:"Esquema"}], a: 1 },
    { id: 54, app: "POWERPOINT", color: "#d24726", q: "¿Qué permite hacer un 'Hipervínculo' en una diapositiva?", opts: [{text:"Cambiar la letra"}, {text:"Saltar a otra diapositiva o página web al hacer clic"}, {text:"Borrar el fondo"}, {text:"Grabar la voz"}], a: 1 },
    { id: 55, app: "POWERPOINT", color: "#d24726", q: "¿Qué se recomienda para que una diapositiva sea fácil de leer para el público?", opts: [{text:"Poner mucho texto pequeño"}, {text:"Usar frases cortas y letra grande"}, {text:"Usar 10 colores distintos"}, {text:"No poner imágenes"}], a: 1 },
    { id: 56, app: "POWERPOINT", color: "#d24726", q: "¿Cómo se avanza a la siguiente diapositiva durante una exposición?", opts: [{text:"Con la flecha derecha o clic"}, {text:"Con la tecla Esc"}, {text:"Con Ctrl + Z"}, {text:"Con la tecla F1"}], a: 0 },
    { id: 57, app: "POWERPOINT", color: "#d24726", q: "¿Qué formato permite guardar una presentación como un documento fijo que no se desacomoda?", opts: [{text:".pdf"}, {text:".xlsx"}, {text:".mp3"}, {text:".zip"}], a: 0 },
    { id: 58, app: "POWERPOINT", color: "#d24726", q: "¿Qué herramienta sirve para quitarle el fondo a una fotografía dentro de PowerPoint?", opts: [{text:"Quitar fondo"}, {text:"Recortar"}, {text:"Girar"}, {text:"Transición"}], a: 0 },
    { id: 59, app: "POWERPOINT", color: "#d24726", q: "¿Qué opción permite que una presentación avance sola sin hacer clic?", opts: [{text:"Ensayar intervalos"}, {text:"Ortografía"}, {text:"Zoom"}, {text:"Regla"}], a: 0 },
    { id: 60, app: "POWERPOINT", color: "#d24726", q: "¿Qué tipo de archivo multimedia se puede insertar dentro de una diapositiva?", opts: [{text:"Solo texto"}, {text:"Videos y audios"}, {text:"Solo tablas"}, {text:"Solo gráficos"}], a: 1 }
];

let questions = [], current = 0, score = 0, timer, timeLeft = 15, locked = false;

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function startGame() {
    questions = shuffleArray(bank).slice(0, 10);
    current = 0; score = 0;
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    locked = false;
    timeLeft = 15;
    document.getElementById('time').innerText = timeLeft;
    document.getElementById('q-num').innerText = `${current + 1}/${questions.length}`;
    document.getElementById('score').innerText = score;

    const item = questions[current];
    const badge = document.getElementById('app-badge');
    badge.innerText = item.app;
    badge.style.background = item.color;
    document.getElementById('question-text').innerText = item.q;

    const box = document.getElementById('options-box');
    box.innerHTML = '';
    item.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerHTML = `<span>${opt.text}</span>`;
        btn.onclick = () => checkAnswer(i, btn);
        box.appendChild(btn);
    });

    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('time').innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            revealCorrect();
        }
    }, 1000);
}

function showCorrectImage(correctBtn, questionId) {
    const img = document.createElement('img');
    img.src = `img/p${questionId}.jfif`;
    img.className = 'reveal-img';
    img.onerror = function() { this.style.display = 'none'; };
    correctBtn.appendChild(img);
}

function checkAnswer(idx, btn) {
    if (locked) return;
    locked = true;
    clearInterval(timer);
    const item = questions[current];
    const buttons = document.querySelectorAll('.opt-btn');
    const correctBtn = buttons[item.a];
    
    if (idx === item.a) {
        btn.classList.add('correct');
        score += 100 + (timeLeft * 5);
        document.getElementById('score').innerText = score;
    } else {
        btn.classList.add('wrong');
        correctBtn.classList.add('correct');
    }
    showCorrectImage(correctBtn, item.id);
    setTimeout(nextQuestion, 2200);
}

function revealCorrect() {
    locked = true;
    const item = questions[current];
    const correctBtn = document.querySelectorAll('.opt-btn')[item.a];
    correctBtn.classList.add('correct');
    showCorrectImage(correctBtn, item.id);
    setTimeout(nextQuestion, 2200);
}

function nextQuestion() {
    current++;
    if (current < questions.length) loadQuestion();
    else endGame();
}

function endGame() {
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = score + " pts";
    
    let rank = "🌱 Principiante Digital";
    if (score >= 1300) rank = "👑 Maestro de Office";
    else if (score >= 850) rank = "🚀 Usuario Avanzado";
    else if (score >= 450) rank = "💻 Buen Manejo";
    document.getElementById('rank-text').innerText = rank;
}
