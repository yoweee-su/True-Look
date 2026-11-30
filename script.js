
// REAL O AI? - Cuestionario y progreso

const preguntas = [
    {
        pregunta: "Caso 1: Una fotografía de una persona tiene una piel demasiado perfecta y detalles extraños en las manos. ¿Qué podría ser?",
        opciones: ["Imagen creada con IA", "Fotografía real", "No se puede saber"],
        correcta: 0,
        explicacion: "Algunas imágenes de IA pueden presentar detalles poco naturales. Es una pista, pero no una prueba definitiva."
    },
    {
        pregunta: "Caso 2: Una fotografía muestra sombras y reflejos que no coinciden con la iluminación de la escena. ¿Qué deberías sospechar?",
        opciones: ["Que siempre es real", "Que podría estar editada", "Que necesariamente es un video"],
        correcta: 1,
        explicacion: "Las sombras y los reflejos incoherentes pueden ser señales de una edición."
    },
    {
        pregunta: "Caso 3: Una imagen tiene una fuente original identificable y aparece en varios medios confiables. ¿Qué conviene hacer?",
        opciones: ["Compartirla sin revisar", "Verificar su contexto y procedencia", "Suponer que es IA"],
        correcta: 1,
        explicacion: "Consultar la fuente y el contexto ayuda a comprobar la información."
    },
    {
        pregunta: "Caso 4: En un video, el movimiento de la boca no coincide con el audio. ¿Qué podría indicar?",
        opciones: ["Una posible manipulación", "Que es necesariamente real", "Que no necesita revisión"],
        correcta: 0,
        explicacion: "La falta de sincronización puede ser una señal de manipulación, aunque también puede deberse a problemas técnicos."
    },
    {
        pregunta: "Caso 5: Encuentras una imagen sorprendente, pero no sabes quién la publicó. ¿Qué debes hacer?",
        opciones: ["Creerla inmediatamente", "Revisar la fuente y buscar otras publicaciones", "Compartirla rápidamente"],
        correcta: 1,
        explicacion: "Buscar la fuente original y contrastar la información permite evitar compartir contenido engañoso."
    }
];

let respuestas = {};
let puntuacion = 0;

const contenedor = document.getElementById("preguntas");

function mostrarPreguntas() {
    contenedor.innerHTML = "";

    preguntas.forEach((item, indice) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "pregunta";

        tarjeta.innerHTML = `
            <h3>${item.pregunta}</h3>
            <div class="opciones">
                ${item.opciones.map((opcion, i) =>
                    `<button type="button" data-pregunta="${indice}" data-opcion="${i}">
                        ${opcion}
                    </button>`
                ).join("")}
            </div>
            <p class="explicacion" id="explicacion-${indice}"></p>
        `;

        contenedor.appendChild(tarjeta);
    });

    contenedor.querySelectorAll("button").forEach(boton => {
        boton.addEventListener("click", () => {
            responder(
                Number(boton.dataset.pregunta),
                Number(boton.dataset.opcion)
            );
        });
    });
}

function responder(indice, opcion) {
    if (respuestas[indice] !== undefined) return;

    respuestas[indice] = opcion;

    if (opcion === preguntas[indice].correcta) {
        puntuacion++;
    }

    const tarjeta = contenedor.children[indice];
    tarjeta.querySelectorAll("button").forEach(boton => {
        boton.disabled = true;
    });

    document.getElementById(`explicacion-${indice}`).textContent =
        (opcion === preguntas[indice].correcta ? "¡Correcto! " : "Respuesta para aprender: ") +
        preguntas[indice].explicacion;

    if (Object.keys(respuestas).length === preguntas.length) {
        mostrarResultado();
    }
}

function mostrarResultado() {
    const porcentaje = Math.round((puntuacion / preguntas.length) * 100);

    let nivel;
    let recomendacion;

    if (porcentaje >= 80) {
        nivel = "¡Excelente trabajo!";
        recomendacion = "Tienes buenos conocimientos. Sigue verificando las fuentes, el contexto y los detalles de las imágenes y videos.";
    } else if (porcentaje >= 60) {
        nivel = "¡Vas por buen camino!";
        recomendacion = "Continúa practicando. Presta atención a los detalles visuales y compara la información con fuentes confiables.";
    } else {
        nivel = "¡Sigue aprendiendo!";
        recomendacion = "Te recomendamos revisar el centro de aprendizaje y volver a intentar el cuestionario.";
    }

    const resultado = document.createElement("div");
    resultado.className = "resultado";

    resultado.innerHTML = `
        <h3>${nivel}</h3>
        <p>Tu puntuación: <strong>${puntuacion} de ${preguntas.length}</strong></p>
        <p>Resultado: <strong>${porcentaje}%</strong></p>
        <p>${recomendacion}</p>
        <button type="button" id="reiniciar">Volver a intentar</button>
    `;

    contenedor.appendChild(resultado);

    document.getElementById("reiniciar").addEventListener("click", reiniciar);

    guardarProgreso(porcentaje);
}

function guardarProgreso(porcentaje) {
    const anterior = JSON.parse(localStorage.getItem("realOrAIProgreso")) || {
        intentos: 0,
        mejorResultado: 0
    };

    anterior.intentos++;
    anterior.mejorResultado = Math.max(anterior.mejorResultado, porcentaje);

    localStorage.setItem("realOrAIProgreso", JSON.stringify(anterior));

    mostrarProgreso();
}

function mostrarProgreso() {
    const progreso = JSON.parse(localStorage.getItem("realOrAIProgreso")) || {
        intentos: 0,
        mejorResultado: 0
    };

    const seccion = document.getElementById("progreso");

    seccion.innerHTML = `
        <h2>Mi progreso</h2>
        <div class="progreso-contenedor">
            <p>Cuestionarios completados: <strong>${progreso.intentos}</strong></p>
            <p>Tu mejor resultado: <strong>${progreso.mejorResultado}%</strong></p>
            <div class="barra-fondo">
                <div class="barra" style="width: ${progreso.mejorResultado}%"></div>
            </div>
            <p>¡Sigue aprendiendo y mejorando!</p>
        </div>
    `;
}

function reiniciar() {
    respuestas = {};
    puntuacion = 0;
    mostrarPreguntas();
    document.getElementById("cuestionario").scrollIntoView();
}

function prepararAprendizaje() {
    const seccion = document.getElementById("aprende");

    seccion.innerHTML = `
        <h2>Centro de aprendizaje</h2>
        <p>Aprende a reconocer señales de imágenes y videos creados o modificados digitalmente.</p>
        <div class="video-contenedor">
            <h3>Aprende a identificar imágenes de IA</h3>
            <p>Consulta videos educativos sobre inteligencia artificial y verificación de imágenes.</p>
            <a href="https://www.youtube.com/results?search_query=como+identificar+imagenes+creadas+con+inteligencia+artificial"
               target="_blank" rel="noopener noreferrer">
               Ver videos educativos
            </a>
        </div>
        <div class="video-contenedor">
            <h3>Cómo verificar información digital</h3>
            <p>Aprende a revisar fuentes, contexto y contenido antes de compartirlo.</p>
            <a href="https://www.youtube.com/results?search_query=verificacion+de+imagenes+y+videos+digitales"
               target="_blank" rel="noopener noreferrer">
               Ver tutoriales
            </a>
        </div>
    `;
}

mostrarPreguntas();
mostrarProgreso();
prepararAprendizaje();
