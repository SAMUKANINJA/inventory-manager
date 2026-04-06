# 🏗️ Arquitetura do Projeto

Este documento descreve a arquitetura e padrões de código utilizados no Inventory Manager.

## Princípios de Design

1. **Separação de Responsabilidades**: Cada camada tem uma responsabilidade clara
2. **Reutilização**: Componentes e hooks são genéricos e reutilizáveis
3. **Type Safety**: TypeScript em todo o projeto
4. **Clean Code**: Nomes descritivos, funções pequenas, sem duplicação
5. **Testabilidade**: Fácil de testar em isolamento

## Camadas da Aplicação

```
┌─────────────────────────────────┐
│      NAVIGATION LAYER           │
│    (RootNavigator.tsx)          │
├─────────────────────────────────┤
│      PRESENTATION LAYER         │
│  Screens + Components           │
├─────────────────────────────────┤
│      BUSINESS LOGIC LAYER       │
│    Custom Hooks (useProducts)   │
├─────────────────────────────────┤
│      DATA LAYER                 │
│    Services (api.ts)            │
├─────────────────────────────────┤
│      API                        │
│   MockAPI.io                    │
└─────────────────────────────────┘
```

## Fluxo de Dados

```
API (MockAPI.io)
    ↓
Services (productService)
    ↓
Hooks (useProducts - React Query)
    ↓
Screens (ProductsListScreen, etc)
    ↓
Components (Card, Button, Input)
    ↓
User Interface
```

## Pastas e Responsabilidades

### `/src/types`
**Responsabilidade**: Definir interfaces e tipos TypeScript

```typescript
// Tipos de domínio
- Product: Representa um produto na aplicação
- ProductFormData: Dados do formulário

// Tipos de navegação
- RootStackParamList: Parâmetros das rotas

// Tipos de validação
- ValidationErrors: Erros de formulário
```

**Quando adicionar**:
- Novos tipos de dados
- Novos parâmetros de rota
- Novos tipos de erro/resposta

### `/src/services`
**Responsabilidade**: Comunicação com APIs externas

```typescript
// productService fornece:
- getProducts()
- getProductById(id)
- createProduct(data)
- updateProduct(id, data)
- deleteProduct(id)
```

**Padrões**:
- Um serviço por entidade
- Métodos são assíncronos
- Tratamento de erros consistente
- Transformação de dados antes de enviar

**Quando adicionar**:
- Nova integração com API
- Nova entidade de negócio
- Novo método CRUD

### `/src/hooks`
**Responsabilidade**: Lógica reutilizável com React Query

```typescript
// Queries (leitura)
- useProducts(): busca todos
- useProductById(id): busca um

// Mutations (escrita)
- useCreateProduct()
- useUpdateProduct()
- useDeleteProduct()
```

**Padrões**:
- Um hook por operação
- Invalidação automática de cache
- Retry e configuração centralizada
- Tipagem completa

**Quando adicionar**:
- Nova operação de dados
- Necessidade de cache/sincronização
- Operação compartilhada entre componentes

### `/src/components`
**Responsabilidade**: Componentes UI reutilizáveis

```typescript
- Input: Campo de texto com label e validação
- Button: Botão com variantes (primary, secondary, danger)
- Card: Card de produto com informações
```

**Padrões**:
- Props fortemente tipadas
- Estilos locais com StyleSheet
- Sem lógica de negócio
- Documentadas com JSDoc

**Quando criar**:
- Componente usado em 2+ lugares
- Componente com lógica visual complexa
- Componente reutilizável em diferentes contextos

### `/src/screens`
**Responsabilidade**: Telas da aplicação

```typescript
- ProductsListScreen: Listagem com Pull to Refresh
- ProductDetailsScreen: Detalhes completos
- ProductFormScreen: Criar/editar (reutilizável)
```

**Padrões**:
- Screen = uma rota
- Integra hooks e componentes
- Gerencia estado local (forms, loading)
- Responde a eventos de navegação

**Quando criar**:
- Nova tela/rota na aplicação
- Nova "página" lógica

### `/src/navigation`
**Responsabilidade**: Configuração de navegação

```typescript
- RootNavigator: Define stack de rotas
- Opções de headers
- Parâmetros de rotas tipados
```

## Fluxo de Adicionar Nova Feature

### 1. Criar um novo recurso (ex: Categorias)

**Passo 1: Tipos** (`/src/types/index.ts`)
```typescript
export interface Category {
  id: string;
  name: string;
  description: string;
}

export type RootStackParamList = {
  // ... existing
  CategoriesList: undefined;
  CategoryDetails: { categoryId: string };
};
```

**Passo 2: Serviço** (`/src/services/categories.ts`)
```typescript
export const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    const response = await api.get('/categories');
    return response.data;
  },
  // ... outros métodos
};
```

**Passo 3: Hooks** (`/src/hooks/useCategories.ts`)
```typescript
export const useCategories = () => {
  return useQuery<Category[]>('categories', 
    () => categoryService.getCategories()
  );
};
```

**Passo 4: Componente** (se necessário) (`/src/components/CategoryCard.tsx`)
```typescript
interface CategoryCardProps {
  category: Category;
  onPress: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onPress,
}) => {
  // ... implementação
};
```

**Passo 5: Screen** (`/src/screens/CategoriesListScreen.tsx`)
```typescript
export const CategoriesListScreen: React.FC<CategoriesListScreenProps> = ({
  navigation,
}) => {
  const { data: categories } = useCategories();
  
  return (
    // ... UI usando CategoryCard
  );
};
```

**Passo 6: Navegação** (`/src/navigation/RootNavigator.tsx`)
```typescript
<Stack.Screen
  name="CategoriesList"
  component={CategoriesListScreen}
  options={{ title: 'Categorias' }}
/>
```

## Padrões Comuns

### Componente Reutilizável
```typescript
interface MyComponentProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return <View>{/* ... */}</View>;
};

const styles = StyleSheet.create({
  // ... estilos
});
```

### Custom Hook com React Query
```typescript
export const useMyData = (id?: string) => {
  return useQuery<Data, Error>(
    ['myData', id],
    () => {
      if (!id) throw new Error('ID required');
      return myService.getData(id);
    },
    {
      enabled: !!id,
      staleTime: 5 * 60 * 1000,
    }
  );
};
```

### Screen com Formulário
```typescript
export const MyFormScreen: React.FC<Props> = ({ navigation, route }) => {
  const [formData, setFormData] = useState<MyFormData>({});
  const [errors, setErrors] = useState<ValidationErrors>({});
  
  const mutation = useMyMutation();
  
  const validate = (): boolean => {
    // ... validação
    return Object.keys(errors).length === 0;
  };
  
  const handleSubmit = async () => {
    if (!validate()) return;
    
    try {
      await mutation.mutateAsync(formData);
      navigation.goBack();
    } catch (error) {
      // ... tratamento de erro
    }
  };
  
  return (
    // ... formulário
  );
};
```

## State Management

### Query State (Read)
- **Handled by**: React Query (useProducts, etc)
- **Cache**: 5 minutos
- **Invalidation**: Automática após mutations

### Mutation State (Write)
- **Handled by**: React Query mutations
- **Loading**: Tracked automatically
- **Error**: Displayed to user

### Local State (UI)
- **Handled by**: useState
- **Used for**: Form data, toggle states
- **Example**: ProductFormScreen

## Dicas de Manutenção

1. **Sempre use tipos**: Nunca use `any`
2. **Componentes simples**: Se crescer muito, divida em subcomponentes
3. **Hooks genéricos**: Reutilize lógica comum em hooks
4. **Nomes claros**: `useProducts` é melhor que `useData`
5. **Documentar APIs**: Adicione comentários em serviços públicos
6. **Testar validação**: Validações são críticas em formulários

## Performance

- React Query cuida do cache automático
- Memoização é feita pelo React Query por padrão
- Lazy loading não é necessário (lista pequena)
- Images otimizadas no card

## Segurança

- Nunca armazene tokens em AsyncStorage sem encriptação
- Valide sempre no cliente (e no servidor)
- Sanitize inputs em formulários
- Use HTTPS sempre em produção

