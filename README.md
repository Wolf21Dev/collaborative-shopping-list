# Lista de Compras Colaborativa

Aplicação **fullstack** desenvolvida como parte do **Trabalho de Conclusão de Curso (TCC)**, com o objetivo de permitir a criação e o compartilhamento de listas de compras entre usuários (família, casal ou grupo).

O sistema conta com **autenticação**, **controle de acesso**, **compartilhamento de listas** e **interface web intuitiva**.

---

## Funcionalidades

- Cadastro e login de usuários (JWT)
- Criação de múltiplas listas de compras
- Adição, edição e remoção de itens
- Marcação de itens como comprados
- Compartilhamento de listas entre usuários
- Controle de acesso (somente usuários autorizados)
- Interface web responsiva e intuitiva

---

## Diferenciais Técnicos

- Relacionamento **N:N** entre usuários e listas
- Backend estruturado com **Prisma ORM**
- Autenticação baseada em **JSON Web Token (JWT)**
- Separação clara entre frontend e backend
- Boas práticas de UX (loading, feedbacks, proteção de rotas)

---

## Tecnologias Utilizadas

### Backend
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT

### Frontend
- React
- Vite
- Axios
- React Router DOM
- CSS puro

---

##  Estrutura do Projeto

```
lista-de-compras-colaborativa/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── server.js
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── contexts/
│   │   ├── api/
│   │   └── styles/
│   └── package.json
│
└── README.md
```

---

## ▶️ Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js (v18+)
- PostgreSQL
- npm ou yarn

---

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/lista-de-compras-colaborativa.git
cd lista-de-compras-colaborativa
```

---

### 2️⃣ Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env`:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/lista_compras"
JWT_SECRET="sua_chave_secreta"
```

Execute as migrações:

```bash
npx prisma migrate dev
```

Inicie o servidor:

```bash
npm run dev
```

Backend disponível em:
```
http://localhost:3333
```

---

### 3️⃣ Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend disponível em:
```
http://localhost:5173
```

---

## Rotas Principais da API

- POST /auth/register — cadastro
- POST /auth/login — login
- GET /lists — listar listas do usuário
- POST /lists — criar lista
- POST /lists/:id/share — compartilhar lista
- GET /items/:listId — listar itens
- POST /items/:listId — adicionar item
- PATCH /items/:itemId — marcar como comprado
- DELETE /items/:itemId — remover item

---

## 📌 Status do Projeto

✅ Concluído  

Possíveis melhorias futuras:
- Atualização em tempo real (WebSocket)
- Aplicação mobile
- Notificações

---

## 👨‍💻 Autor

Desenvolvido por Johnny Gabriel  
Curso: Desenvolvimento Fullstack  
Instituição: PUCRS

---

## Licença

Projeto de uso acadêmico e educacional.
