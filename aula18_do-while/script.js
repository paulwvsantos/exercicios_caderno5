let opcao;

do {
    opcao = prompt(`Escolha uma opção:\n 1:Cadastrar\n 2:Listar\n 3:Remover\n 4:Sair `);
    alert(`${opcao}`);
} while (opcao !== "4");