const idades = [23, 34, 76, 12, 18, 22];
let idade_maior = 0;

for (const idade of idades) {
    if (idade >= 18) {
        idade_maior++;
    }
}
console.log(idade_maior);