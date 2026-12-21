/**
 * Exercício 3: Normalizador de cadastro
 * Recebe um objeto parcial { name?, email?, age? } e retorna um NOVO objeto:
 * - name: trim + capitalize de cada palavra; se vazio/ausente -> null
 * - email: trim + lowercase; se vazio/ausente -> null
 * - age: inteiro válido; caso contrário -> null
 *
 */

function normalizeUser(input) {
    let name = null;
    let email = null;
    let age = null;

    if (input.name) {
        const palavras = String(input.name).trim().split(' ');
        const resultado = [];
        for (const palavra of palavras) {
            if (palavra !== '') {
                resultado.push(palavra[0].toUpperCase() + palavra.slice(1).toLowerCase());
            }
        }
        if (resultado.length > 0) {
            name = resultado.join(' ');
        }
    }

    if (input.email) {
        const emailLimpo = String(input.email).trim().toLowerCase();
        if (emailLimpo !== '') {
            email = emailLimpo;
        }
    }

    if (input.age !== undefined && input.age !== null && String(input.age).trim() !== '') {
        const idade = Number(input.age);
        if (Number.isInteger(idade)) {
            age = idade;
        }
    }

    return { name, email, age };
}

module.exports={normalizeUser}