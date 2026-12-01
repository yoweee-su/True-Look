
// TRUE-LOOK - Cuestionario interactivo

const preguntas = [
    {
        imagen: "bad-funny-photoshop-fails-01-633b6d5dbb71f__700.jpg",
        respuesta: "photoshop",
        explicacion: "Esta imagen presenta señales que pueden indicar una edición digital. Observa los elementos añadidos y cómo se integran con el resto de la fotografía."
    },
    {
        imagen: "images (7).jpeg",
        respuesta: "ia",
        explicacion: "Las imágenes generadas con IA pueden presentar detalles poco naturales en las formas, texturas o elementos de la escena."
    },
    {
        imagen: "Z25IJ4D5B5C35FXQAB36CR5ZD4.png",
        respuesta: "real",
        explicacion: "Una fotografía real captura una escena mediante una cámara. Conviene observar la iluminación, las sombras y los detalles del entorno."
    },
    {
        imagen: "images (6).jpeg",
        respuesta: "photoshop",
        explicacion: "En una imagen editada se pueden añadir, quitar o modificar elementos. Observa los bordes y la iluminación de cada objeto."
    },
    {
        imagen: "Machu_Picchu,_Peru_(2018).jpg",
        respuesta: "real",
        explicacion: "Las fotografías reales muestran lugares y escenas capturados con una cámara. Observa los detalles del paisaje y la iluminación."
    },
    {
        imagen: "images (5).jpeg",
        respuesta: "ia",
        explicacion: "La IA puede crear imágenes muy convincentes. Para analizarlas, observa las texturas, las proporciones y los detalles pequeños."
    },
    {
        imagen: "images (4).jpeg",
        respuesta: "photoshop",
        explicacion: "Las ediciones digitales pueden producir diferencias entre los objetos y el fondo. Presta atención a las sombras y los bordes."
    },
    {
        imagen: "3ab07b7a77284d1b8c17355d4ed4882f.jpg",
        respuesta: "real",
        explicacion: "En una fotografía real es útil observar la coherencia de la luz, las sombras y las texturas."
    },
    {
        imagen: "images (3).jpeg",
        respuesta: "ia",
        explicacion: "Algunas imágenes creadas con IA presentan detalles extraños o inconsistencias. Es importante revisar toda la imagen."
    },
    {
        imagen: "animal-3237908_640.jpg",
        respuesta: "real",
        explicacion: "Las fotografías de animales pueden mostrar texturas, iluminación y detalles propios de una captura fotográfica."
    },
    {
        imagen: "images (1).jpeg",
        respuesta: "photoshop",
        explicacion: "Una imagen editada puede contener elementos modificados. Observa si todos los componentes parecen pertenecer a la misma escena."
    },
    {
        imagen: "images (2).jpeg",
        respuesta: "ia",
        explicacion: "Las imágenes generadas por IA pueden tener detalles visuales que no siguen completamente la lógica de la realidad."
    },
    {
        imagen: "6252fcacd3576.r_d.892-696.jpeg",
        respuesta: "real",
        explicacion: "Para reconocer una fotografía real, analiza la iluminación, las sombras, las texturas y la coherencia de la escena."
    },
    {
        imagen: "Shrimp-Jesus.webp",
        respuesta: "ia",
        explicacion: "Las imágenes creadas con IA pueden combinar elementos de manera inesperada. Observa si la escena tiene detalles poco habituales."
    },
    {
        imagen: "images.jpeg",
        respuesta: "photoshop",
        explicacion: "En las imágenes editadas pueden aparecer diferencias de iluminación, bordes o proporciones entre los elementos."
    }
];

// IMPORTANTE:
// Las respuestas anteriores son provisionales.
// Debes comprobar cada imagen y cambiar su "respuesta"
// si no coincide con su clasificación verdadera.
// Opciones permitidas: "ia", "real", "photoshop".

const nombres = {
    ia: "Inteligencia artificial",
    real: "Fotografía real",
    photoshop: "Editada con Photoshop"
};

let indice = 0;
let respuestasUsuario = [];
let seleccion = "";

const contenedor = document.getElementById("preguntas");
const contador = document.getElementById("contador");
const barra = document.getElementById("barra");

function mostrarPregunta() {
    seleccion = "";

    if (indice >= preguntas.length) {
        mostrarResultados();
        return;
    }

    const pregunta = preguntas[indice];

    contador.textContent = `Pregunta ${indice + 1} de ${preguntas.length}`;
    barra.style.width = `${(indice / preguntas.length) * 100}%`;

    contenedor.innerHTML = `
        <div class="pregunta">
            <h3>Observa la imagen y selecciona una opción:</h3>

            <img
                class="imagen-pregunta"
                src="imagenes/${pregunta.imagen}"
                alt="Imagen de la pregunta ${indice + 1}"
            >

            <div class="opciones">
                <button type="button" data-opcion="ia">Inteligencia artificial (IA)</button>
                <button type="button" data-opcion="real">Fotografía real</button>
                <button type="button" data-opcion="photoshop">Editada con Photoshop</button>
            </div>

            <div id="zonaJustificacion"></div>
            <p id="aviso" class="aviso"></p>
        </div>
    `;

    const botones = contenedor.querySelectorAll(".opciones button");

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            seleccion = boton.dataset.opcion;

            botones.forEach(b => b.classList.remove("seleccionada"));
            boton.classList.add("seleccionada");

            document.getElementById("zonaJustificacion").innerHTML = `
                <div class="justificacion">
                    <h3>¿Por qué elegiste esta opción?</h3>
                    <p>Escribe qué detalles de la imagen te hicieron elegirla.</p>

                    <textarea
                        id="explicacionUsuario"
                        rows="4"
                        placeholder="Escribe aquí tu explicación..."
                    ></textarea>

                    <button type="button" id="enviarRespuesta">
                        Confirmar respuesta
                    </button>
                </div>
            `;

            document.getElementById("enviarRespuesta")
                .addEventListener("click", guardarRespuesta);
        });
    });
}


function guardarRespuesta() {
    const campo = document.getElementById("explicacionUsuario");
    const texto = campo.value.trim();
    const aviso = document.getElementById("aviso");

    if (!seleccion) {
        aviso.textContent = "Primero selecciona una opción.";
        return;
    }

    if (texto.length < 5) {
        aviso.textContent = "Escribe una explicación de al menos 5 caracteres.";
        return;
    }

    const correcta = preguntas[indice].respuesta;
    const acerto = seleccion === correcta;

    // Guardamos exactamente la respuesta escrita por el usuario.
    respuestasUsuario.push({
        elegida: seleccion,
        correcta: correcta,
        justificacion: texto,
        acerto: acerto
    });

    // Bloqueamos las opciones.
    document.querySelectorAll(".opciones button").forEach(boton => {
        boton.disabled = true;
    });

    // Mostramos el resultado sin volver a crear la pregunta.
    const zona = document.getElementById("zonaJustificacion");

    zona.innerHTML = `
        <div class="resultado">
            <h3>${acerto ? "¡Respuesta correcta!" : "Respuesta incorrecta"}</h3>

            <p><strong>Tu opción:</strong> ${nombres[seleccion]}</p>

            <p><strong>Tu justificación:</strong></p>
            <p class="justificacion-guardada"></p>

            <p><strong>Respuesta correcta:</strong> ${nombres[correcta]}</p>

            <p><strong>Explicación:</strong> ${preguntas[indice].explicacion}</p>

            <button type="button" id="siguiente">
                ${indice === preguntas.length - 1 ? "Ver resultados" : "Siguiente imagen"}
            </button>
        </div>
    `;

    // Insertamos el texto original sin interpretarlo como HTML.
    zona.querySelector(".justificacion-guardada").textContent = texto;

    document.getElementById("siguiente").addEventListener("click", () => {
        indice++;
        mostrarPregunta();
    });
}

    const texto = document.getElementById("explicacionUsuario").value.trim();
    const aviso = document.getElementById("aviso");

    if (!seleccion) {
        aviso.textContent = "Primero selecciona una opción.";
        return;
    }

    if (texto.length < 5) {
        aviso.textContent = "Escribe una explicación de al menos 5 caracteres.";
        return;
    }

    const correcta = preguntas[indice].respuesta;
    const acerto = seleccion === correcta;

    respuestasUsuario.push({
        elegida: seleccion,
        correcta: correcta,
        justificacion: texto,
        acerto: acerto
    });

    const botones = contenedor.querySelectorAll(".opciones button");
    botones.forEach(boton => boton.disabled = true);

    document.querySelector(".justificacion").style.display = "none";

    const zona = document.getElementById("zonaJustificacion");

    zona.innerHTML = `
        <div class="resultado">
            <h3>${acerto ? "¡Respuesta correcta!" : "Respuesta incorrecta"}</h3>

            <p><strong>Tu respuesta:</strong> ${nombres[seleccion]}</p>
            <p><strong>Respuesta correcta:</strong> ${nombres[correcta]}</p>
            <p><strong>¿Por qué?</strong> ${preguntas[indice].explicacion}</p>

            <button type="button" id="siguiente">
                ${indice === preguntas.length - 1 ? "Ver resultados" : "Siguiente imagen"}
            </button>
        </div>
    `;

    document.getElementById("siguiente").addEventListener("click", () => {
        indice++;
        mostrarPregunta();
    });
}

function analizarJustificaciones() {
    const palabras = [
        "sombra", "sombras",
        "luz", "iluminación",
        "textura", "texturas",
        "proporción", "proporciones",
        "bordes", "fondo",
        "detalles", "rostro",
        "manos", "colores",
        "perspectiva", "reflejo"
    ];

    const encontrados = {};

    respuestasUsuario.forEach(respuesta => {
        const texto = respuesta.justificacion.toLowerCase();

        palabras.forEach(palabra => {
            if (texto.includes(palabra)) {
                encontrados[palabra] = (encontrados[palabra] || 0) + 1;
            }
        });
    });

    return encontrados;
}

function mostrarResultados() {
    barra.style.width = "100%";
    contador.textContent = "Cuestionario completado";

    const correctas = respuestasUsuario.filter(r => r.acerto).length;
    const incorrectas = respuestasUsuario.length - correctas;
    const porcentaje = Math.round((correctas / preguntas.length) * 100);

    const categorias = ["ia", "real", "photoshop"];

    let analisisCategorias = "";

    categorias.forEach(categoria => {
        const total = respuestasUsuario.filter(r => r.correcta === categoria).length;
        const aciertos = respuestasUsuario.filter(
            r => r.correcta === categoria && r.acerto
        ).length;

        const porcentajeCategoria = total
            ? Math.round((aciertos / total) * 100)
            : 0;

        analisisCategorias += `
            <li>
                <strong>${nombres[categoria]}:</strong>
                ${aciertos} de ${total} correctas (${porcentajeCategoria}%)
            </li>
        `;
    });

    const palabras = analizarJustificaciones();
    const ordenadas = Object.entries(palabras)
        .sort((a, b) => b[1] - a[1]);

    let analisisTexto = "";

    if (ordenadas.length > 0) {
        analisisTexto = `
            <p><strong>Detalles que mencionaste:</strong></p>
            <ul>
                ${ordenadas.map(([palabra, cantidad]) =>
                    `<li>${palabra}: ${cantidad} vez/veces</li>`
                ).join("")}
            </ul>
            <p>Este análisis cuenta palabras relacionadas con pistas visuales. No interpreta completamente el significado de tus explicaciones.</p>
        `;
    } else {
        analisisTexto = `
            <p>No se encontraron palabras clave de análisis visual en tus explicaciones. Intenta mencionar detalles como sombras, iluminación, texturas o proporciones.</p>
        `;
    }

    let conclusion = "";

    if (porcentaje >= 80) {
        conclusion = "¡Excelente trabajo! Reconoces muchas de las características de las imágenes. Sigue practicando para fortalecer tu capacidad de observación.";
    } else if (porcentaje >= 50) {
        conclusion = "Tienes una buena base, pero todavía puedes mejorar. Practica observando con más atención las sombras, las texturas y los detalles.";
    } else {
        conclusion = "Este cuestionario te permite descubrir qué aspectos necesitas practicar. No te desanimes: aprender a distinguir imágenes requiere observación y práctica.";
    }

    contenedor.innerHTML = `
        <div class="resultado">
            <h2>Tu informe True-Look</h2>

            <h3>Resultado general</h3>
            <p><strong>Respuestas correctas:</strong> ${correctas}</p>
            <p><strong>Respuestas incorrectas:</strong> ${incorrectas}</p>
            <p><strong>Precisión:</strong> ${porcentaje}%</p>

            <h3>Rendimiento por categoría</h3>
            <ul>${analisisCategorias}</ul>

            <h3>Análisis de tus explicaciones</h3>
            ${analisisTexto}

            <h3>Conclusión personalizada</h3>
            <p>${conclusion}</p>

            <button type="button" id="reiniciar">Volver a comenzar</button>
        </div>
    `;

    localStorage.setItem("trueLookProgreso", JSON.stringify({
        correctas,
        incorrectas,
        porcentaje,
        respuestas: respuestasUsuario
    }));

    document.getElementById("reiniciar").addEventListener("click", reiniciar);
}

function reiniciar() {
    indice = 0;
    respuestasUsuario = [];
    seleccion = "";
    mostrarPregunta();
}

mostrarPregunta();

