// Archivo principal ES6
// Diferentes estilos de importacion

// Importacion por defecto (sin llaves)
import CalculadoraAvanzada from './calculadora.js';

// Importacion nombrada (con llaves)
import {
    sumar,
    restar,
    multiplicar,
    dividir,
    version
} from './calculadora.js';

// Importacion con alias
import {
    longitud,
    celsiusAFahrenheit,
    celsiusAKelvin,
    UNIDADES_LONGITUD
} from './conversor.js';

// Importacion de todo el modulo como objeto
import * as conversorCompleto from './conversor.js';

console.log("PRUEBA DE MODULOS ES6 EN NODE.JS\n");
console.log("=".repeat(50));

// Usar importaciones nombradas
console.log("CALCULADORA BASICA:");
console.log(`15 + 7 = ${sumar(15, 7)}`);
console.log(`25 - 13 = ${restar(25, 13)}`);
console.log(`8 * 9 = ${multiplicar(8, 9)}`);
console.log(`100 / 4 = ${dividir(100, 4)}`);

console.log("\n" + "=".repeat(50));

// Usar exportacion por defecto
console.log("CALCULADORA AVANZADA:");
console.log(`2^10 = ${CalculadoraAvanzada.potencia(2, 10)}`);
console.log(`raiz(144) = ${CalculadoraAvanzada.raiz(144)}`);
console.log(`20% de 500 = ${CalculadoraAvanzada.porcentaje(500, 20)}`);

console.log("\n" + "=".repeat(50));

// Usar conversor con importaciones directas
console.log("CONVERSOR (importaciones directas):");
console.log(`1.5 km a m = ${longitud(1.5, 'km', 'm')} m`);
console.log(`36 C a F = ${celsiusAFahrenheit(36)} F`);
console.log(`100 C a K = ${celsiusAKelvin(100)} K`);

console.log("\n" + "=".repeat(50));

// Usar conversor con importacion namespace
console.log("CONVERSOR (importacion namespace):");
console.log(`3 yardas a m = ${conversorCompleto.longitud(3, 'yarda', 'm')} m`);
console.log(`6 pies a cm = ${conversorCompleto.longitud(6, 'pie', 'cm')} cm`);
console.log(`68 F a C = ${conversorCompleto.fahrenheitACelsius(68)} C`);

console.log("\n" + "=".repeat(50));

// Mostrar metadatos
console.log("INFO DE MODULOS:");
console.log(`Version calculadora: ${version}`);
console.log(`Unidades disponibles: ${UNIDADES_LONGITUD.join(', ')}`);

// Importacion dinamica (ES2020+)
console.log("\n" + "=".repeat(50));
console.log("IMPORTACION DINAMICA:");

const importarModulo = async (nombre) => {
    try {
        const modulo = await import(`./${nombre}.js`);
        console.log(`Modulo '${nombre}' cargado dinamicamente`);
        console.log(`   Exportaciones: ${Object.keys(modulo).join(', ')}`);
    } catch (error) {
        console.error(`Error al cargar '${nombre}': ${error.message}`);
    }
};

await importarModulo('calculadora');
await importarModulo('conversor');
