---
name: administrar-empresa
description: Administra usuários, papéis de acesso, canais e templates do Data Agrin Connect. Use quando a pessoa pedir para convidar alguém, mudar permissões, criar ou configurar um número de WhatsApp, conectar ou desconectar um canal.
---

# Administrar a empresa

Toda alteração pede duas chamadas. A primeira devolve o resumo e um código, sem gravar. Mostre o resumo e só chame de novo com o código depois do sim da pessoa.

## Usuários e papéis

- Veja antes: `connect_listar_usuarios` e `connect_listar_papeis`.
- Convidar: `connect_convidar_usuario`. A pessoa convidada cria a própria senha pelo e-mail.
- Dados, subempresas e ativação: `connect_atualizar_usuario`.
- Papéis de um usuário: `connect_mudar_papeis_usuario`. Mostre os papéis de antes e de depois.
- Criar ou alterar um papel: `connect_salvar_papel`. Diga quantas pessoas usam o papel, quando a ferramenta informar.

O Connect não deixa mudar o próprio usuário, os próprios papéis, nem dar uma permissão que a pessoa não tem.

## Canais

- Veja antes: `connect_listar_canais`.
- Criar: `connect_criar_canal`, só WhatsApp por QR Code. A leitura do código é na tela do Connect.
- Nome, interruptores e perfil: `connect_configurar_canal`.
- Conectar ou desconectar: `connect_conectar_canal`. Desconectar para o recebimento de mensagens daquele número; avise antes.

## Templates

- Veja antes: `connect_listar_templates`.
- WhatsApp oficial: `connect_salvar_template_whatsapp`. Vai para a aprovação da Meta.

## Regras

- Com mais de uma empresa conectada, use a empresa que a pessoa informou. Se ela não informou, pergunte.
- Nunca peça nem receba senha, token ou código de acesso na conversa. Se a pessoa enviar um, não use e oriente a trocar.
- Cobrança e usuários da plataforma não estão disponíveis aqui.
