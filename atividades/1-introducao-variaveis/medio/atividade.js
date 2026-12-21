/**
 * Exercício 2 : Conversor de temperaturas
 * Implemente as funções abaixo retornando number com 2 casas decimais.
 * Entrada pode ser string ou number; se inválida, lance TypeError.
 */

/**
 * Converte Fahrenheit -> Celsius
 * Fórmula: C = (F - 32) * 5/9
 */

function toCelsius(f) {
    const fahrenheit = Number(f);
    if (Number.isNaN(fahrenheit)) {
        throw new TypeError('Este valor é inválido!');
    }
    const celsius = ((fahrenheit - 32) * 5) / 9;
    return Number(celsius.toFixed(2));
}

/**
 * Converte Celsius -> Fahrenheit
 * Fórmula: F = C * 9/5 + 32
 */
function toFahrenheit(c) {
    const celsius = Number(c);
    if (Number.isNaN(celsius)) {
        throw new TypeError('Este valor inválido!');
    } 
    const fahrenheit = (celsius * 9) / 5 + 32;
    return Number(fahrenheit.toFixed(2));
}

module.exports={toCelsius, toFahrenheit};