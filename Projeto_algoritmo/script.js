// Nome: Arthur Borba
// Disciplina: Algoritmo e programação

const readline = require('readline-sync'); 

const Taxa_Convenio = 0.15; 

console.log("--- Bem-Vindo à FARMÁCIA DIGITAL ---");

let Categorias_Iniciais = ["Medicamentos", "Higiene", "Beleza"];
console.log("Categorias atendidas hoje:");
for (let i = 0; i < Categorias_Iniciais.length; i++) {
    console.log(`- ${Categorias_Iniciais[i]}`);
}

let Continuar = "s";
let Total_Compra = 0;

while (Continuar.toLowerCase() === "s") {
    console.log("\n--- Novo Item ---");
    let Nome_Produto = readline.question("Nome do produto: ");
    let Preco = parseFloat(readline.question("Preco: "));
    
    console.log("Categorias: 1-Medicamento | 2-Higiene | 3-Beleza");
    let Categoria = parseInt(readline.question("Escolha o numero da categoria: "));

    switch (Categoria) {
        case 1:
            console.log(`> ${Nome_Produto} adicionado como Medicamento.`);
            break;
        case 2:
            console.log(`> ${Nome_Produto} adicionado como Higiene.`);
            break;
        case 3:
            console.log(`> ${Nome_Produto} adicionado como Beleza.`);
            break;
        default:
            console.log("> Categoria invalida, mas o item foi somado.");
    }

    Total_Compra += Preco;
    Continuar = readline.question("Deseja adicionar outro produto? (s/n): ");
}

console.log("\n--- Finalizando Venda ---");
let idade = parseInt(readline.question("Qual a idade do cliente? "));

if (idade >= 60) {
    console.log("Aplicando 20% de desconto para idosos.");
    Total_Compra *= 0.80;
} else if (Total_Compra > 100) {
    console.log(`Aplicando ${TAXA_CONVENIO * 100}% de desconto de convenio.`);
    Total_Compra -= (total_Compra * Taxa_Convenio);
} else {
    console.log("Sem descontos adicionais.");
}

console.log("------------------------------------");
console.log(`TOTAL FINAL: R$ ${Total_Compra.toFixed(2)}`);
console.log("------------------------------------");