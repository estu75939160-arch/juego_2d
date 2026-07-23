// Obtiene el elemento canvas del documento
var canvas = document.getElementById("myCanvas");

// Obtiene el contexto 2D para dibujar en el canvas
var ctx = canvas.getContext("2d");

// Posición inicial de la pelota (centro horizontal)
var x = canvas.width / 2;
var y = canvas.height - 30;

// Velocidad de desplazamiento de la pelota
var dx = 2;
var dy = -2;

// Dibuja la pelota en la posición actual
function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();
}

// Actualiza la pantalla en cada fotograma
function draw() {

    // Borra el contenido anterior del canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibuja la pelota
    drawBall();

    // Actualiza la posición de la pelota
    x += dx;
    y += dy;
}

// Ejecuta la función draw cada 10 milisegundos para animar el juego
setInterval(draw, 10);