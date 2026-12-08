
// ==========================================
// AQUA WORLD - EXPERIENCIA SUBMARINA
// CREATIVE MOTION LAB
// ==========================================


// ==========================================
// 1. CONFIGURACION DEL CANVAS
// ==========================================

const canvas = document.getElementById("miCanvas");
const ctx = canvas.getContext("2d");

const marcador = document.getElementById("puntos");

function ajustarCanvas() {

    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    // Mantener al jugador dentro del escenario

    jugador.x = Math.min(
        Math.max(jugador.x, 40),
        canvas.width - 40
    );

    jugador.y = Math.min(
        Math.max(jugador.y, 30),
        canvas.height - 70
    );

}

window.addEventListener("resize", ajustarCanvas);


// ==========================================
// 2. VARIABLES GENERALES
// ==========================================

let tiempo = 0;
let puntos = 0;

const teclas = {};


// ==========================================
// 3. PEZ EXPLORADOR
// ==========================================

let jugador = {

    x: 150,
    y: 200,
    velocidad: 4,
    direccion: 1,
    color: "#FFD166"

};


// ==========================================
// 4. PECES DEL OCEANO
// ==========================================

let peces = [

    {
        x: 300,
        y: 120,
        velocidad: 2,
        direccion: 1,
        color: "#FF6B6B",
        tamano: 1
    },

    {
        x: 500,
        y: 250,
        velocidad: 1.5,
        direccion: -1,
        color: "#A78BFA",
        tamano: 0.8
    },

    {
        x: 700,
        y: 160,
        velocidad: 2.5,
        direccion: 1,
        color: "#FF9F43",
        tamano: 1.2
    }

];


// ==========================================
// 5. DIBUJAR PECES
// ==========================================

function dibujarPez(x, y, color, tamano, direccion) {

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(direccion * tamano, tamano);

    // Cola

    ctx.fillStyle = color;

    ctx.beginPath();

    ctx.moveTo(-20, 0);
    ctx.lineTo(-40, -15);
    ctx.lineTo(-40, 15);

    ctx.closePath();
    ctx.fill();

    // Cuerpo

    ctx.beginPath();

    ctx.ellipse(0, 0, 28, 17, 0, 0, Math.PI * 2);

    ctx.fill();

    // Aleta

    ctx.fillStyle = "#FFFFFF";

    ctx.beginPath();

    ctx.moveTo(-3, -10);
    ctx.lineTo(8, -24);
    ctx.lineTo(14, -9);

    ctx.closePath();
    ctx.fill();

    // Ojo

    ctx.fillStyle = "white";

    ctx.beginPath();

    ctx.arc(17, -5, 5, 0, Math.PI * 2);

    ctx.fill();

    ctx.fillStyle = "#102A43";

    ctx.beginPath();

    ctx.arc(18, -5, 2.5, 0, Math.PI * 2);

    ctx.fill();

    // Boca

    ctx.strokeStyle = "#102A43";
    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(25, 5);
    ctx.lineTo(29, 7);

    ctx.stroke();

    ctx.restore();

}


// ==========================================
// 6. MOVIMIENTO DE LOS PECES
// ==========================================

function actualizarPeces() {

    for (let pez of peces) {

        // Movimiento horizontal

        pez.x += pez.velocidad * pez.direccion;

        // Movimiento vertical

        pez.y += Math.sin(tiempo + pez.x * 0.01) * 0.8;

        // Detectar limites

        if (pez.x > canvas.width - 40) {

            pez.direccion = -1;

        }

        if (pez.x < 40) {

            pez.direccion = 1;

        }

    }

}


// ==========================================
// 7. MOVIMIENTO DEL JUGADOR
// ==========================================

function actualizarJugador() {

    if (teclas["ArrowUp"] || teclas["w"]) {

        jugador.y -= jugador.velocidad;

    }

    if (teclas["ArrowDown"] || teclas["s"]) {

        jugador.y += jugador.velocidad;

    }

    if (teclas["ArrowLeft"] || teclas["a"]) {

        jugador.x -= jugador.velocidad;
        jugador.direccion = -1;

    }

    if (teclas["ArrowRight"] || teclas["d"]) {

        jugador.x += jugador.velocidad;
        jugador.direccion = 1;

    }

    // Limites del Canvas

    if (jugador.x < 40) {
        jugador.x = 40;
    }

    if (jugador.x > canvas.width - 40) {
        jugador.x = canvas.width - 40;
    }

    if (jugador.y < 30) {
        jugador.y = 30;
    }

    if (jugador.y > canvas.height - 70) {
        jugador.y = canvas.height - 70;
    }

}


// ==========================================
// 8. CREAR BURBUJAS
// ==========================================

let burbujas = [];

function crearBurbuja(x, y) {

    burbujas.push({

        x: x,
        y: y,

        radio: Math.random() * 7 + 4,

        velocidad: Math.random() * 2 + 1,

        fase: Math.random() * 6

    });

}


// Crear burbujas iniciales

for (let i = 0; i < 35; i++) {

    crearBurbuja(

        Math.random() * 1000,
        Math.random() * 500

    );

}


// ==========================================
// 9. DIBUJAR BURBUJAS
// ==========================================

function dibujarBurbuja(burbuja) {

    ctx.save();

    ctx.strokeStyle = "#B9F5FF";
    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.arc(
        burbuja.x,
        burbuja.y,
        burbuja.radio,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    // Brillo

    ctx.fillStyle = "white";

    ctx.beginPath();

    ctx.arc(
        burbuja.x - 3,
        burbuja.y - 3,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.restore();

}


// ==========================================
// 10. MOVIMIENTO Y RECOLECCION
// ==========================================

function actualizarBurbujas() {

    for (let i = burbujas.length - 1; i >= 0; i--) {

        let burbuja = burbujas[i];

        // Subir burbujas

        burbuja.y -= burbuja.velocidad;

        // Movimiento lateral

        burbuja.x += Math.sin(
            tiempo + burbuja.fase
        ) * 0.7;

        // Reaparecer al llegar arriba

        if (burbuja.y < -20) {

            burbuja.y = canvas.height + 10;

            burbuja.x = Math.random() * canvas.width;

        }

        // Detectar contacto con el jugador

        let distancia = Math.hypot(

            jugador.x - burbuja.x,

            jugador.y - burbuja.y

        );

        if (distancia < 30 + burbuja.radio) {

            puntos++;

            marcador.textContent = puntos;

            burbujas.splice(i, 1);

            crearBurbuja(

                Math.random() * canvas.width,

                canvas.height

            );

        }

    }

}


// ==========================================
// 11. INTERACCION CON EL TECLADO
// ==========================================

window.addEventListener("keydown", function(event) {

    if ([
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ].includes(event.key)) {

        event.preventDefault();

    }

    teclas[event.key] = true;

});

window.addEventListener("keyup", function(event) {

    teclas[event.key] = false;

});


// ==========================================
// 12. FONDO DEL OCEANO
// ==========================================

function dibujarFondo() {

    let degradado = ctx.createLinearGradient(

        0,
        0,
        0,
        canvas.height

    );

    degradado.addColorStop(0, "#087EAE");
    degradado.addColorStop(0.5, "#075985");
    degradado.addColorStop(1, "#032F4B");

    ctx.fillStyle = degradado;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Rayos de luz

    ctx.save();

    ctx.globalAlpha = 0.10;

    for (let i = 0; i < 6; i++) {

        ctx.fillStyle = "#B9F5FF";

        ctx.beginPath();

        let x = i * 180 +
            Math.sin(tiempo * 0.5 + i) * 20;

        ctx.moveTo(x, 0);
        ctx.lineTo(x + 55, 0);
        ctx.lineTo(x + 130, canvas.height);
        ctx.lineTo(x + 50, canvas.height);

        ctx.closePath();
        ctx.fill();

    }

    ctx.restore();

}


// ==========================================
// 13. SUELO MARINO
// ==========================================

function dibujarSuelo() {

    ctx.fillStyle = "#C69C5D";

    ctx.beginPath();

    ctx.moveTo(0, canvas.height - 45);

    for (let x = 0; x <= canvas.width; x += 20) {

        let y = canvas.height - 45 +

            Math.sin(x * 0.025 + tiempo) * 8;

        ctx.lineTo(x, y);

    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);

    ctx.closePath();
    ctx.fill();

    // Arena inferior

    ctx.fillStyle = "#E4C17A";

    ctx.fillRect(
        0,
        canvas.height - 12,
        canvas.width,
        12
    );

}


// ==========================================
// 14. ALGAS MARINAS
// ==========================================

function dibujarAlgas() {

    for (let i = 0; i < 9; i++) {

        let x = i * (canvas.width / 9) + 30;

        ctx.strokeStyle = i % 2 === 0 ?
            "#38B66B" : "#65C878";

        ctx.lineWidth = 8;
        ctx.lineCap = "round";

        ctx.beginPath();

        ctx.moveTo(x, canvas.height - 35);

        let movimiento = Math.sin(
            tiempo * 2 + i
        ) * 20;

        ctx.quadraticCurveTo(

            x + movimiento,
            canvas.height - 100,

            x + movimiento,
            canvas.height - 160

        );

        ctx.stroke();

    }

}


// ==========================================
// 15. CORALES
// ==========================================

function dibujarCoral(x, y, color) {

    ctx.strokeStyle = color;

    ctx.lineWidth = 9;

    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 45);

    ctx.moveTo(x, y - 25);
    ctx.lineTo(x - 20, y - 45);

    ctx.moveTo(x, y - 30);
    ctx.lineTo(x + 20, y - 55);

    ctx.moveTo(x - 20, y - 45);
    ctx.lineTo(x - 20, y - 65);

    ctx.moveTo(x + 20, y - 55);
    ctx.lineTo(x + 20, y - 75);

    ctx.stroke();

}


// ==========================================
// 16. ROCA DE LA SIRENA
// ==========================================

function dibujarRoca(x, y) {

    ctx.fillStyle = "#596B82";

    ctx.beginPath();

    ctx.ellipse(
        x,
        y,
        85,
        35,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Detalles

    ctx.fillStyle = "#8195A5";

    ctx.beginPath();

    ctx.ellipse(
        x - 25,
        y - 15,
        18,
        7,
        -0.3,
        0,
        Math.PI * 2
    );

    ctx.fill();

}


// ==========================================
// 17. VARIABLES DE LA SIRENA
// ==========================================

let sirena = {

    x: 0,
    y: 0,

    cantando: false,

    tiempoCanto: 0

};


// ==========================================
// 18. DIBUJAR CABELLO
// ==========================================

function dibujarCabello(x, y) {

    ctx.fillStyle = "#F04B9B";

    // Cabello izquierdo

    ctx.beginPath();

    ctx.moveTo(x - 15, y - 25);

    ctx.quadraticCurveTo(
        x - 55,
        y + 5,
        x - 35,
        y + 65
    );

    ctx.quadraticCurveTo(
        x - 10,
        y + 45,
        x - 10,
        y + 5
    );

    ctx.fill();

    // Cabello derecho

    ctx.beginPath();

    ctx.moveTo(x + 12, y - 25);

    ctx.quadraticCurveTo(
        x + 45,
        y + 10,
        x + 35,
        y + 60
    );

    ctx.quadraticCurveTo(
        x + 15,
        y + 45,
        x + 12,
        y + 5
    );

    ctx.fill();

}


// ==========================================
// 19. DIBUJAR LA SIRENA
// ==========================================

function dibujarSirena() {

    // Posicion de la sirena

    sirena.x = canvas.width * 0.78;

    sirena.y = canvas.height - 145;

    let x = sirena.x;
    let y = sirena.y;

    // Movimiento al cantar

    let movimiento = sirena.cantando ?

        Math.sin(tiempo * 8) * 3 :

        Math.sin(tiempo * 2) * 1.5;


    // Dibujar roca

    dibujarRoca(
        x,
        canvas.height - 35
    );


    ctx.save();

    ctx.translate(0, movimiento);


    // COLA DE LA SIRENA

    ctx.fillStyle = "#19C5B8";

    ctx.beginPath();

    ctx.moveTo(x - 10, y + 35);

    ctx.quadraticCurveTo(
        x - 45,
        y + 65,
        x - 15,
        y + 85
    );

    ctx.quadraticCurveTo(
        x + 20,
        y + 105,
        x + 5,
        y + 125
    );

    ctx.quadraticCurveTo(
        x + 35,
        y + 110,
        x + 30,
        y + 85
    );

    ctx.quadraticCurveTo(
        x + 20,
        y + 60,
        x + 15,
        y + 35
    );

    ctx.closePath();

    ctx.fill();


    // ALETA DE LA COLA

    ctx.fillStyle = "#44E1CF";

    ctx.beginPath();

    ctx.moveTo(x + 5, y + 115);

    ctx.quadraticCurveTo(
        x - 30,
        y + 125,
        x - 35,
        y + 150
    );

    ctx.quadraticCurveTo(
        x - 5,
        y + 145,
        x + 5,
        y + 125
    );

    ctx.moveTo(x + 5, y + 115);

    ctx.quadraticCurveTo(
        x + 35,
        y + 125,
        x + 48,
        y + 145
    );

    ctx.quadraticCurveTo(
        x + 15,
        y + 145,
        x + 5,
        y + 125
    );

    ctx.fill();


    // CUERPO

    ctx.fillStyle = "#F5B99B";

    ctx.beginPath();

    ctx.ellipse(
        x,
        y + 10,
        17,
        28,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // TOP DE LA SIRENA

    ctx.fillStyle = "#A64CE0";

    ctx.beginPath();

    ctx.arc(x - 8, y + 5, 10, 0, Math.PI * 2);
    ctx.arc(x + 8, y + 5, 10, 0, Math.PI * 2);

    ctx.fill();


    // BRAZOS

    ctx.strokeStyle = "#F5B99B";

    ctx.lineWidth = 7;

    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(x - 12, y + 2);
    ctx.lineTo(x - 27, y + 30);

    ctx.moveTo(x + 12, y + 2);
    ctx.lineTo(x + 27, y + 30);

    ctx.stroke();


    // CUELLO

    ctx.fillStyle = "#F5B99B";

    ctx.fillRect(
        x - 5,
        y - 23,
        10,
        12
    );


    // CABELLO DETRAS

    dibujarCabello(x, y - 28);


    // CABEZA

    ctx.fillStyle = "#F5B99B";

    ctx.beginPath();

    ctx.arc(
        x,
        y - 30,
        23,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // CABELLO SUPERIOR

    ctx.fillStyle = "#F04B9B";

    ctx.beginPath();

    ctx.arc(
        x,
        y - 39,
        23,
        Math.PI,
        Math.PI * 2
    );

    ctx.fill();


    // OJOS

    ctx.fillStyle = "#263C59";

    ctx.beginPath();

    ctx.arc(x - 8, y - 30, 2.5, 0, Math.PI * 2);

    ctx.arc(x + 8, y - 30, 2.5, 0, Math.PI * 2);

    ctx.fill();


    // BOCA

    ctx.strokeStyle = "#A84F65";

    ctx.lineWidth = 2;

    ctx.beginPath();

    if (sirena.cantando) {

        ctx.fillStyle = "#8B3150";

        ctx.arc(
            x,
            y - 20,
            5,
            0,
            Math.PI * 2
        );

        ctx.fill();

    } else {

        ctx.moveTo(x - 4, y - 20);
        ctx.lineTo(x + 4, y - 20);

        ctx.stroke();

    }


    // ADORNO DEL CABELLO

    ctx.fillStyle = "#FFE16B";

    ctx.beginPath();

    ctx.arc(
        x + 15,
        y - 45,
        6,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // TEXTO PARA IDENTIFICAR A LA SIRENA

    ctx.fillStyle = "#FFFFFF";

    ctx.font = "bold 14px Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        "SIRENA",
        x,
        canvas.height - 5
    );

    ctx.restore();

}


// ==========================================
// 20. NOTAS MUSICALES
// ==========================================

let notasMusicales = [];


function crearNotaMusical() {

    notasMusicales.push({

        // Salen desde la boca de la sirena

        x: sirena.x,

        y: sirena.y - 165,

        velocidad: Math.random() * 1.5 + 1,

        movimiento: Math.random() * 2,

        simbolo: ["♪", "♫", "♬"][
            Math.floor(Math.random() * 3)
        ],

        color: [
            "#FFE16B",
            "#FF8FD2",
            "#A9F6FF"
        ][
            Math.floor(Math.random() * 3)
        ],

        vida: 100

    });

}


// ==========================================
// 21. ACTUALIZAR NOTAS
// ==========================================

function actualizarNotas() {

    for (
        let i = notasMusicales.length - 1;
        i >= 0;
        i--
    ) {

        let nota = notasMusicales[i];

        // Subir notas

        nota.y -= nota.velocidad;

        // Movimiento lateral

        nota.x += Math.sin(
            tiempo * 3 + nota.movimiento
        ) * 1.5;

        // Desaparecer lentamente

        nota.vida--;

        if (nota.vida <= 0) {

            notasMusicales.splice(i, 1);

        }

    }

}


// ==========================================
// 22. DIBUJAR NOTAS
// ==========================================

function dibujarNotas() {

    for (let nota of notasMusicales) {

        ctx.save();

        ctx.globalAlpha = nota.vida / 100;

        ctx.fillStyle = nota.color;

        ctx.font = "bold 30px Arial";

        ctx.textAlign = "center";

        ctx.fillText(
            nota.simbolo,
            nota.x,
            nota.y
        );

        ctx.restore();

    }

}


// ==========================================
// 23. SONIDO DE LA SIRENA
// ==========================================

// Crear audio mediante JavaScript

let audioContext = null;

let ultimaNota = 0;


// Frecuencias musicales

const melodia = [

    523.25,
    659.25,
    783.99,
    659.25,
    587.33,
    698.46

];


function reproducirCanto() {

    // Crear audio cuando el usuario interactua

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) {

            return;

        }

        audioContext = new AudioContextClass();

    }


    // Activar audio

    if (audioContext.state === "suspended") {

        audioContext.resume();

    }


    // Seleccionar nota

    let frecuencia =
        melodia[ultimaNota % melodia.length];

    ultimaNota++;


    // Crear sonido

    let oscilador = audioContext.createOscillator();

    let volumen = audioContext.createGain();


    oscilador.type = "sine";

    oscilador.frequency.value = frecuencia;


    // Aumentar y disminuir volumen

    volumen.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );

    volumen.gain.exponentialRampToValueAtTime(
        0.12,
        audioContext.currentTime + 0.05
    );

    volumen.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.45
    );


    // Conectar sonido

    oscilador.connect(volumen);

    volumen.connect(audioContext.destination);


    // Reproducir

    oscilador.start();

    oscilador.stop(
        audioContext.currentTime + 0.5
    );

}


// ==========================================
// 24. ACTIVAR EL CANTO
// ==========================================

let contadorCanto = 0;

function cantarSirena() {

    // Activar canto

    sirena.cantando = true;

    sirena.tiempoCanto = 180;

    contadorCanto = 0;


    // Crear primeras notas

    for (let i = 0; i < 5; i++) {

        crearNotaMusical();

    }


    // Reproducir primera nota

    reproducirCanto();

}


// ==========================================
// 25. INTERACCION CON EL MOUSE
// ==========================================

canvas.addEventListener("click", function(event) {

    const rect = canvas.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;

    const mouseY = event.clientY - rect.top;


    // Comprobar si se hizo clic en la sirena

    let distanciaSirena = Math.hypot(

        mouseX - sirena.x,

        mouseY - (sirena.y - 10)

    );


    if (
        distanciaSirena < 65 &&
        mouseY < sirena.y + 75
    ) {

        // La sirena canta

        cantarSirena();

    } else {

        // Crear burbujas

        for (let i = 0; i < 8; i++) {

            crearBurbuja(

                mouseX + (Math.random() * 40 - 20),

                mouseY + (Math.random() * 40 - 20)

            );

        }

    }

});


// ==========================================
// 26. DIBUJAR ESCENARIO COMPLETO
// ==========================================

function dibujarEscenario() {

    dibujarFondo();

    dibujarSuelo();

    dibujarAlgas();


    // Corales

    dibujarCoral(

        80,

        canvas.height - 30,

        "#FF8066"

    );


    dibujarCoral(

        canvas.width - 90,

        canvas.height - 30,

        "#D77AF2"

    );


    // Dibujar sirena

    dibujarSirena();

}


// ==========================================
// 27. BUCLE PRINCIPAL DE ANIMACION
// ==========================================

function animar() {

    // Tiempo de animacion

    tiempo += 0.03;


    // Dibujar escenario

    dibujarEscenario();


    // Actualizar movimientos

    actualizarPeces();

    actualizarJugador();

    actualizarBurbujas();

    actualizarNotas();


    // Si la sirena esta cantando

    if (sirena.cantando) {

        contadorCanto++;


        // Crear notas musicales

        if (contadorCanto % 15 === 0) {

            crearNotaMusical();

        }


        // Reproducir melodía

        if (contadorCanto % 30 === 0) {

            reproducirCanto();

        }


        // Disminuir tiempo de canto

        sirena.tiempoCanto--;


        // Terminar canto

        if (sirena.tiempoCanto <= 0) {

            sirena.cantando = false;

            contadorCanto = 0;

        }

    }


    // Dibujar peces del océano

    for (let pez of peces) {

        dibujarPez(

            pez.x,

            pez.y,

            pez.color,

            pez.tamano,

            pez.direccion

        );

    }


    // Dibujar pez explorador

    dibujarPez(

        jugador.x,

        jugador.y,

        jugador.color,

        1.3,

        jugador.direccion

    );


    // Dibujar burbujas

    for (let burbuja of burbujas) {

        dibujarBurbuja(burbuja);

    }


    // Dibujar notas musicales

    dibujarNotas();


    // Repetir animacion

    requestAnimationFrame(animar);

}


// ==========================================
// 28. INICIAR AQUA WORLD
// ==========================================

ajustarCanvas();

animar();
