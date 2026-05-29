// Variables globales
let pantalla = document.getElementById('pantalla');
let numeroActual = '0';
let numeroAnterior = '';
let operacion = null;
let resultadoCalculado = false;

// ===== Botones de números =====
const botonesNumeros = document.querySelectorAll('.boton-numero');
botonesNumeros.forEach(boton => {
    boton.addEventListener('click', function() {
        agregarNumero(this.getAttribute('data-numero'));
    });
});

// ===== Botones de operaciones =====
document.getElementById('btnSumar').addEventListener('click', () => seleccionarOperacion('+'));
document.getElementById('btnRestar').addEventListener('click', () => seleccionarOperacion('-'));
document.getElementById('btnMultiplicar').addEventListener('click', () => seleccionarOperacion('*'));
document.getElementById('btnDividir').addEventListener('click', () => seleccionarOperacion('/'));

// ===== Botón de resultado =====
document.getElementById('btnResultado').addEventListener('click', calcularResultado);

// ===== Botón de limpiar =====
document.getElementById('btnLimpiar').addEventListener('click', limpiar);

// ===== FUNCIONES =====

/**
 * Agrega un número a la pantalla
 */
function agregarNumero(numero) {
    // Si ya se calculó un resultado, reiniciar
    if (resultadoCalculado) {
        numeroActual = numero;
        resultadoCalculado = false;
    } else {
        // Evitar múltiples puntos decimales
        if (numero === '.' && numeroActual.includes('.')) {
            return;
        }
        // Si es el primer número, reemplazar el 0
        if (numeroActual === '0' && numero !== '.') {
            numeroActual = numero;
        } else {
            numeroActual += numero;
        }
    }
    actualizarPantalla();
}

/**
 * Selecciona una operación matemática
 */
function seleccionarOperacion(op) {
    // Si ya hay una operación en espera, calcular primero
    if (operacion !== null && !resultadoCalculado) {
        calcularResultado();
    }

    operacion = op;
    numeroAnterior = numeroActual;
    numeroActual = '0';
    resultadoCalculado = false;
    actualizarPantalla();
}

/**
 * Calcula el resultado de la operación
 */
function calcularResultado() {
    if (operacion === null || numeroAnterior === '') {
        return;
    }

    let resultado;
    const num1 = parseFloat(numeroAnterior);
    const num2 = parseFloat(numeroActual);

    switch (operacion) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                alert('No se puede dividir por cero');
                limpiar();
                return;
            }
            resultado = num1 / num2;
            break;
        default:
            return;
    }

    // Limitar decimales a 10 dígitos
    numeroActual = Math.round(resultado * 10000000000) / 10000000000;
    operacion = null;
    numeroAnterior = '';
    resultadoCalculado = true;
    actualizarPantalla();
}

/**
 * Limpia la calculadora
 */
function limpiar() {
    numeroActual = '0';
    numeroAnterior = '';
    operacion = null;
    resultadoCalculado = false;
    actualizarPantalla();
}

/**
 * Actualiza el contenido de la pantalla
 */
function actualizarPantalla() {
    pantalla.textContent = numeroActual;
}