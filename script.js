
// ==========================================
// TRUE-LOOK - CUESTIONARIO Y RESULTADOS
// ==========================================

const preguntas = [
    {
        imagen: "bad-funny-photoshop-fails-01-633b6d5dbb71f__700.jpg",
        respuesta: "Editado con Photoshop",
        categoria: "Photoshop"
    },
    {
        imagen: "images (7).jpeg",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "Z25IJ4D5B5C35FXQAB36CR5ZD4.png",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "images (6).jpeg",
        respuesta: "Real",
        categoria: "Real"
    },
    {
        imagen: "Machu_Picchu,_Peru_(2018).jpg",
        respuesta: "Real",
        categoria: "Real"
    },
    {
        imagen: "images (5).jpeg",
        respuesta: "Editado con Photoshop",
        categoria: "Photoshop"
    },
    {
        imagen: "images (4).jpeg",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "3ab07b7a77284d1b8c17355d4ed4882f.jpg",
        respuesta: "Editado con Photoshop",
        categoria: "Photoshop"
    },
    {
        imagen: "images (3).jpeg",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "animal-3237908_640.jpg",
        respuesta: "Real",
        categoria: "Real"
    },
    {
        imagen: "images (1).jpeg",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "images (2).jpeg",
        respuesta: "Editado con Photoshop",
        categoria: "Photoshop"
    },
    {
        imagen: "6252fcacd3576.r_d.892-696.jpeg",
        respuesta: "Real",
        categoria: "Real"
    },
    {
        imagen: "Shrimp-Jesus.webp",
        respuesta: "IA",
        categoria: "IA"
    },
    {
        imagen: "images.jpeg",
        respuesta: "Editado con Photoshop",
        categoria: "Photoshop"
    }
];

// ==========================================
// VARIABLES
// ==========================================

let indice = 0;
let seleccion = "";
let respuestasUsuario = [];

const contenedor = document.getElementById("preguntas");

const opciones = [
    "IA",
    "Real",
    "Editado con Photoshop"
];

// ==========================================
// MOSTRAR PREGUNTAS
// ==========================================

function mostrarPregunta() {

    if (indice >= preguntas.length) {
        mostrarResultados();
        return;
    }

    seleccion = "";

    const pregunta = preguntas[indice];

    contenedor.innerHTML = `
        <div class="pregunta-contenedor">

            <h2>Pregunta ${indice + 1} de ${preguntas.length}</h2>

            <img
                src="imagenes/${pregunta.imagen}"
                alt="Imagen del cuestionario"
                class="imagen-pregunta"
            >

            <h3>¿Cómo clasificarías esta imagen?</h3>

            <div class="opciones">
                ${opciones.map(opcion => `
                    <button
                        type="button"
                        class="opcion"
                        onclick="seleccionarRespuesta(this, '${opcion}')"
                    >
                        ${opcion}
                    </button>
                `).join("")}
            </div>

            <div id="justificacion" style="display:none;">

                <h3>¿Por qué elegiste esta opción?</h3>

                <textarea
                    id="textoJustificacion"
                    placeholder="Escribe aquí tu explicación..."
                    rows="4"
                ></textarea>

                <button
                    type="button"
                    onclick="guardarRespuesta()"
                >
                    Confirmar respuesta
                </button>

            </div>

        </div>
    `;
}

// ==========================================
// SELECCIONAR RESPUESTA
// ==========================================

function seleccionarRespuesta(boton, respuesta) {

    seleccion = respuesta;

    document.querySelectorAll(".opcion").forEach(opcion => {
        opcion.classList.remove("seleccionada");
    });

    boton.classList.add("seleccionada");

    document.getElementById("justificacion").style.display = "block";
}

// ==========================================
// GUARDAR RESPUESTA Y JUSTIFICACIÓN
// ==========================================

function guardarRespuesta() {

    if (seleccion === "") {
        alert("Primero selecciona una opción.");
        return;
    }

    const texto = document.getElementById("textoJustificacion").value.trim();

    if (texto === "") {
        alert("Escribe por qué elegiste esa opción.");
        return;
    }

    const pregunta = preguntas[indice];

    respuestasUsuario.push({
        imagen: pregunta.imagen,
        categoria: pregunta.categoria,
        elegida: seleccion,
        correcta: pregunta.respuesta,
        justificacion: texto,
        acerto: seleccion === pregunta.respuesta
    });

    // Guardar el progreso
    localStorage.setItem(
        "trueLookProgreso",
        JSON.stringify(respuestasUsuario)
    );

    // Pasar directamente a la siguiente pregunta.
    // No se muestra si la respuesta fue correcta o incorrecta.
    indice++;

    mostrarPregunta();
}

// ==========================================
// ANALIZAR JUSTIFICACIONES
// ==========================================

function analizarJustificaciones() {

    const palabras = [
        "luz",
        "sombras",
        "sombra",
        "textura",
        "rostro",
        "ojos",
        "manos",
        "dedos",
        "fondo",
        "detalles",
        "proporciones",
        "bordes",
        "calidad",
        "realista",
        "artificial",
        "pixel",
        "deformado",
        "iluminación",
        "iluminacion"
    ];

    const conteo = {};

    palabras.forEach(palabra => {
        conteo[palabra] = 0;
    });

    respuestasUsuario.forEach(respuesta => {

        const texto = respuesta.justificacion.toLowerCase();

        palabras.forEach(palabra => {

            if (texto.includes(palabra)) {
                conteo[palabra]++;
            }

        });

    });

    return conteo;
}

// ==========================================
// MOSTRAR INFORME FINAL
// ==========================================

function mostrarResultados() {

    const total = respuestasUsuario.length;

    const correctas = respuestasUsuario.filter(r => r.acerto).length;

    const incorrectas = total - correctas;

    const porcentaje = total > 0
        ? Math.round((correctas / total) * 100)
        : 0;

    const categorias = ["IA", "Real", "Photoshop"];

    let resultadosCategoria = "";

    categorias.forEach(categoria => {

        const preguntasCategoria = respuestasUsuario.filter(
            r => r.categoria === categoria
        );

        const aciertosCategoria = preguntasCategoria.filter(
            r => r.acerto
        ).length;

        const cantidad = preguntasCategoria.length;

        const porcentajeCategoria = cantidad > 0
            ? Math.round((aciertosCategoria / cantidad) * 100)
            : 0;

        resultadosCategoria += `
            <div class="resultado-categoria">
                <h3>${categoria}</h3>
                <p>${aciertosCategoria} de ${cantidad} respuestas correctas</p>
                <p>Rendimiento: ${porcentajeCategoria}%</p>
            </div>
        `;
    });

    // Análisis de palabras utilizadas
    const analisis = analizarJustificaciones();

    const palabrasEncontradas = Object.entries(analisis)
        .filter(([palabra, cantidad]) => cantidad > 0)
        .sort((a, b) => b[1] - a[1]);

    let analisisTexto = "";

    if (palabrasEncontradas.length > 0) {

        analisisTexto = palabrasEncontradas
            .slice(0, 8)
            .map(([palabra, cantidad]) =>
                `<li>${palabra}: ${cantidad} veces</li>`
            )
            .join("");

    } else {

        analisisTexto = "<li>No se encontraron palabras clave del análisis visual.</li>";

    }

    // Conclusión personalizada
    let conclusion = "";

    if (porcentaje >= 80) {

        conclusion = "¡Excelente trabajo! Tienes una buena capacidad para reconocer imágenes reales, generadas con IA y editadas con Photoshop. Sigue desarrollando tu pensamiento crítico.";

    } else if (porcentaje >= 50) {

        conclusion = "Tienes una buena base, pero todavía puedes mejorar tu capacidad para identificar imágenes manipuladas. Practica observando los detalles y comparando las características de cada imagen.";

    } else {

        conclusion = "Necesitas seguir practicando la identificación de imágenes. Presta atención a los detalles, las proporciones, la iluminación y las posibles alteraciones.";

    }

    // Recomendaciones según las categorías
    let recomendaciones = [];

    const porcentajes = {};

    categorias.forEach(categoria => {

        const grupo = respuestasUsuario.filter(
            r => r.categoria === categoria
        );

        const aciertos = grupo.filter(r => r.acerto).length;

        porcentajes[categoria] = grupo.length > 0
            ? Math.round((aciertos / grupo.length) * 100)
            : 0;

    });

    const categoriaDebil = categorias.reduce((menor, actual) =>
        porcentajes[actual] < porcentajes[menor] ? actual : menor
    );

    if (categoriaDebil === "IA") {
        recomendaciones.push("Practica identificando señales de imágenes generadas con inteligencia artificial.");
    }

    if (categoriaDebil === "Real") {
        recomendaciones.push("Observa fotografías auténticas y aprende a reconocer sus detalles naturales.");
    }

    if (categoriaDebil === "Photoshop") {
        recomendaciones.push("Aprende a detectar cambios en los bordes, las sombras, las proporciones y las texturas.");
    }

    recomendaciones.push("Compara los detalles de una imagen antes de decidir si es auténtica o manipulada.");
    recomendaciones.push("No compartas imágenes dudosas sin verificar su origen.");
    recomendaciones.push("Recuerda que observar una imagen no siempre permite confirmar su autenticidad.");

    contenedor.innerHTML = `
        <div class="informe-final">

            <h2>¡Cuestionario terminado!</h2>

            <h3>Tu informe de True-Look</h3>

            <div class="resumen-resultados">

                <div>
                    <h2>${porcentaje}%</h2>
                    <p>Resultado general</p>
                </div>

                <div>
                    <h2>${correctas}</h2>
                    <p>Respuestas correctas</p>
                </div>

                <div>
                    <h2>${incorrectas}</h2>
                    <p>Respuestas incorrectas</p>
                </div>

            </div>

            <h3>Rendimiento por categoría</h3>

            ${resultadosCategoria}

            <h3>Análisis de tus justificaciones</h3>

            <p>
                Estas son algunas palabras relacionadas con el análisis
                visual que utilizaste en tus explicaciones:
            </p>

            <ul>
                ${analisisTexto}
            </ul>

            <p>
                Este análisis se basa en palabras clave de tus respuestas;
                no representa una evaluación automática del significado
                completo de tus explicaciones.
            </p>

            <h3>Conclusión</h3>

            <p>${conclusion}</p>

            <h3>Aspecto que debes mejorar</h3>

            <p>
                Tu categoría con menor rendimiento fue:
                <strong>${categoriaDebil}</strong>.
            </p>

            <h3>Recomendaciones</h3>

            <ul>
                ${recomendaciones.map(r => `<li>${r}</li>`).join("")}
            </ul>

            <button type="button" onclick="reiniciar()">
                Volver a comenzar
            </button>

        </div>
    `;

    localStorage.setItem(
        "trueLookProgreso",
        JSON.stringify(respuestasUsuario)
    );
}

// ==========================================
// REINICIAR CUESTIONARIO
// ==========================================

function reiniciar() {

    indice = 0;
    seleccion = "";
    respuestasUsuario = [];

    localStorage.removeItem("trueLookProgreso");

    mostrarPregunta();
}

// ==========================================
// INICIAR TRUE-LOOK
// ==========================================

mostrarPregunta();
