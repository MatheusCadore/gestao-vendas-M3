# Gestão de Vendas · M3

## Instalação

Use Node.js 24 com npm. Na raiz do projeto, instale as dependências de cada parte.

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

## Configuração local

Copie os exemplos quando começar a implementação.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

O exemplo do backend define a porta 3000, a origem local do frontend e os parâmetros de conexão com MySQL. Preencha `DB_USER`, `DB_PASSWORD` e `JWT_SECRET` no arquivo local. O frontend usa `VITE_API_URL` como endereço público da API e a configuração do Vite reserva a porta 5173.


git init -b main
git add .
git commit -m "Configura estrutura inicial do projeto"
git remote add origin https://github.com/SEU-USUARIO/gestao-vendas.git
git push -u origin main
```
