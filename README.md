# Gestão de Vendas · M3

## Instalação

Use Node.js 24 com npm. Na raiz do projeto, instale as dependências de cada parte.

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

## Configuração local

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

O exemplo do backend define a porta 3000, a origem local do frontend e a conexão com MySQL em `DATABASE_URL`. Preencha o usuário e a senha do banco nessa URL e o `JWT_SECRET` no arquivo local. O frontend usa `VITE_API_URL` como endereço público da API e a configuração do Vite reserva a porta 5173.

## Banco de dados

Com o MySQL 8 rodando localmente, crie o banco e um usuário para o projeto. O usuário precisa de permissão para criar bancos, porque o Prisma usa um banco temporário ao aplicar as migrações.

```sql
CREATE DATABASE gestao_vendas;
CREATE USER 'gestao'@'localhost' IDENTIFIED BY 'gestao123';
GRANT ALL PRIVILEGES ON *.* TO 'gestao'@'localhost';
```

Depois, crie as tabelas com a migração e cadastre os dados de teste com o seed.

```bash
npm run db:migrate --prefix backend
npm run db:seed --prefix backend
```

## Execução

Inicie o backend e o frontend em terminais separados.

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

A API responde em `http://localhost:3000/api` e o frontend abre em `http://localhost:5173`.

## Usuários de teste

O seed cria os usuários abaixo e dez vendas, seis da Ana e quatro do Bruno.

| E-mail | Senha | Papel |
|---|---|---|
| admin@vendas.com | admin123 | admin |
| ana@vendas.com | ana123 | vendedor |
| bruno@vendas.com | bruno123 | vendedor |

## Controle de acesso

A tela de login é pública. A lista de vendas exige login: o vendedor vê apenas as próprias vendas e o admin vê todas. Os detalhes de uma venda são exclusivos do admin. A API responde 401 quando o token está ausente, inválido ou expirado, e 403 quando o papel do usuário não tem permissão.
