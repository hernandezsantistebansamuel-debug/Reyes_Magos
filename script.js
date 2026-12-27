const audioIntro = new Audio("imagenes/audios/Intro.mp3");
const audioFinal = new Audio("imagenes/audios/vozfinal.mp3");

const preguntas = [
    {
        rey: "Gaspar",
        avatar: "imagenes/gaspar/Gaspar.png",
        audio: "imagenes/audios/Pregunta_Gaspar.mp3",
        pregunta: "Mientras que la mirra es una resina con sabor amargo, ¿cómo se llamaba la dulce canción que te dedicó Samuel por primera vez?",
        opciones: [
            { letra: "M", texto: '"Amor eterno"' },
            { letra: "I", texto: '"Only Time Will Tell..."; una canción dulce, no amarga como la mirra' },
            { letra: "R", texto: '"Conocerte una vez más"' },
            { letra: "R", texto: '"Solo el tiempo dirá"' },
            { letra: "A", texto: '"Te quiero, Lucía"' }
        ]
    },
    {
        rey: "Baltasar",
        avatar: "imagenes/baltasar/Baltasar.png",
        audio: "imagenes/audios/Pregunta_Baltasar.mp3",
        pregunta: "¿Cuánto tiempo llevan juntos Lucía y Samuel?",
        opciones: [
            { letra: "I", texto: "5 días" },
            { letra: "N", texto: "3 meses" },
            { letra: "C", texto: "1 semana" },
            { letra: "I", texto: "Casi 3 años" },
            { letra: "E", texto: "6 meses" },
            { letra: "N", texto: "Toda la vida" },
            { letra: "S", texto: "Casi 2 años, es una relación madura como el incienso" },
            { letra: "O", texto: "Entre 2 y 4 años" }
        ]
    },
    {
        rey: "Melchor",
        avatar: "imagenes/melchor/Melchor.png",
        audio: "imagenes/audios/Pregunta_Melchor.mp3",
        pregunta: "¿De qué material está hecho el corazón de Lucía?",
        opciones: [
            { letra: "O", texto: "Carne, arterias y venas" },
            { letra: "R", texto: "No tiene corazón, como el padrastro de Samuel 😂" },
            { letra: "O", texto: "De oro, como los lingotes de Melchor 🧈💛" }
        ]
    }
];

let indicePregunta = 0;
let letrasAcumuladas = "";
let audioPreguntaActual = null;

function reproducirIntro() {
    audioIntro.play().catch(e => console.log("Audio bloqueado o no encontrado:", e));
}

function reproducirPreguntaActual() {
    if (audioPreguntaActual) {
        audioPreguntaActual.play().catch(e => console.log("Audio bloqueado:", e));
    }
}

function empezar() {
    document.getElementById('pantalla-inicio').classList.remove('activa');
    document.getElementById('pantalla-juego').classList.add('activa');
    cargarPregunta();
}

function cargarPregunta() {
    if (indicePregunta >= preguntas.length) {
        mostrarFinal();
        return;
    }

    if (audioPreguntaActual) {
        audioPreguntaActual.pause();
        audioPreguntaActual.currentTime = 0;
    }

    const actual = preguntas[indicePregunta];
    const avatarImg = document.getElementById('rey-avatar');
    avatarImg.src = actual.avatar;
    avatarImg.alt = actual.rey;

    document.getElementById('rey-nombre').innerText = actual.rey;
    document.getElementById('pregunta-texto').innerText = actual.pregunta;

    audioPreguntaActual = new Audio(actual.audio);
    audioPreguntaActual.play().catch(e => console.log("Audio bloqueado:", e));

    const contenedorOpciones = document.getElementById('opciones-contenedor');
    contenedorOpciones.innerHTML = '';

    actual.opciones.forEach((op, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn-opcion';
        btn.innerText = `${op.letra} - ${op.texto}`;
        btn.onclick = () => seleccionarOpcion(op.letra, btn);
        contenedorOpciones.appendChild(btn);
    });
}

function seleccionarOpcion(letra, btn) {
    btn.classList.add('seleccionada');
    letrasAcumuladas += letra + " ";
    document.getElementById('marcador').innerText = letrasAcumuladas;

    if (audioPreguntaActual) {
        audioPreguntaActual.pause();
        audioPreguntaActual.currentTime = 0;
    }

    const botones = document.querySelectorAll('.btn-opcion');
    botones.forEach(b => b.disabled = true);

    setTimeout(() => {
        indicePregunta++;
        cargarPregunta();
    }, 1000);
}

function mostrarFinal() {
    document.getElementById('pantalla-juego').classList.remove('activa');
    document.getElementById('pantalla-final').classList.add('activa');
    audioFinal.play().catch(e => console.log("Audio bloqueado:", e));
}

function revelarNota() {
    const nota = document.getElementById('nota-secreta');
    nota.classList.add('visible');
    document.getElementById('instruccion-regalo').style.display = 'none';
}