const idades = [23, 34, 76, 12, 18, 22];
let idade_maior = 0;

for (let i = 0; i < idades.length; i++) {
    if (idades[i] >= 18) {
        idade_maior++;
    }
}
console.log(idade_maior);