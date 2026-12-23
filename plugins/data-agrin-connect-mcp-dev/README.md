# Data Agrin Connect MCP (teste)

Plugin de teste que liga o assistente de IA ao ambiente de desenvolvimento do Data Agrin Connect. Use só para conferir o conector antes de ir para produção. Os dados são os do ambiente de teste, não os da empresa em produção.

## O que o plugin traz

- Um conector remoto, em `https://app-dev-connect.dataagrin.com.br/mcp`, com login pela conta de teste do Connect.
- Seis skills: resumo do atendimento, contexto do lead, responder cliente, campanhas, importar e excluir leads, administrar a empresa.

Ele não executa programas no computador e não guarda senha nem chave.

## O que é enviado

Os pedidos vão para o endereço de teste acima. O que o assistente consulta volta para o provedor dele. Ele só usa as empresas e os itens marcados ao conectar.

## Exemplos

- "Quais clientes estão esperando resposta há mais de uma hora?"
- "Resuma a conversa com a Marina e diga o próximo passo."
- "Cadastre este contato como lead na etapa Novo."

## Mais informações

- [Guia de instalação e uso](https://github.com/Trisk-IN/data-agrin-connect-mcp/blob/main/GUIA.md)
- [Privacidade](https://github.com/Trisk-IN/data-agrin-connect-mcp/blob/main/PRIVACIDADE.md)
- Suporte: contato@dataagrin.com
