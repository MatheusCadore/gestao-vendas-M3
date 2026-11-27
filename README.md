# Gestão de Vendas · M3

Estrutura inicial do trabalho de Programação Web da UNIVALI. O repositório reúne dois projetos npm independentes e as pastas previstas no escopo técnico.

| Pasta | Finalidade |
| --- | --- |
| `backend/config` | Configuração da aplicação e da conexão com MySQL |
| `backend/controllers`, `services`, `repositories` | Camadas da API |
| `backend/middlewares`, `routes` | Middlewares e rotas da API |
| `backend/database` | Schema e seed |
| `frontend/src/views`, `router` | Telas e navegação |
| `frontend/src/services`, `utils` | Comunicação com a API e sessão |

Os arquivos `.gitkeep` permitem versionar as pastas vazias. Remova cada um quando adicionar o primeiro arquivo à pasta.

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

A estrutura ainda não possui pontos de entrada, telas, servidor ou scripts de banco. Os comandos de execução serão definidos junto com a implementação.

## Primeiro envio ao GitHub

Crie um repositório vazio no GitHub. Na pasta extraída, substitua `SEU-USUARIO` pelo seu usuário ou organização e ajuste o nome do repositório se necessário.

```bash
git init -b main
git add .
git commit -m "Configura estrutura inicial do projeto"
git remote add origin https://github.com/SEU-USUARIO/gestao-vendas.git
git push -u origin main
```
