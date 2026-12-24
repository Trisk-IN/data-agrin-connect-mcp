# Data Agrin Connect MCP — plugin

Pacote instalado pelo cliente final no assistente de IA. O servidor MCP, o OAuth e todas as regras de acesso ficam na API (`data-agrin-connect-backend`). Aqui só há manifesto, endereço e skills.

## Regras

- O nome `data-agrin-connect-mcp` e o endereço do MCP são permanentes depois da primeira publicação. Trocar obriga o cliente a reinstalar.
- Nenhum segredo, dado de cliente ou endereço de teste no pacote. Este repositório deve ser tratado como público.
- A skill orienta o assistente. Nunca descreva uma regra de acesso que só exista aqui: quem impede é a API.
- Só entram nas skills as ferramentas de `contract/tools.json`. A lista acompanha o contrato da API; mudou lá, muda aqui.
- Versão igual no `package.json` e nos dois `plugin.json`.
- Textos em pt-BR, em linguagem de quem opera a empresa.
- `.mcp.json` e `mcp.json` são arquivos críticos: qualquer troca de URL redireciona o assistente. Mudança neles pede review do CODEOWNERS.

- O plugin vai para as listas oficiais do Claude e do Grok. README, LICENSE e ícone ficam dentro da pasta do plugin, porque a verificação lê só essa pasta.
- O ícone é a marca do Connect em PNG quadrado de 512 px (`.claude-plugin/icon.png`). Só o manifesto do Claude cita o arquivo: a lista do Claude recusa a versão se outro arquivo do plugin, inclusive o `logo` do manifesto do Grok, apontar para ele, ou se houver outra imagem na pasta.
- `PRIVACIDADE.md` é a política pública do conector. Mudou o que é enviado ou guardado, ela muda junto.
- O plugin de teste não fica neste repositório. `npm run build:dev` gera `dist/dev`, que o git ignora.

## Comandos

- `npm run check`: manifestos, endereço, skills e conteúdo proibido. Roda no CI.
- `npm run build:dev`: gera `dist/dev` apontando para o ambiente de teste, com outro nome.
- `claude plugin validate .` e `claude plugin validate plugins/data-agrin-connect-mcp`: formato do Claude.

## Testar no ambiente de teste

```bash
npm run build:dev
claude plugin marketplace add ./dist/dev
claude plugin install data-agrin-connect-mcp-dev@data-agrin-dev
```

O marketplace da organização, se for sincronizado pelo GitHub, precisa de um repositório privado ou interno. Este repositório público não atende essa regra da Anthropic.
