# Regras que valem para todos os comandos

Você está reconstruindo o front da Lya, tela por tela, no projeto atual, com as bibliotecas que ele já usa. O protótipo é a especificação do desenho e do comportamento. Ele é um arquivo único em JavaScript puro: **não copie o código dele**, reconstrua com os componentes do projeto.

## Qual fonte vale

1. `CLAUDE.md` do projeto, para arquitetura e padrões de código.
2. O comando da tela.
3. As fotos e as medidas desta pasta.
4. O protótipo, para o comportamento.
5. A `referencia/lya-ao-vivo.html`, para o motivo e a regra de negócio.

Se duas fontes discordarem, pare e pergunte.

## Desenho

- Nada de "IA" na interface: sempre "Lya". Manter "relatório" (agente de relatório).
- Sem cartões nas telas de configuração; cartões só no atendimento e onde separam dados de origens diferentes.
- Sem bordas fortes em etiqueta, botão ou cartão: destaque só com fundo suave.
- Cada tela cabe sem rolar em 1440×790 e 1280×720. Nunca rolagem dentro de rolagem.
- Listas sempre em tabela, 10 por página (fora do atendimento).
- Hover e foco visíveis em tudo que se clica.
- Texto de apoio curto, uma linha. O que sobra vira dica.
- Médico só vê o que é dele; a regra é do servidor, não do front.
- Quem não tem integração (a maioria) não vê parâmetros de integração no caminho.
- Interface em português, inglês e espanhol.
- Nomes de escalas e calculadoras: traduzir só quando houver tradução consagrada; senão, manter o nome em inglês, que é o mais usado.
- Tablet e celular entram pela web: nada passa da largura em 390×844 e 768×1024; nesses tamanhos a página pode rolar.
- A Lya não grava áudio: transcreve ao vivo. Nenhum texto fala em gravação.
- Os dados das fotos são fictícios. Não usar como carga inicial nem como regra clínica.

## Código

- Faça só a tela do comando. Não refatore o que não faz parte dela.
- Reaproveite páginas, serviços, queries e componentes que já existem. Rotas e chamadas à API continuam onde o projeto já as guarda.
- Não mude contrato de API, autenticação, conexão de transcrição ou regra de permissão. Se precisar, pare e explique.
- Não invente endpoint nem campo. O que falta vira tipo, serviço com dado de exemplo e item na lista "falta do back-end".
- Textos nos arquivos de tradução do projeto (português, inglês e espanhol). A pasta `textos/` traz as traduções prontas do protótipo; campo vazio quer dizer que falta traduzir ou que é dado de exemplo.
- Permissão: esconder no front, com o controle de permissão que o projeto já usa, **e** contar com a validação do servidor. Os códigos do protótipo (como `sa_criar`) podem ter outro nome no projeto: ache o equivalente antes de criar um novo.
- Uma tela por branch e por pull request, atrás de uma chave, para a tela antiga continuar no ar até a aprovação.
- Nunca colocar senha, chave ou dado de paciente em código, teste, log ou imagem.

## O que o servidor garante

- Filtrar por profissional no servidor (lista, busca e exportação): médico e enfermagem nunca recebem atendimento de outra pessoa.
- Validar no servidor cada permissão da tabela de acesso; esconder no front não basta.
- Validar quem cria o quê: cliente só cria Relatório, Documento, Aviso fixo e Checklist de tempo real; Função agente só com o parâmetro da organização ligado e nunca no B2C.
- Parâmetros da organização: integração com prontuário (tem_integracao), Função agente e perfil_limite_chat.
- Payload de integração só para quem tem int_payload, com registro na Auditoria.
- CPF e telefone mascarados em relatórios e exportações.
- Estruturar o Prompt a partir de texto ou PDF é trabalho do back-end; o protótipo só simula a espera.
- Mapeamentos: código único dentro do grupo, só int_map altera e mapeamento inativo não é usado.
- Siglário e Abreviaturas (novos): guardar por organização, impedir o mesmo termo duas vezes na mesma área, só sg_edit altera e usar os itens ativos ao montar o relatório.
- Tabelas clínicas: o Padrão Lya não é alterado pela organização; importar nunca apaga.
- OPME: no tempo real só material, disponível e usado; código, diferença e status só em "OPME codificado".
