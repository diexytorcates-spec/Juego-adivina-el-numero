// 1. Seleccionar elementos del DOM (Document Object Model)
// Aquí "agarramos" los elementos HTML por su ID para poder manipularlos con JavaScript
const guessField = document.getElementById('guessField'); // Campo de texto para el número
const checkButton = document.getElementById('checkButton'); // Botón "Comprobar"
const message = document.getElementById('message'); // Párrafo para mostrar mensajes
const attemptsCount = document.getElementById('attemptsCount'); // Contador de intentos
const resetButton = document.getElementById('resetButton'); // Botón "Jugar de Nuevo"

// 2. Variables del juego
let secretNumber = Math.floor(Math.random() * 100) + 1; // Genera un número aleatorio entre 1 y 100
let attempts = 0; // Contador de intentos
let gameOver = false; // Bandera para saber si el juego ha terminado

// Función principal para comprobar la suposición del jugador
function checkGuess() {
    if (gameOver) { // Si el juego ya terminó, no hacemos nada
        return;
    }

    const userGuess = Number(guessField.value); // Obtenemos el valor del input y lo convertimos a número

    // Validar si el usuario introdujo un número válido
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = 'Por favor, introduce un número válido entre 1 y 100.';
        return; // Salimos de la función si el número no es válido
    }

    attempts++; // Incrementamos el número de intentos
    attemptsCount.textContent = attempts; // Actualizamos el contador en la pantalla

    // Comprobar la suposición
    if (userGuess === secretNumber) {
        message.textContent = `¡Felicidades! ¡Adivinaste el número ${secretNumber} en ${attempts} intentos!`;
        message.style.color = 'lightgreen'; // Cambiamos el color del mensaje a verde
        gameOver = true; // El juego ha terminado
        checkButton.disabled = true; // Desactivamos el botón de comprobar
        resetButton.classList.remove('hidden'); // Mostramos el botón de reiniciar
    } else if (userGuess < secretNumber) {
        message.textContent = 'Demasiado bajo. ¡Intenta de nuevo!';
        message.style.color = 'orange'; // Cambiamos el color del mensaje
    } else { // userGuess > secretNumber
        message.textContent = 'Demasiado alto. ¡Intenta de nuevo!';
        message.style.color = 'red'; // Cambiamos el color del mensaje
    }

    guessField.value = ''; // Limpiamos el campo de texto para la siguiente suposición
    guessField.focus(); // Ponemos el foco en el campo para que el usuario pueda escribir directamente
}

// Función para reiniciar el juego
function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1; // Generamos un nuevo número secreto
    attempts = 0; // Reseteamos los intentos
    attemptsCount.textContent = attempts; // Actualizamos el contador
    message.textContent = ''; // Limpiamos el mensaje
    message.style.color = '#e0e0e0'; // Volvemos el color del mensaje a su estado original
    guessField.value = ''; // Limpiamos el campo de texto
    checkButton.disabled = false; // Habilitamos el botón de comprobar
    resetButton.classList.add('hidden'); // Ocultamos el botón de reiniciar
    gameOver = false; // El juego no ha terminado
    guessField.focus(); // Ponemos el foco en el campo de entrada
}

// 4. Añadir "escuchadores de eventos" a los botones
// Esto hace que, cuando se haga clic en un botón, se ejecute una función
checkButton.addEventListener('click', checkGuess); // Cuando clic en "Comprobar", llama a checkGuess
resetButton.addEventListener('click', resetGame); // Cuando clic en "Jugar de Nuevo", llama a resetGame

// Para que el juego sea más cómodo, permitimos que el usuario presione Enter
guessField.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

// Al cargar la página, ponemos el foco en el campo de texto
window.onload = function() {
    guessField.focus();
};