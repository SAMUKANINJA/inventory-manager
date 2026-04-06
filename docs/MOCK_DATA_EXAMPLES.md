# Exemplos de Dados para o MockAPI

Quando você criar o recurso `products` no MockAPI, pode usar estes dados de exemplo para testes.

## Como Adicionar Dados ao MockAPI

1. Acesse seu projeto no [mockapi.io](https://mockapi.io)
2. Clique no recurso `products`
3. Clique em "Create" ou use a interface web para adicionar produtos
4. Cole um dos exemplos abaixo

## Exemplo 1: Notebook Dell

```json
{
  "id": "1",
  "name": "Notebook Dell Inspiron 15",
  "description": "Notebook 15 polegadas com processador Intel Core i7, 16GB RAM, 512GB SSD",
  "category": "Eletrônicos",
  "price": 3500.00,
  "quantity": 5,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

## Exemplo 2: Mouse Logitech

```json
{
  "id": "2",
  "name": "Mouse Logitech MX Master 3S",
  "description": "Mouse wireless de alta precisão com 8K DPI customizável",
  "category": "Periféricos",
  "price": 450.00,
  "quantity": 12,
  "createdAt": "2024-01-14T14:20:00Z",
  "updatedAt": "2024-01-14T14:20:00Z"
}
```

## Exemplo 3: Teclado Mecânico

```json
{
  "id": "3",
  "name": "Teclado Mecânico RGB",
  "description": "Teclado gaming com switches mecânicos, iluminação RGB programável",
  "category": "Periféricos",
  "price": 650.00,
  "quantity": 0,
  "createdAt": "2024-01-10T09:15:00Z",
  "updatedAt": "2024-01-14T16:45:00Z"
}
```

## Exemplo 4: Monitor LG 4K

```json
{
  "id": "4",
  "name": "Monitor LG UltraWide 34\"",
  "description": "Monitor ultralargo 34 polegadas, resolução 3440x1440, painel IPS",
  "category": "Monitores",
  "price": 2800.00,
  "quantity": 3,
  "createdAt": "2024-01-05T11:00:00Z",
  "updatedAt": "2024-01-12T13:30:00Z"
}
```

## Exemplo 5: Webcam HD

```json
{
  "id": "5",
  "name": "Webcam Logitech C920 HD",
  "description": "Webcam Full HD com autofoco, microfone integrado, correção de luz automática",
  "category": "Periféricos",
  "price": 350.00,
  "quantity": 8,
  "createdAt": "2024-01-08T15:45:00Z",
  "updatedAt": "2024-01-13T10:20:00Z"
}
```

## Exemplo 6: SSD Externo

```json
{
  "id": "6",
  "name": "SSD Externo Samsung T5 1TB",
  "description": "SSD portátil 1TB com USB 3.1, velocidade até 550MB/s",
  "category": "Armazenamento",
  "price": 1200.00,
  "quantity": 15,
  "createdAt": "2024-01-03T08:30:00Z",
  "updatedAt": "2024-01-14T09:15:00Z"
}
```

## Exemplo 7: Fonte ATX

```json
{
  "id": "7",
  "name": "Fonte Corsair RM750x 750W",
  "description": "Fonte modular 750W, certificação 80+ Gold, ventilador silencioso",
  "category": "Componentes",
  "price": 800.00,
  "quantity": 6,
  "createdAt": "2024-01-02T12:00:00Z",
  "updatedAt": "2024-01-11T14:50:00Z"
}
```

## Exemplo 8: Fone Bluetooth

```json
{
  "id": "8",
  "name": "Fone Bluetooth Sony WH-1000XM5",
  "description": "Fone over-ear com cancelamento de ruído ativo, bateria 30 horas",
  "category": "Áudio",
  "price": 2500.00,
  "quantity": 0,
  "createdAt": "2024-01-01T10:00:00Z",
  "updatedAt": "2024-01-12T16:30:00Z"
}
```

## Bulk Insert (Para adicionar múltiplos de uma vez)

Se o MockAPI permitir, você pode fazer um POST com array:

```json
[
  {
    "name": "Notebook Dell Inspiron 15",
    "description": "Notebook 15 polegadas com processador Intel Core i7",
    "category": "Eletrônicos",
    "price": 3500.00,
    "quantity": 5
  },
  {
    "name": "Mouse Logitech MX Master 3S",
    "description": "Mouse wireless de alta precisão",
    "category": "Periféricos",
    "price": 450.00,
    "quantity": 12
  },
  {
    "name": "Teclado Mecânico RGB",
    "description": "Teclado gaming com switches mecânicos",
    "category": "Periféricos",
    "price": 650.00,
    "quantity": 0
  }
]
```

## Testando com cURL

Se preferir adicionar dados via terminal:

```bash
# Criar um produto
curl -X POST https://mockapi.io/api/[SEU-ID]/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook Dell",
    "description": "Notebook potente",
    "category": "Eletrônicos",
    "price": 3500.00,
    "quantity": 5
  }'

# Listar todos os produtos
curl https://mockapi.io/api/[SEU-ID]/products

# Obter um produto específico
curl https://mockapi.io/api/[SEU-ID]/products/1

# Atualizar um produto
curl -X PUT https://mockapi.io/api/[SEU-ID]/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook Dell Atualizado",
    "quantity": 10
  }'

# Deletar um produto
curl -X DELETE https://mockapi.io/api/[SEU-ID]/products/1
```

**Dica**: Substitua `[SEU-ID]` pelo seu ID do MockAPI (número único fornecido na criação do projeto).


