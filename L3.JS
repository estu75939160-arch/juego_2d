
// Obtiene el elemento canvas del documento
var canvas = document.getElementById("myCanvas");

// Obtiene el contexto 2D para dibujar en el canvas
var ctx = canvas.getContext("2d");

// Define el radio de la pelota
var ballRadius = 10;

// Posición inicial de la pelota
var x = canvas.width / 2;
var y = canvas.height - 30;

// Velocidad de desplazamiento de la pelota
var dx = 2;
var dy = -2;

// Dibuja la pelota en la posición actual
function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();
}

// Actualiza la pantalla del juego
function draw() {

    // Borra el contenido anterior del canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibuja la pelota
    drawBall();

    // Cambia la dirección al chocar con los bordes izquierdo o derecho
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }

    // Cambia la dirección al chocar con los bordes superior o inferior
    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) {
        dy = -dy;
    }

    // Actualiza la posición de la pelota
    x += dx;
    y += dy;
}

// Ejecuta la animación del juego cada 10 milisegundos
setInterval(draw, 10);