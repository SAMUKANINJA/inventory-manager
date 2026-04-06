# ⚡ Quick Start - Inventory Manager

## 1️⃣ Instalar Dependências

```bash
npm install
```

## 2️⃣ Configurar MockAPI (IMPORTANTE!)

A URL do MockAPI está em: `src/config/api.config.ts`

**Padrão (já configurado):**
```typescript
const API_URL = 'https://69d3f8cf336103955f8fe198.mockapi.io/Inventario/Produtos';
```

Para usar uma URL diferente, edite `src/config/api.config.ts` linha 6.

## 3️⃣ Instalar e Rodar

```bash
# Instalar dependências
npm install

# Iniciar Expo
npm start

# Para Android
npm run android

# Para iOS
npm run ios

# Para Web
npm run web
```

## 4️⃣ Adicionar Dados de Teste (Opcional)

No MockAPI, clique em "Create" e adicione um produto:

```json
{
  "name": "Notebook Dell",
  "description": "Notebook 15 polegadas com Intel i7",
  "category": "Eletrônicos",
  "price": 3500.00,
  "quantity": 5
}
```

(Veja `MOCK_DATA_EXAMPLES.md` para mais exemplos)

## 5️⃣ Testar CRUD

### ✅ Create
- Clique no botão **"+"** na tela inicial
- Preencha os dados
- Clique **"Criar Produto"**

### ✅ Read
- Clique em qualquer card de produto
- Veja todos os detalhes

### ✅ Update
- Na tela de detalhes, clique **"Editar"**
- Modifique os dados
- Clique **"Atualizar"**

### ✅ Delete
- Na tela de detalhes, clique **"Excluir"**
- Confirme na caixa de diálogo

### ✅ Refresh
- Na listagem, puxe para baixo (Pull to Refresh)
- Lista atualiza com novos dados

## 📁 Estrutura do Projeto

```
inventory-manager/
├── src/
│   ├── components/     # UI components
│   ├── screens/        # App screens
│   ├── services/       # API integration
│   ├── hooks/          # React Query hooks
│   ├── types/          # TypeScript interfaces
│   ├── config/         # Configuration
│   ├── navigation/     # Routes
│   └── utils/          # Error handling
├── docs/               # Documentation
├── App.tsx             # Entry point
├── README.md           # Main documentation
└── app.json            # Expo config
```

## 🔧 Tecnologias

- **React Native** + **Expo** (Mobile)
- **TypeScript** (Type safety)
- **React Navigation** (Rotas)
- **Axios** (HTTP requests)
- **React Query** (Data management)

## ❌ Se der erro...

### "Network Error" ao iniciar
→ Verifique se a URL do MockAPI está correta em `src/config/api.config.ts`

### App não inicia
→ Delete `node_modules` e rode `npm install` novamente

### Botões não funcionam
→ Aguarde o app carregar completamente (veja o spinner)

## 📖 Documentação

Para mais detalhes, veja:

- [**README.md**](../README.md) - Documentação central
- [**ARCHITECTURE.md**](./ARCHITECTURE.md) - Padrões de código
- [**PROJECT_STRUCTURE.md**](./PROJECT_STRUCTURE.md) - Organização das pastas
- [**MOCK_DATA_EXAMPLES.md**](./MOCK_DATA_EXAMPLES.md) - Exemplos de dados

## 🎯 Próximos Passos

Quando estiver funcionando:

1. Adicione mais campos (ex: imagem do produto)
2. Implemente filtros e busca
3. Adicione paginação
4. Autenticação com login
5. Sincronização offline

## ✨ Pronto?

Se o app abriu no Expo Go e viu os produtos → **Sucesso! 🎉**

Agora é só testar e explorar!
