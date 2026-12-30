# Aroma — Cafés Especiais

Aroma é uma loja virtual fictícia de café desenvolvida como solução para o desafio técnico de Desenvolvedor front-end júnior.

O projeto tem como objetivo demonstrar habilidades de desenvolvimento, responsividade, experiência do usuário, validação de formulários, organização de código e gerenciamento dos estados de um fluxo de pagamento.

## Funcionalidades

- Catálogo de cafés especiais.
- Seleção de produtos e navegação para o checkout.
- Formulário com validação de nome, e-mail e quantidade.
- Cálculo dinâmico do valor do pedido.
- Simulação de pagamento via Pix.
- Feedback visual de carregamento, pendência, sucesso simulado, recusa, falha e cancelamento.
- Bloqueio da navegação interna durante o processamento.
- Interface responsiva para dispositivos móveis e desktops.
- Testes automatizados.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS | Estilização e responsividade |
| React Router | Gerenciamento de rotas |
| React Hook Form | Gerenciamento de formulários |
| Zod | Validação de dados |
| Lucide React | Ícones |
| Vitest | Testes automatizados |
| React Testing Library | Testes de componentes |
| ESLint | Qualidade e padronização do código |

## Como executar o projeto

### Pré-requisitos

- Node.js em uma versão compatível com o Vite.
- npm.
- Git.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/HatayamaYasmim/aroma.git
cd aroma
```

Instale as dependências:

```bash
npm ci
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Acesse:

```text
http://localhost:5173
```

### Variáveis de ambiente

O projeto utiliza uma implementação mock local para o fluxo de pagamento. Portanto, não exige configuração de variáveis de ambiente, chaves de API ou credenciais privadas.

O arquivo `.env.example` documenta essa característica.

### Limitação de acesso ao ambiente de testes

Durante a tentativa de integração com a gateway Juntos Se Faz, foi realizado o cadastro na plataforma. Entretanto, após o cadastro, foi apresentada uma solicitação de pagamento via Pix para prosseguir com o acesso.

Optei por não realizar pagamentos financeiros durante o processo seletivo.

Diante dessa limitação, implementei um serviço mock local, inspirado nos contratos documentados pela gateway, com o objetivo de demonstrar a experiência do checkout e o gerenciamento dos diferentes estados de pagamento.

A camada de pagamento possui responsabilidades separadas da interface, permitindo sua futura adaptação para uma integração oficial, mediante disponibilidade de um recurso autorizado para utilização no navegador.

**Importante:** não existe comunicação efetiva com a API da Juntos Se Faz nesta implementação. Todos os resultados são simulados, nenhuma transação financeira é realizada e nenhum código Pix pagável é gerado.

Não houve cobrança efetivamente paga durante o desenvolvimento.

## Arquitetura

A aplicação foi desenvolvida utilizando uma arquitetura modular, com separação de responsabilidades por funcionalidade.

```text
src/
├── assets/
├── components/
├── features/
│   ├── catalog/
│   ├── checkout/
│   └── payment/
├── pages/
├── test/
├── utils/
├── App.tsx
├── index.css
└── main.tsx
```

- `components`: componentes compartilhados da interface.
- `features/catalog`: dados e componentes relacionados aos produtos.
- `features/checkout`: formulário e regras de validação.
- `features/payment`: contratos, serviço mock e feedback de pagamento.
- `pages`: páginas da aplicação.
- `utils`: funções auxiliares.
- `test`: configuração dos testes automatizados.

Os valores monetários dos produtos são armazenados em centavos, utilizando números inteiros para reduzir problemas de precisão durante os cálculos.

## Fluxo de pagamento

### Gateway de referência: Juntos Se Faz

A implementação foi desenvolvida com base nos contratos e estados de pagamento apresentados na documentação oficial.

O fluxo funciona da seguinte maneira:

1. A pessoa usuária seleciona um produto.
2. Preenche os dados necessários no checkout.
3. O formulário valida as informações.
4. O serviço mock inicia um pagamento simulado.
5. A interface apresenta um estado de processamento.
6. O pagamento assume o estado pendente.
7. A pessoa usuária pode selecionar um cenário de teste.
8. A interface apresenta o resultado da simulação.

### Estados implementados

| Estado | Descrição |
|---|---|
| `pending` | Pagamento simulado iniciado |
| `approved` | Cenário de sucesso simulado |
| `declined` | Cenário de recusa simulado |
| `failed` | Cenário de falha simulado |
| `cancelled` | Simulação cancelada |

## Segurança

Foram adotadas as seguintes práticas:

- Ausência de credenciais privadas no código client-side.
- Nenhuma solicitação de dados de cartão de crédito.
- Utilização de dados fictícios durante as demonstrações.
- Ausência de persistência de dados pessoais.
- Identificação explícita dos pagamentos simulados.
- Validação dos dados informados no formulário.
- Bloqueio das ações de pagamento durante o processamento.

A aplicação é exclusivamente front-end. Portanto, não possui back-end próprio, banco de dados, API hospedada ou documentação Swagger.

## Testes automatizados

Os testes foram desenvolvidos com Vitest e React Testing Library.

São contemplados 17 cenários de teste, distribuídos entre:

- Validação dos dados do checkout.
- Criação e gerenciamento dos pagamentos simulados.
- Tratamento de valores inválidos.
- Estados de pagamento.
- Validação do formulário na interface.
- Atualização do valor total.
- Fluxo de conclusão de um pagamento simulado.

Para executar todos os testes:

```bash
npm test
```

Para executar os testes em modo de observação:

```bash
npm run test:watch
```

### Verificação de qualidade

```bash
npm run lint
```

### Build de produção

```bash
npm run build
```

### Visualização do build

```bash
npm run preview
```

## Utilização de inteligência artificial

Durante o desenvolvimento, foi utilizado o ChatGPT como ferramenta de suporte.

A ferramenta auxiliou nas seguintes etapas:

- Planejamento e definição da estrutura do projeto.
- Organização da arquitetura front-end.
- Construção de componentes e implementação do checkout.
- Definição dos contratos e estados da gateway mock.
- Elaboração dos testes automatizados.
- Geração das imagens fictícias dos produtos e do banner da página inicial.
- Revisão e documentação do projeto.

O código foi implementado e revisado ao longo do desenvolvimento, com validações manuais no navegador, testes automatizados e correções dos problemas identificados durante a execução.

## Autora

**Yasmim Hatayama**

Desenvolvedora Full Stack.

GitHub: https://github.com/HatayamaYasmim

---

Projeto desenvolvido para fins educacionais e como parte de um desafio técnico de Front-end Júnior.