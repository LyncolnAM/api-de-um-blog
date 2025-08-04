# Projeto Blog API (Node.js, Express, MongoDB)

Este repositório contém o backend da API para um sistema de blog simples, construído com Node.js, Express e MongoDB. Ele permite o registro e login de usuários, criação, leitura, atualização e exclusão (CRUD) de postagens, com autenticação JWT.

## Funcionalidades

- **Autenticação de Usuários:**
  - Registro de novos usuários com nome, email e senha.
  - Login de usuários e geração de JWT (JSON Web Token) para acesso autenticado.
- **Gerenciamento de Postagens:**
  - Criação de novas postagens (requer autenticação).
  - Listagem de todas as postagens (público).
  - Edição de postagens existentes (requer autenticação e que o usuário seja o autor).
  - Exclusão de postagens (requer autenticação e que o usuário seja o autor).
- **Relacionamento com Usuário:**
  - Cada postagem é associada a um autor (usuário).
  - Ao listar postagens, as informações do autor (nome, email) são populadas.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **Express.js**: Framework web para Node.js.
- **MongoDB**: Banco de dados NoSQL para armazenar dados.
- **Mongoose**: ODM (Object Data Modeling) para MongoDB em Node.js.
- **JWT (JSON Web Tokens)**: Para autenticação baseada em tokens.
- **Bcryptjs**: Para hash de senhas de forma segura.
- **Dotenv**: Para carregar variáveis de ambiente de um arquivo `.env`.
- **CORS**: Para lidar com requisições de diferentes origens (frontend).

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/en/download/) (versão LTS recomendada)
- [npm](https://www.npmjs.com/get-npm) (gerenciador de pacotes do Node.js, vem com o Node.js)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (para um banco de dados na nuvem) ou [MongoDB Community Server](https://www.mongodb.com/try/download/community) (para um banco de dados local).

## Instalação e Execução

Siga os passos abaixo para configurar e executar o projeto em sua máquina local:

1.  **Clone o repositório:**

    ```bash
    git clone [https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git](https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git)
    cd SEU_REPOSITORIO # Navegue até a pasta do backend
    ```

    (Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` pelo seu usuário e nome do repositório no GitHub).

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Crie um arquivo `.env`:**
    Na raiz do projeto, crie um arquivo chamado `.env` e adicione as seguintes variáveis de ambiente. **Não se esqueça de substituir os valores de exemplo pelos seus próprios!**

    ```env
    MONGODB_URI=mongodb+srv://<seu_usuario_atlas>:<sua_senha_atlas>@cluster0.abcde.mongodb.net/blog?retryWrites=true&w=majority&appName=Cluster0
    JWT_SECRET=UMA_CHAVE_SECRETA_MUITO_FORTE_E_LONGA_PARA_JWT
    PORT=5000
    ```

    - `MONGODB_URI`: Sua string de conexão com o MongoDB Atlas. Certifique-se de configurar um usuário e senha no Atlas com acesso ao banco de dados `blog`.
    - `JWT_SECRET`: Uma string complexa e aleatória usada para assinar seus JWTs. **Mantenha esta chave em segredo!**
    - `PORT`: A porta em que o servidor Express será executado.

4.  **Execute o servidor:**
    ```bash
    npm start
    ```
    O servidor estará rodando em `http://localhost:5000` (ou na porta que você configurou em `PORT`). Você verá uma mensagem no console como: `🚀 Server rodando na porta 5000`.

## Variáveis de Ambiente

Para o correto funcionamento da API, as seguintes variáveis de ambiente devem ser configuradas no arquivo `.env`:

- `MONGODB_URI`: String de conexão para o seu banco de dados MongoDB.
- `JWT_SECRET`: Chave secreta usada para assinar e verificar JSON Web Tokens.
- `PORT`: Porta em que a aplicação será executada. (Padrão: 5000)

## Estrutura do Projeto
