# Data Agrin Connect MCP

Plugin que liga o seu assistente de IA ao Data Agrin Connect. Depois de conectar, você pede em português para consultar conversas, leads, campanhas e relatórios, ou para fazer alterações, sem trocar de tela.

> **Versão 0.1.0, em preparação.** O pacote está pronto para instalação, mas o servidor do Connect ainda não está no ar. A conexão não funciona até a liberação.

## O que você precisa

- Conta no Data Agrin Connect com permissão para conectar um assistente. Por padrão, só o Gestor de empresa tem.
- Assistentes de IA ligados na empresa, em Configurações, Integrações.

## Instalar no Claude

No Claude (web ou aplicativo):

1. Abra https://claude.ai/customize/plugins e adicione um marketplace com o endereço deste repositório.
2. Instale **Data Agrin Connect MCP**.
3. Em **Conectores**, clique em conectar.

No Claude Code:

```bash
claude plugin marketplace add Trisk-IN/data-agrin-connect-mcp
claude plugin install data-agrin-connect-mcp@data-agrin
```

## Instalar no Grok

O pacote segue o formato de plugins do Grok (`.cursor-plugin/`). A instalação no Grok Bot ainda será testada, e o passo a passo entra aqui depois do teste.

## Conectar

1. Entre com a sua conta do Connect.
2. Marque as empresas que o assistente pode acessar.
3. Escolha **Só consultar** ou **Consultar e alterar** e marque os itens.
4. Autorize e faça a primeira pergunta, por exemplo: "Quais clientes estão esperando resposta há mais de uma hora?"

## O que o assistente pode fazer

| Skill                      | Para quê                                                     |
| -------------------------- | ------------------------------------------------------------ |
| `resumo-do-atendimento`    | conversas em espera, resumo de conversa e números do período |
| `contexto-do-lead`         | histórico do lead, cadastro, etapa e notas                   |
| `responder-cliente`        | responder, iniciar, assumir e encerrar conversas             |
| `campanhas`                | criar, acompanhar, ativar e pausar                           |
| `importar-e-excluir-leads` | planilhas e exclusões, com prévia                            |
| `administrar-empresa`      | usuários, papéis, canais e templates                         |

O assistente segue as suas permissões em cada empresa e só usa os itens que você marcou. As skills orientam o assistente; quem confere a permissão é o Connect, a cada pedido.

## Seus dados

- O que o assistente consulta no Connect é enviado ao provedor dele.
- O que ele altera sai no seu nome.
- Este pacote não guarda senha, chave nem dado de cliente.
- Para encerrar, abra **Conta**, **Assistentes de IA** no Connect. O acesso para no pedido seguinte.
