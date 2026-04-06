#!/usr/bin/env node

const axios = require('axios');

// URL do MockAPI (igual ao configurado em src/services/api.ts)
const API_URL = 'https://69d3f8cf336103955f8fe198.mockapi.io/Inventario/Produtos';

// Categorias para variar
const categorias = [
  'Eletrônicos',
  'Periféricos',
  'Computadores',
  'Monitores',
  'Armazenamento',
  'Componentes',
  'Áudio',
  'Acessórios',
];

// Nomes de produtos
const produtosBase = [
  'Notebook',
  'Monitor',
  'Mouse',
  'Teclado',
  'Webcam',
  'Headset',
  'Mousepad',
  'Hub USB',
  'Cabo HDMI',
  'Cabo USB',
];

// Marcas
const marcas = [
  'Dell',
  'HP',
  'Lenovo',
  'Asus',
  'Samsung',
  'LG',
  'Logitech',
  'Razer',
  'Corsair',
  'Kingston',
];

// Gerar produtos aleatórios
function gerarProdutos(quantidade = 50) {
  const produtos = [];

  for (let i = 1; i <= quantidade; i++) {
    const marca = marcas[Math.floor(Math.random() * marcas.length)];
    const produtoBase = produtosBase[Math.floor(Math.random() * produtosBase.length)];
    const categoria = categorias[Math.floor(Math.random() * categorias.length)];

    const produto = {
      name: `${marca} ${produtoBase} ${i}`,
      categoria: categoria,
      preco: Math.round((Math.random() * 5000 + 100) * 100) / 100, // Entre 100 e 5100
      quantidade: Math.floor(Math.random() * 50), // Entre 0 e 50 unidades
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    produtos.push(produto);
  }

  return produtos;
}

// Cadastrar produtos
async function cadastrarProdutos() {
  try {
    console.log('🚀 Iniciando cadastro de 50 produtos...\n');

    const produtos = gerarProdutos(50);
    let sucesso = 0;
    let erro = 0;

    for (let i = 0; i < produtos.length; i++) {
      try {
        const response = await axios.post(API_URL, produtos[i]);
        sucesso++;
        process.stdout.write(`\r✅ Cadastrados: ${sucesso} | Erros: ${erro}`);
      } catch (err) {
        erro++;
        process.stdout.write(`\r✅ Cadastrados: ${sucesso} | ❌ Erros: ${erro}`);
      }
    }

    console.log('\n\n📊 Resultado Final:');
    console.log(`✅ Sucesso: ${sucesso}/50`);
    console.log(`❌ Erros: ${erro}/50`);
    console.log('\n🎉 Dados de teste criados com sucesso!');
    console.log(`🔗 Acesse: ${API_URL}`);
  } catch (error) {
    console.error('❌ Erro ao cadastrar produtos:', error.message);
    process.exit(1);
  }
}

// Executar
cadastrarProdutos();
