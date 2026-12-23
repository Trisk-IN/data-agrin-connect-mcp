# Data Agrin Connect MCP — plugin

Pacote instalado pelo cliente final no assistente de IA. O servidor MCP, o OAuth e todas as regras de acesso ficam na API (`data-agrin-connect-backend`). Aqui só há manifesto, endereço e skills.

## Regras

- O nome `data-agrin-connect-mcp` e o endereço do MCP de produção são permanentes depois da primeira publicação. Trocar obriga o cliente a reinstalar.
- O plugin de teste chama-se `data-agrin-connect-mcp-dev` e aponta para `https://app-dev-connect.dataagrin.com.br/mcp`. Ele não entra no marketplace público nem no diretório oficial.
- Nenhum segredo ou dado de cliente no pacote. Este repositório deve ser tratado como público. O endereço de teste só pode aparecer na pasta do plugin de teste.
- A skill orienta o assistente. Nunca descreva uma regra de acesso que só exista aqui: quem impede é a API.
- Só entram nas skills as ferramentas de `contract/tools.json`. A lista acompanha o contrato da API; mudou lá, muda aqui.
- Versão igual no `package.json` e nos manifestos dos dois plugins.
- Textos em pt-BR, em linguagem de quem opera a empresa.

- O plugin de produção vai para as listas oficiais do Claude e do Grok. README, LICENSE e ícone ficam dentro da pasta do plugin, porque a verificação lê só essa pasta.
- O ícone é a marca do Connect em PNG quadrado de 512 px (`assets/icon.png`).
- `PRIVACIDADE.md` é a política pública do conector. Mudou o que é enviado ou guardado, ela muda junto.

## Comandos

- `npm run check`: manifestos, endereço, skills e conteúdo proibido. Roda no CI.
- `npm run build:dev`: gera `dist/dev` com o plugin de teste, para o Claude Code.
- `claude plugin validate plugins/data-agrin-connect-mcp` e `claude plugin validate plugins/data-agrin-connect-mcp-dev`: formato do Claude.

## Testar no ambiente de teste

```bash
npm run build:dev
claude plugin marketplace add ./dist/dev
claude plugin install data-agrin-connect-mcp-dev@data-agrin-dev
```

No Claude da organização, o plugin de teste entra pelo marketplace interno: o proprietário envia o zip da pasta `plugins/data-agrin-connect-mcp-dev` e deixa o plugin disponível para instalar.
