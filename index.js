let catalogoPocoes = [
  { id: 1, nome: 'Poção da Sorte', efeito: 'Aumenta as chances de encontrar itens raros.' },
  { id: 2, nome: 'Poção do Voo', efeito: 'Permite levitar por até 5 minutos.' },
  { id: 3, nome: 'Poção do Sono', efeito: 'Faz qualquer criatura adormecer.' }
];

let proximoId = 4;

function criarPocao(novaPocao) {
  const pocaoComId = { ...novaPocao, id: proximoId++ };
  catalogoPocoes.push(pocaoComId);
  console.log(`Poção "${pocaoComId.nome}" foi criada e adicionada ao catálogo!`);
  return pocaoComId;
}


function listarTodasPocoes() {
  console.log('CATÁLOGO DE POÇÕES:');
  return catalogoPocoes;
}

function buscarPocaoPorId(id) {
  const pocao = catalogoPocoes.find(p => p.id === id);
  if (pocao) {
    console.log(`Encontrada a poção de ID ${id}: "${pocao.nome}"`);
    return pocao;
  }
  console.log(`Poção com ID ${id} não encontrada.`);
  return null;
}


function atualizarPocao(id, dadosAtualizados) {
  const index = catalogoPocoes.findIndex(p => p.id === id);
  if (index !== -1) {
    catalogoPocoes[index] = { ...catalogoPocoes[index], ...dadosAtualizados };
    console.log(`Poção com ID ${id} foi atualizada!`);
    return catalogoPocoes[index];
  }
  console.log(`Não foi possível atualizar. Poção com ID ${id} não existe.`);
  return null;
}


function deletarPocao(id) {
  const tamanhoInicial = catalogoPocoes.length;
  catalogoPocoes = catalogoPocoes.filter(p => p.id !== id);
  if (catalogoPocoes.length < tamanhoInicial) {
    console.log(`Poção com ID ${id} foi removida da biblioteca.`);
    return true;
  }
  console.log(`Poção com ID ${id} não encontrada para ser removida.`);
  return false;
}

console.log('BEM-VINDO À BIBLIOTECA DE POÇÕES');

console.log('\n ADICIONANDO UMA NOVA POÇÃO');
criarPocao({
  nome: 'Poção do Esquecimento',
  efeito: 'Apaga a memória de um evento recente.'
});
console.log('');

console.log(listarTodasPocoes());
console.log('');

console.log('ATUALIZANDO UMA POÇÃO');
atualizarPocao(2, {
  nome: 'Poção do Voo Aprimorada',
  efeito: 'Permite levitar por até 2 horas, controlando a velocidade.'
});
console.log(buscarPocaoPorId(2));
console.log('');

console.log('REMOVENDO UMA POÇÃO');
deletarPocao(1);
console.log('\nCATÁLOGO ATUALIZADO');
console.log(listarTodasPocoes());