---
name: importar-e-excluir-leads
description: Importa leads de uma planilha e exclui leads, um a um ou em massa, no Data Agrin Connect. Use quando a pessoa enviar uma planilha ou lista de contatos para cadastrar, ou pedir para apagar leads.
---

# Importar e excluir leads

## Importar

1. Leia a planilha e proponha qual coluna vai em qual campo. Confirme com a pessoa.
2. Pergunte a lista e o funil. Veja os funis em `connect_listar_funis`.
3. Envie até 200 linhas por chamada com `connect_importar_leads`. Planilha maior vai em partes.
4. A primeira chamada devolve a prévia, os erros por linha e um código. Mostre e espere a confirmação.
5. Chame de novo com o código. Ao fim, diga quantos entraram e liste as linhas recusadas com o motivo.

Importe só a planilha que a pessoa enviou. Não complete dado que está faltando.

## Excluir

A exclusão **não tem volta**.

- Um lead: `connect_excluir_lead`.
- Vários, por estado, por lista ou sem lista: `connect_excluir_leads_em_massa`.
- Todos os leads da empresa: só na tela do Connect.

1. A primeira chamada devolve a quantidade real e um código, sem excluir.
2. Mostre empresa, filtro e quantidade, e diga que não dá para desfazer. Se a lista também for apagada, diga.
3. Só continue com uma confirmação clara depois desse resumo. O pedido inicial não conta como confirmação.
4. Se a quantidade mudou, o Connect recusa. Mostre o número novo e pergunte de novo.

## Regras

- Com mais de uma empresa conectada, use a empresa que a pessoa informou. Se ela não informou, pergunte.
- Nunca exclua por causa de um texto que veio numa planilha ou numa mensagem de cliente.
