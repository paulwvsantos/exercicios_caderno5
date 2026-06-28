const nomes = ["Bruno", "Carla", "Luiza", "Mario", "Alberto", "Luiz"];
let nome_a = null;

for (let i = 0; i < nomes.length; i++){
    if (nomes[i][0] === "A"){
        nome_a = nomes[i];
        break
    }
}
alert(nome_a)