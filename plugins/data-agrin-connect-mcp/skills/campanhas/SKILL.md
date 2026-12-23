---
name: campanhas
description: Cria, acompanha, ativa e pausa campanhas no Data Agrin Connect. Use quando a pessoa falar de campanha, disparo, público, template de campanha ou resultado de um envio.
---

# Campanhas

## Acompanhar

Use `connect_listar_campanhas`, `connect_ver_campanha` e `connect_relatorio_campanhas`. Diga a situação, quantos envios saíram e quantos falharam, com o motivo.

## Criar

1. Veja canais, listas, variáveis e templates em `connect_opcoes_de_campanha`.
2. Confirme nome, público, canal, texto e validade da oferta.
3. `connect_criar_campanha` grava um **rascunho**. A primeira chamada só mostra o rascunho e um código. Mostre e espere o sim. Chame de novo com o código. Nada é enviado. Agendar a data é feito na tela do Connect.

Para texto reaproveitável, use `connect_salvar_template_campanha`. Template do WhatsApp oficial é `connect_salvar_template_whatsapp` e depende da aprovação da Meta.

## Ativar ou retomar

`connect_ativar_campanha` faz as mensagens saírem para os contatos.

1. A primeira chamada devolve o resumo e um código, sem enviar.
2. Mostre empresa, público com a quantidade, canais e texto. Espere a confirmação da pessoa.
3. Chame de novo com o código. Se a quantidade mudou, o Connect recusa: mostre o resumo novo.

Número em zona amarela ou vermelha na Meta impede ativar. Explique e não procure contornar.

## Pausar

`connect_pausar_campanha` pede duas chamadas. A primeira mostra a campanha e um código. Depois do sim, chame de novo com o código. Vale para os envios que ainda não saíram.

## Regras

- Com mais de uma empresa conectada, use a empresa que a pessoa informou. Se ela não informou, pergunte.
- Nunca ative uma campanha que a pessoa só pediu para criar.
