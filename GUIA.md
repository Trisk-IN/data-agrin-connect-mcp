# Guia — Data Agrin Connect MCP

O plugin liga o seu assistente de IA ao Data Agrin Connect. Você pede em português, e ele consulta ou altera os dados da sua empresa dentro das permissões que você já tem.

## Antes de começar

1. Um gestor liga os assistentes de IA no Connect, em **Configurações**, **Integrações**.
2. Sua conta precisa da permissão para conectar um assistente. Por padrão, só o Gestor de empresa tem. Para dar a outra pessoa, use **Configurações**, **Papéis de acesso**.

![Integrações com os assistentes de IA ligados e a lista de quem está conectado](imagens/integracoes.png)

## Instalar no Claude

1. No Claude, abra o diretório de plugins e procure **Data Agrin Connect MCP**.
2. Instale o plugin e conecte com a sua conta do Connect.

Enquanto o plugin ainda não aparece no diretório, abra https://claude.ai/customize/plugins, adicione um marketplace com o endereço `https://github.com/Trisk-IN/data-agrin-connect-mcp` e instale **Data Agrin Connect MCP**.

Em planos Team e Enterprise, o proprietário da organização precisa adicionar o conector antes. Sem isso, o membro vê que o plugin não está disponível para a organização.

No Claude Code:

```bash
claude plugin marketplace add Trisk-IN/data-agrin-connect-mcp
claude plugin install data-agrin-connect-mcp@data-agrin
```

A versão de teste, **Data Agrin Connect MCP (teste)**, fala com o ambiente de desenvolvimento. Ela fica só no marketplace da organização e não entra no diretório público.

## Adicionar no Grok Bot

1. No aplicativo, escolha adicionar um conector personalizado do tipo **Remote HTTPS**.
2. Informe o endereço `https://app-connect.dataagrin.com.br/mcp`.

Esse caminho traz as ferramentas, sem as skills. Ele ainda será testado no Grok Bot antes da liberação.

## Conectar

1. Entre com a sua conta do Connect.
2. Marque as empresas que o assistente pode acessar.
3. Escolha **Só consultar** ou **Consultar e alterar** e marque os itens. Nenhuma alteração vem marcada.
4. Autorize.

![Tela de autorização com a lista de empresas e os itens que o assistente pode consultar e alterar](imagens/autorizar.png)

Um item com cadeado não vale para aquela empresa, porque o seu papel lá não permite.

## Antes de uma mudança importante

Enviar mensagem, encerrar conversa, ativar campanha, importar e excluir pedem duas etapas. Primeiro o assistente mostra o que vai acontecer. Só depois do seu sim ele executa. O resumo vale por 5 minutos e deixa de valer se algo mudar nesse meio tempo.

As outras alterações, como criar um lead ou pausar uma campanha, são feitas na hora.

## Exemplos de pedidos

- "Quais clientes estão esperando resposta há mais de uma hora?"
- "Resuma a conversa com a Marina e diga o próximo passo."
- "Cadastre este contato como lead na etapa Novo e anote que ele pediu orçamento."
- "Como foi o atendimento da semana passada, comparado com o prazo de resposta?"

- "Importe esta planilha na lista Feira de março e me mostre as linhas com erro."
- "Pause a campanha de volta às aulas."

Com mais de uma empresa conectada, diga em qual delas. Se você não disser, o assistente pergunta.

## Limites

- 60 pedidos por minuto, sendo até 10 alterações.
- 10 ativações de campanha, importações e exclusões em massa por hora.
- 200 leads por importação. Planilha maior vai em partes.
- Excluir todos os leads da empresa, só na tela do Connect.

## Se algo não funcionar

| O que aparece                             | O que fazer                                                                             |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| Nenhuma empresa liberada                  | Peça ao gestor para ligar os assistentes em Integrações ou conceder a permissão a você. |
| Acesso não liberado                       | Abra **Conta**, **Assistentes de IA** e marque o item.                                  |
| Seu papel não permite                     | Fale com quem administra os papéis de acesso da empresa.                                |
| Esta conexão só consulta                  | Conecte de novo e escolha **Consultar e alterar**.                                      |
| Janela de 24 horas fechada                | No WhatsApp oficial, só um template aprovado pode ser enviado.                          |
| Muitos pedidos em um minuto               | Espere um minuto e peça de novo.                                                        |
| Não há confirmação de que a mensagem saiu | Abra a conversa no Connect antes de pedir o envio outra vez.                            |
| O assistente pede para entrar outra vez   | A autorização venceu ou a senha mudou. Entre de novo.                                   |

## Encerrar

Em **Conta**, **Assistentes de IA**, você edita os acessos, retira uma empresa ou encerra a conexão. Vale no pedido seguinte.

![Conta com o assistente conectado, o acesso em cada empresa e o botão Encerrar conexão](imagens/conta.png)

## Suporte

contato@dataagrin.com
