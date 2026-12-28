# Lya · Protótipo do redesign

Protótipo navegável da Lya Health (visões B2B hospitalar e B2C) e os guias que orientam o redesign. É um redesenho do **front**: a maior parte usa o back-end de hoje, mas há **funções novas que pedem back-end** (lista abaixo). O protótipo é a especificação do front e a base para o dev construir.

## Regra principal de tela

1. Cada tela cabe **sem rolar** em **1440×790** (notebook de 13") e **1280×720**. Também conferido em 1366×768 e 1920×1080.
2. Listas sempre em tabela, com **10 linhas por página** (fora do atendimento).
3. Nunca rolagem dentro de rolagem.

Exceção aceita: com a faixa de aviso aberta, Pacientes rola 7 px em 1280×720, porque a faixa é passageira.

## Por onde começar

1. Abra **`prototipo-lya.html`** no navegador (um único arquivo, sem instalar nada nem subir servidor).
2. Leia **`lya-ao-vivo.html`**, o guia de referência: decisões já tomadas (com o motivo), fluxos tela a tela, design system e o que o back precisa entregar. Em "Para o desenvolvedor", comece pelo índice **"Não existe hoje na Lya"**. Toda decisão nova entra primeiro nele.
3. Para a jornada de primeiro uso, abra o protótipo com `?jornada=1` e leia `jornada-inicial-lya.html`.

| Arquivo | O que é |
|---|---|
| `index.html` | Só redireciona para o protótipo, para o endereço da página (GitHub Pages) abrir direto nele. |
| `prototipo-lya.html` | Protótipo completo em um único HTML (CSS, JS e dados de exemplo juntos). |
| `lya-ao-vivo.html` | **Guia de orientação:** benchmark, decisões, fluxos por tela, design system, métricas. |
| `jornada-inicial-lya.html` | Jornada inicial do cliente: 8 etapas, textos das dicas, vídeos e decisões D01 a D06. |
| `guia-por-tela.html` | **Guia de reconstrução:** 39 telas com fotos, medidas, regras, acesso e o comando de cada uma. |
| `lya-comandos/` | 48 comandos para o Claude Code, um por tela, com fotos, medidas e textos em três idiomas. |
| `calculadoras/` | As 74 calculadoras e 4 escalas: especificação (`README.md`), cálculos prontos em JavaScript (`calculadoras-lya.js`) e uma página de teste (`index.html`). Validadas pela Erika em 28/12/2026. |
| `prototipo-lya-audita.html` | Cópia do protótipo com o módulo **Lya Audita** (contas hospitalares), com telas ilustrativas. Não recebe todos os ajustes do protótipo principal. |
| `prototipo-lateral.html` | Demonstração da Lya em um painel lateral ao lado da chamada ou do prontuário. Ideia em avaliação. |
| `extensao-chrome/` | Extensão de teste que abre o protótipo no painel lateral do Chrome. Instalação em `LEIA-ME.txt`. |
| `assets/` | Logos, imagens da tela de login, foto de exemplo e desenho dos Avisos. |

## Para construir as telas

1. Leia **[`lya-comandos/LEIA-PRIMEIRO.md`](lya-comandos/LEIA-PRIMEIRO.md)** e **[`lya-comandos/00-REGRAS.md`](lya-comandos/00-REGRAS.md)**.
2. Abra o **[guia por tela](https://ctc-tech.github.io/lya-prototipo/guia-por-tela.html)**: fotos, medidas, estados, acesso por perfil e critérios de pronto.
3. Copie a pasta `lya-comandos` para a raiz do projeto do front, fora do Git dele, e siga a **[lista de comandos](lya-comandos/LISTA-DE-COMANDOS.md)**, uma tela por vez.

A pasta `lya-comandos/referencia` é uma cópia de 28/12/2026. Se houver diferença, vale o protótipo da raiz.

**Este repositório é público:** não colocar aqui código do produto, endereço interno, senha nem dado de paciente.

## Como o protótipo funciona

- **Controles do protótipo:** o botão "Protótipo" (canto inferior esquerdo) troca o perfil ("Ver como"), a paleta, a velocidade da simulação e liga cenários de teste (por exemplo "Falha no 1º envio" da integração). Esses controles não fazem parte do produto.
- **Link para os médicos:** `?medico=1` abre o protótipo no login, entra como Médico do hospital (sem escolher organização) e esconde os controles do protótipo. Para o guia de primeiro uso junto, use `?medico=1&jornada=1`. Sem o parâmetro, o dev continua vendo todos os controles.
- **Idiomas:** `?ui=en` ou `?ui=es` muda a interface. Texto novo sem tradução aparece em português.
- **Estado e telas:** o estado fica em `S`; cada tela é uma função em `V[rota]`; `go("rota")` navega e `render()` redesenha. Ações de clique vão por `data-act` e `data-val`, tratadas em um único `switch`.
- **Dados de exemplo ficam em constantes** para serem trocados pela saída real do back: `CASES` (atendimentos), `RN_CASO` (relatório estruturado), `TB_CASO` (Tabelas clínicas), `DICT_CASO` (ditado), `AGC0` (agentes).
- **Atendimento de exemplo:** Paulo Mendes (Clínica Médica). Há também casos de Dermatologia e Cardiologia.

## Principais decisões

- Iniciar atendimento na Home, com agente, modalidade e microfone.
- Atendimento em uma tela só. Em abas: Em tempo real, Dados Clínicos, Transcrição, Minhas notas, Relatório, Prescrição e documentos. Em **painel lateral**: Calculadoras, Resumo do último atendimento e Fale com a Lya.
- Telemedicina com a aba da videochamada compartilhada.
- Porta única "Lya" com dois modos: Fale com a Lya (clínico) e Ajuda (chatbot com chamados).
- Novos nomes: Assistentes → Agentes, Smart Apps → Prompts.
- Editor de Prompt com todos os tipos de campo (incluindo Narrativa guiada e Item repetido), com o aviso de como cada um aparece no relatório. Publicar pede um teste antes; o Aviso fixo publica direto.
- Tabelas clínicas com Exames, CIDs, Siglário e Abreviaturas. O Padrão Lya vem pronto e não é editado pela organização.
- **A Lya Admin é outra plataforma:** nada dela está no protótipo. O que precisa ser feito nela está descrito na `lya-ao-vivo.html`.
- Nomes de escalas e calculadoras ficam em inglês quando não há tradução consagrada.
- Paridade funcional: toda função da Lya atual (HML) existe no protótipo, com o mesmo nome e front mais claro.

### Relatório estruturado
Prompt de exemplo "Evolução estruturada": narrativa, sinais vitais em linha compacta com IMC calculado, medicamentos em linhas editáveis, lista de seleção, Sim / Não e lista. Itens sem vínculo com as Tabelas clínicas avisam no topo e travam o Integrar. Seção editada ganha o selo "Editado por você".

### Integrar e encerrar são ações diferentes
Ao integrar com o atendimento aberto, a Lya pergunta:
- **Só integrar:** o atendimento continua aberto. O médico pode voltar, complementar e integrar de novo (o botão vira "Integrar de novo").
- **Encerrar o atendimento e integrar:** o atendimento é encerrado e o relatório fica somente leitura.

Depois do envio abre o quadro **Integração**, com cada item enviado (✓ Enviado / ✗ Não enviado), o resultado (sucesso ou falha com "Tentar novamente") e **Ver dados enviados** (JSON, com Copiar e CPF mascarado). Qualquer alteração depois de integrar mostra "Há alterações depois da última integração".

### Ditado no relatório (microfone)
**Decidido:** o ditado reprocessa o relatório inteiro, porque o back de hoje não gera só por trecho. Ditar → parar → confirmar ("Reprocessar o relatório com o ditado?") → Reprocessar tudo ou Descartar. Alguns trechos podem mudar, incluindo edições do médico, e conta no limite de regenerações do plano. Depois de encerrado e integrado, o microfone fica desligado.

## O que o back precisa dar (resumo)

Sobre o que já existe:
- Saída estruturada por tipo de campo: `type`, `required_points`, `item`, `repeat` (e os demais dez tipos descritos no guia).
- Integração: status por item (relatório, documentos, prescrição), comprovante, resposta do hospital e o JSON enviado.
- Ditado: receber o texto ditado junto com o atendimento e devolver o relatório inteiro refeito (o mesmo contrato do Regenerar).
- Tabelas clínicas: vínculo por item (código) com a origem (Lya ou médico).

Funções que **não existem hoje** (objetivo, viabilidade e prioridade sugerida no índice do guia):
- Fale com a Lya (tela e painel no atendimento).
- Calculadoras: a conta é no front; o back liga por agente, grava o resultado e audita.
- Siglário e Abreviaturas, Padrão Lya e importação por planilha.
- Liga e desliga por organização (calculadoras, anexos, resumo do último atendimento).
- Origem de cada grupo em Dados Clínicos.
- Anexos com leitura (opções e custo por página na `lya-ao-vivo.html`).
- Minha prática (perfil do médico).
- Extensão do Chrome e do Edge para chamada de vídeo e prontuário (evoluir a extensão que a Lya já tem; passos na `lya-ao-vivo.html`).
- Agrupamento dos dados (fase 2, viabilidade a validar) e plano Limitado (a definir com o PM).

## Tamanhos de tela

Os tamanhos de referência são os da regra principal. Em telas a partir de 1700 px o protótipo amplia a interface. **Tablet e celular entram nesta fase pela web, ainda sem app:** telas, abas e janelas conferidas em emulação em 390×844, 768×1024 e 1024×768, sem passar da largura; nesses tamanhos a página pode rolar. Testado em aparelho real pela Erika em 28/12/2026.

Regras para quem constrói:
1. Pontos de quebra: 1181, 1001, 1000, 860 e 760 px.
2. Grades empilhadas usam `minmax(0,1fr)`, nunca `1fr`, para o conteúdo não alargar a coluna.
3. Altura de tela cheia com `100dvh` (e `100vh` de reserva).
4. Texto só para leitor de tela (`.sr-only`) precisa de posição própria, senão estica a rolagem da página.
5. Toque: alvo mínimo de 40 px e campos com fonte de 16 px (evita o zoom do iOS).
6. Painéis flutuantes sempre com `max-width` ligado à janela.
7. Atendimento e Relatório: abaixo de 1001 px o painel lateral desce para baixo do conteúdo e a página rola normalmente.

## Decisões fechadas e pendências

| Tema | Decisão |
|---|---|
| Adendo | Depois de **encerrar e integrar** não existe adendo: o atendimento fica somente leitura. Quem precisa complementar deve **pausar** em vez de encerrar; pausado, o atendimento continua aberto. |
| Ditado no relatório | O back de hoje reprocessa o **relatório inteiro**; gerar só por trecho exigiria mudar o back e fica para depois. O ditado confirma, refaz tudo e conta no limite de regenerações. |
| Médico particular (B2C) | Usa o tempo real, incluído no plano, **sem distinção** do B2B. |
| SSO corporativo | Não existe hoje, nem como tela. Fica para uma versão futura, em que o médico entra direto. |
| Fluxo cirúrgico | Liga Dados Clínicos e o mantém ligado. É muito específico: o link de teste com médicos usa só o atendimento da linha normal. |
| Função agente | Só existe, e só é cobrada, nas organizações que a configuram (contrato). Sem ela, some da lista de Prompts, do filtro, do Novo Prompt, do editor e do "inserir em agente". O botão "Protótipo" tem o controle "Função agente" para simular. |
| Aviso fixo do editor | Fica só no topo de Em tempo real, fora da faixa de Sugestões. |
| Novidades da Lya na Home | **Desligado por padrão.** Só aparece quando a organização liga a chave. Orientações na seção 20 do guia. |

Em aberto (a lista completa e as **perguntas para o desenvolvedor** estão na seção 20 do `lya-ao-vivo.html`, "Para o desenvolvedor"):
- Teste com leitor de tela.
- Validação médica dos itens de exemplo de siglas e abreviaturas.
- A foto do login e a foto de perfil são imagens geradas por IA, de exemplo: para produção, usar fotografia com direito de uso.
- Inglês e espanhol: as telas estão traduzidas; faltam os dados de exemplo e o conteúdo das calculadoras.

## Regras do repositório

- Aqui só entra o que o dev usa: protótipo, guias (com o benchmark que motivou as decisões), jornada e cálculos. Material de marca, marketing e dados de cliente não entram.
- Não versionar senhas, chaves, dados de paciente nem gravações com voz de paciente.
