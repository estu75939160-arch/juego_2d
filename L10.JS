// Obtiene el elemento canvas del HTML
var canvas = document.getElementById("myCanvas");

// Obtiene el contexto 2D para poder dibujar
var ctx = canvas.getContext("2d");

// Radio de las pelotas
var ballRadius = 10;

//==================== PRIMERA PELOTA ====================

// Posición inicial
var x = canvas.width/2;
var y = canvas.height-30;

// Velocidad en los ejes X e Y
var dx = 2;
var dy = -2;

//==================== SEGUNDA PELOTA ====================

// Posición inicial (un poco separada de la primera)
var x2 = canvas.width/2 + 60;
var y2 = canvas.height-60;

// Velocidad de la segunda pelota
var dx2 = -3;
var dy2 = -3;


//==================== BARRA ====================

// Tamaño de la barra
var paddleHeight = 10;
var paddleWidth = 75;

// Posición inicial de la barra
var paddleX = (canvas.width-paddleWidth)/2;

// Variables para controlar las flechas del teclado
var rightPressed = false;
var leftPressed = false;


//==================== LADRILLOS ====================

// Cantidad de filas y columnas
var brickRowCount = 5;
var brickColumnCount = 4;

// Tamaño de cada ladrillo
var brickWidth = 75;
var brickHeight = 20;

// Separación entre ladrillos
var brickPadding = 10;

// Distancia desde arriba e izquierda
var brickOffsetTop = 30;
var brickOffsetLeft = 30;


//==================== PUNTAJE Y VIDAS ====================

// Puntaje del jugador
var score = 0;

// Cantidad de vidas
var lives = 3;


//==================== CREACIÓN DE LADRILLOS ====================

// Arreglo donde se guardarán todos los ladrillos
var bricks = [];

// Crea todas las filas y columnas de ladrillos
for(c=0; c<brickColumnCount; c++) {
    bricks[c] = [];
    for(r=0; r<brickRowCount; r++) {

        // status = 1 significa que el ladrillo sigue existiendo
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}


//==================== EVENTOS ====================

// Detecta cuando se presiona una tecla
document.addEventListener("keydown", keyDownHandler, false);

// Detecta cuando se suelta una tecla
document.addEventListener("keyup", keyUpHandler, false);

// Permite mover la barra con el mouse
document.addEventListener("mousemove", mouseMoveHandler, false);


//==================== TECLADO ====================

// Flecha derecha e izquierda presionadas
function keyDownHandler(e) {
    if(e.keyCode == 39) {
        rightPressed = true;
    }
    else if(e.keyCode == 37) {
        leftPressed = true;
    }
}
// Cuando se sueltan las teclas
function keyUpHandler(e) {
    if(e.keyCode == 39) {
        rightPressed = false;
    }
    else if(e.keyCode == 37) {
        leftPressed = false;
    }
}


//==================== MOUSE ====================

// Hace que la barra siga el movimiento del mouse
function mouseMoveHandler(e) {

    var relativeX = e.clientX - canvas.offsetLeft;

    if(relativeX > 0 && relativeX < canvas.width) {
        paddleX = relativeX - paddleWidth/2;
    }
}


//==================== COLISIONES ====================

// Comprueba si alguna pelota golpea un ladrillo
function collisionDetection() {

    for(c=0; c<brickColumnCount; c++) {

        for(r=0; r<brickRowCount; r++) {

            var b = bricks[c][r];

            // Solo verifica los ladrillos que siguen activos
            if(b.status == 1) {

                // Primera pelota
                if(x > b.x && x < b.x+brickWidth &&
                   y > b.y && y < b.y+brickHeight) {

                    // Rebota
                    dy = -dy;

                    // Elimina el ladrillo
                    b.status = 0;

                    // Aumenta el puntaje
                    score++;

                    // Si destruye todos los ladrillos gana
                    if(score == brickRowCount*brickColumnCount) {
                        alert("YOU WIN, CONGRATS! :D");
                        document.location.reload();
                    }
                }

                // la segunda pelota
                if(x2 > b.x && x2 < b.x + brickWidth &&
                   y2 > b.y && y2 < b.y + brickHeight) {

                    // Rebota la segunda pelota
                    dy2 = -dy2;

                    // Elimina el ladrillo
                    b.status = 0;

                    // Suma un punto
                    score++;

                    // Si destruye todos los ladrillos gana
                    if(score == brickRowCount * brickColumnCount) {
                        alert("YOU WIN, CONGRATS! :D");
                        document.location.reload();
                    }
                }
            }
        }
    }
}


//funcion 1era pelota
function drawBall() {

    // Dibuja la primera pelota
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "#00ddd2";
    ctx.fill();
    ctx.closePath();
}


//funcion 2da pelota
function drawBall2() {

    // Dibuja la segunda pelota
    ctx.beginPath();
    ctx.arc(x2, y2, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "#ff22c8";
    ctx.fill();
    ctx.closePath();
}


// Dibuja la barra del jugador
function drawPaddle() {

    ctx.beginPath();
    ctx.rect(paddleX, canvas.height-paddleHeight,
             paddleWidth, paddleHeight);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.closePath();
}


// Dibuja todos los ladrillos que siguen activos
function drawBricks() {

    for(c=0; c<brickColumnCount; c++) {

        for(r=0; r<brickRowCount; r++) {

            if(bricks[c][r].status == 1) {

                var brickX = (r*(brickWidth+brickPadding))+brickOffsetLeft;
                var brickY = (c*(brickHeight+brickPadding))+brickOffsetTop;

                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);
                ctx.fillStyle = "#285f75";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}


// Muestra el puntaje en pantalla
function drawScore() {

    ctx.font = "16px Arial";
    ctx.fillStyle = "#000000";
    ctx.fillText("Score: "+score, 8, 20);
}


// Muestra las vidas restantes
function drawLives() {

    ctx.font = "16px Arial";
    ctx.fillStyle = "#000000";
    ctx.fillText("Lives: "+lives, canvas.width-65, 20);
}


//==================== BUCLE PRINCIPAL DEL JUEGO ====================

function draw() {

    // Limpia el canvas en cada fotograma
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibuja todos los elementos
    drawBricks();
    drawBall();  //1era pelota
    drawBall2();  //2da pelota
    drawPaddle();
    drawScore();
    drawLives();

    // Verifica si alguna pelota golpea un ladrillo
    collisionDetection();

    // Rebotes de la primera pelota contra paredes
    if(x + dx > canvas.width-ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }

    if(y + dy < ballRadius) {
        dy = -dy;
    }

    // Rebote con la barra o pérdida de vida
    else if(y + dy > canvas.height-ballRadius) {

        if(x > paddleX && x < paddleX + paddleWidth) {

            dy = -dy;

        } else {

            lives--;

            if(!lives) {

                alert("GAME OVER :(" );
                document.location.reload();

            } else {

                // Reinicia la primera pelota
                x = canvas.width/2;
                y = canvas.height-30;
                dx = 3;
                dy = -3;

                paddleX = (canvas.width-paddleWidth)/2;
            }
        }
    }


    //segunda pelota

    // Rebote contra paredes laterales
    if(x2 + dx2 > canvas.width-ballRadius || x2 + dx2 < ballRadius) {
        dx2 = -dx2;
    }

    // Rebote contra el techo
    if(y2 + dy2 < ballRadius) {
        dy2 = -dy2;
    }

    // Rebote con la barra o pérdida de vida
    else if(y2 + dy2 > canvas.height-ballRadius) {

        if(x2 > paddleX && x2 < paddleX + paddleWidth) {

            dy2 = -dy2;

        } else {

            lives--;

            if(!lives) {

                alert("GAME OVER :(");
                document.location.reload();

            } else {

                // Reinicia la segunda pelota
                x2 = canvas.width/2 + 60;
                y2 = canvas.height-60;
                dx2 = -3;
                dy2 = -3;
            }
        }
    }

    // Movimiento de la barra con el teclado
    if(rightPressed && paddleX < canvas.width-paddleWidth) {
        paddleX += 7;
    }
    else if(leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    // Actualiza la posición de la primera pelota
    x += dx;
    y += dy; //primera pelota

    // Actualiza la posición de la segunda pelota
    x2 += dx2;
    y2 += dy2;   //segunda pelota

    // Vuelve a ejecutar el juego para crear la animación
    requestAnimationFrame(draw);
}

// Inicia el juego
draw();