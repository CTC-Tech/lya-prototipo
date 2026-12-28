# Comandos por tela · Lya

São **48 comandos**: 4 de base, 43 de telas e 1 de conferência final. Cobrem as 39 telas, 97 estados e 36 janelas do protótipo de 28/12/2026.

## Como usar

1. Clone este repositório e copie a pasta `lya-comandos` para a raiz do projeto do front.
2. Deixe a pasta fora do Git: acrescente `lya-comandos/` ao arquivo `.git/info/exclude`.
3. Abra o Claude Code na raiz do projeto.
4. Siga a `LISTA-DE-COMANDOS.md`, na ordem. Cada comando para antes de escrever código e espera o seu ok.

## O que tem na pasta

| Item | Para quê |
|---|---|
| `LISTA-DE-COMANDOS.md` | O que copiar, na ordem |
| `00-REGRAS.md` | Regras que todo comando segue |
| `ACESSO.md` | Quem abre cada tela e cada ação |
| `comandos/` | Um arquivo por comando |
| `fotos/` | Cada estado e janela em 1440×790 |
| `medidas/` | Tamanho dos blocos e das colunas em três resoluções |
| `textos/` | Textos em português, inglês e espanhol |
| `referencia/` | Protótipo, Lya ao vivo e cálculos das calculadoras |

O atendimento foi dividido em cinco comandos porque é a tela mais complexa. O protótipo mais recente está sempre em https://ctc-tech.github.io/lya-prototipo/.

## Pendências gerais

| Item | O que falta | Quem |
|---|---|---|
| Siglário e Abreviaturas no back-end | Não existem hoje: criar o cadastro e fazer a Lya usar ao escrever o relatório. | Dev |
| Como a Lya escreve cada termo | Confirmar as quatro opções e as áreas propostas. | Produto |
| Itens de exemplo do Siglário e das Abreviaturas | São fictícios; não carregar como base sem validação clínica. | Produto |
| Leitura de anexos | A Lya lê o arquivo e usa o conteúdo. Testar as opções de custo (seção Anexos da Lya ao vivo). | Dev e Produto |
| Extensão do Chrome | Usar a extensão que a Lya já tem, sem criar outra: testar nela o áudio da chamada na transcrição ao vivo, sem gravar (Lya ao vivo). | Dev |
| Relatório cirúrgico: campos editáveis | Anestesia, antissepsia, classificação e posição como listas; sondagens, drenos, antibiótico, intercorrências, hemocomponentes, anatomia patológica e trombose como Sim/Não. Decidido: o tipo é definido na estrutura do campo no Prompt, não fixo na tela. No protótipo o exemplo aparece como texto. | Dev |
| Relatório cirúrgico: o que falta mapear | Aba Versões, cartões do atendimento, transcrição e barra de ações do relatório real (homologação). | Produto |
| OPME, lista vazia | Escolher o texto: "Não informado." ou "Sem OPME disponível para esta cirurgia". | Produto |
| OPME codificado | Aprovar o texto da instrução do Prompt. | Produto |
| OPME descartado ou danificado | Decidir se vira observação por item. | Produto |
| Documentos pelo "+" | Ligar o + do atendimento aos documentos configurados no agente de relatório. | Dev |
| Minha prática para quem não atende | Definir se Auditoria e Integração TI veem a aba. | Produto |
| Plano Limitado (B2C) | Em aberto: definir com o PM antes de criar o plano. | Produto e PM |
| Agente de triagem em tempo real | Definir quando construir. | Produto |
| Nome da área de configuração da Lya por profissional | Confirmar o nome. | Produto |
| Agrupamento dos dados (Integração) | Fase 2: validar a viabilidade antes de construir. | Dev |
| Anel de foco | Usa o ciano --teal; confirmar se fica ou passa a azul. | Produto |
| Hover e foco em todo o projeto | Autorizar uma revisão geral. | Produto |
| Inglês e espanhol: dados de exemplo e conteúdo das calculadoras | Os textos das telas foram traduzidos. Nomes e descrições de exemplo e o conteúdo das calculadoras continuam em português; decidir se traduz. | Produto |
| Leitor de tela | Teclado testado em 28/12/2026; falta ouvir as telas com VoiceOver ou NVDA. | Produto e dev |
| Anexos: limites propostos | 20 MB por arquivo, 10 arquivos e 30 páginas são proposta; decidir também se a primeira fase só guarda. | Produto |
| Estruturação real do Novo Prompt com PDF | Ligar no back-end. | Dev |
