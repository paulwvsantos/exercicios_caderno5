let n1 = parseInt(prompt("Digite um número de um a dez:"));
let n2 = 1;

while (n2 !== 11) {
    let r = n1 * n2
    console.log(`${n1} X ${n2} = ${r}`);
    n2 += 1;
}