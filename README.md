# WeaponSystem FiveM - Sistema Completo de Armas para RP Realista

## Sobre o projeto

**Nome:** WeaponSystem  
**Versão:** 1.0.0  
**Descrição:** Sistema completo de armas para servidores FiveM RP realista, com dashboard de balanceamento, controle de dano, recoil, durabilidade, munição e analytics.  
**Autor:** Vlog Store  
**Compatibilidade:** FiveM para GTA V  

---

## Estrutura do projeto

- `public/weaponsystem/`  
  Pasta do recurso para FiveM, contendo scripts client, server, configs e frontend build do dashboard.  
- `src/`  
  Código-fonte do dashboard React/TypeScript.  
- `fxmanifest.lua`  
  Manifesto do recurso que configura o carregamento no FiveM.  
- Configurações de projeto (package.json, tsconfig, eslint, tailwind, vite.config.ts).

---

## Como rodar o projeto para desenvolvimento do dashboard

1. Certifique-se que Node.js e npm estão instalados ([Instalar via nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).

2. No diretório raiz do projeto, instale as dependências:  

   npm install

3. Rode o dashboard em modo desenvolvimento com recarga automática:

    npm run dev

4. O dashboard ficará disponível em um endereço local (ex: <http://localhost:3000>) para testes.

---

## Como gerar o build do dashboard para o servidor

1. Após desenvolver e testar, rode o comando de build:

    npm run build

2. Isso gerará os arquivos estáticos que devem ser copiados para dentro de public/weaponsystem/ui/ (ou pasta configurada no fxmanifest.lua).

---

## Como instalar e rodar no servidor FiveM

1. Copie a pasta public/weaponsystem/ para dentro da pasta resources do seu servidor FiveM.

2. Certifique-se que o arquivo fxmanifest.lua está presente e corretamente configurado.

3. No arquivo server.cfg do seu servidor, adicione a linha para ativar o recurso:

    ensure weaponsystem

4. Inicie ou reinicie o servidor.

5. Acesse o sistema de armas e o dashboard dentro do jogo conforme comandos definidos (verifique nos scripts).

---

## Estrutura do recurso FiveM

- client/ - Scripts Lua que rodam no client (recoil, efeitos, spread).
- server/ - Scripts Lua que rodam no servidor (controle de dano, munição, durabilidade, logs, anti-cheat).
- config/ - Arquivos de configuração para armas, calibres, dano, recoil, economia.
- ui/ - Arquivos estáticos do dashboard React (após build).

---

## Tecnologias usadas

- Lua
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn-ui

---

## Desenvolvimento e contribuições

- Edite o código React dentro da pasta src/ e rode npm run dev para testes locais.
- Para alterações em Lua, modifique os arquivos dentro de public/weaponsystem/client ou server.
- Sempre rode npm run build após alterações no frontend para atualizar o build.

---

## Suporte e contato

Para dúvidas, suporte ou sugestões, entre em contato com a equipe da Vlog Store através do Discord ou e-mail disponibilizados no seu contrato.

---

## Licença

Uso permitido somente para o servidor licenciado. Proibida redistribuição sem autorização expressa da Vlog Store.