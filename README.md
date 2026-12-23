# Data Agrin Connect MCP

Plugin que liga o seu assistente de IA ao Data Agrin Connect. Depois de conectar, você pede em português para consultar conversas, leads, campanhas e relatórios, ou para fazer alterações, sem trocar de tela.

Veja o [guia de instalação e uso](GUIA.md).

Há dois pacotes: `plugins/data-agrin-connect-mcp` aponta para a produção e `plugins/data-agrin-connect-mcp-dev` aponta para o ambiente de teste. Só o de produção entra no diretório oficial. O de teste fica no marketplace da organização.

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

Texto completo em [PRIVACIDADE.md](PRIVACIDADE.md). Suporte: contato@dataagrin.com

## Licença

[MIT](LICENSE). Vale para este pacote, não para o Data Agrin Connect.
