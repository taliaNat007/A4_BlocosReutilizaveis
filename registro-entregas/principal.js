const Blockchain = require('./blockchain');

// Cria o registro de entregas.
const registro = new Blockchain();

// Recebe um array de blocos e apresenta seus dados.
function imprimirCadeia(cadeia) {
    console.log('\n========== REGISTRO DE ENTREGAS ==========\n');

    for (const bloco of cadeia) {
        console.log(`Índice: ${bloco.indice}`);
        console.log(`Dados: ${bloco.dados}`);
        console.log(`Hash: ${bloco.hash.slice(0, 10)}...`);
        console.log(`Hash anterior: ${bloco.hashAnterior.slice(0, 10)}...`);
        console.log('------------------------------------------');
    }
}

// Cadastro de pelo menos três entregas.
registro.adicionar('Entrega E-001 para Ji-Paraná: em rota');
registro.adicionar('Entrega E-002 para Porto Velho: entregue');
registro.adicionar('Entrega E-003 para Cacoal: em separação');

// Exibe a cadeia e verifica sua integridade.
imprimirCadeia(registro.cadeia);
console.log('\nA cadeia é válida?', registro.ehValida());

// Tenta cadastrar dados inválidos sem interromper o programa.
console.log('\n========== TESTE DE DADOS INVÁLIDOS ==========');

try {
    registro.adicionar('Oi');
} catch (erro) {
    console.log('Erro ao cadastrar entrega:', erro.message);
}

console.log('Quantidade de blocos:', registro.cadeia.length);

// Altera os dados de um bloco antigo para simular adulteração.
console.log('\n========== TESTE DE ADULTERAÇÃO ==========');
registro.cadeia[1].dados = 'Entrega E-001 adulterada';

imprimirCadeia(registro.cadeia);
console.log('\nA cadeia continua válida?', registro.ehValida());
