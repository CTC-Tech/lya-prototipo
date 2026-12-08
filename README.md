# Lya · Protótipo do redesign

Protótipo navegável da Lya Health (visões B2B hospitalar e B2C) e o guia que orienta o redesign.

## Guia de orientação: Lya ao vivo

**[`lya-ao-vivo.html`](lya-ao-vivo.html) é o documento de referência do projeto.** Antes de mudar o produto ou o protótipo, consulte-o: ele reúne o benchmark com os concorrentes, as decisões já tomadas (com o motivo de cada uma), o design system, os fluxos e as métricas. Toda decisão nova entra primeiro nele.

| Arquivo | O que é |
|---|---|
| `lya-ao-vivo.html` | **Guia de orientação (Lya ao vivo):** benchmark, decisões do protótipo, design system e métricas. |
| `prototipo-lya.html` | Protótipo completo, em um único HTML, que materializa as decisões do guia. Abra direto no navegador. |
| `jornada-inicial-lya.html` | **Jornada inicial do cliente:** 8 etapas, textos das dicas, vídeos, métricas e decisões D01 a D06. As dicas já estão desenhadas no protótipo (abra com `?jornada=1`). |
| `assets/` | Logos da Lya usados pelo protótipo. |

## Como abrir

Baixe a pasta e abra `lya-ao-vivo.html` (guia) ou `prototipo-lya.html` (protótipo) no navegador. Não precisa de instalação nem de servidor.

No canto inferior esquerdo, o botão **Protótipo** troca o perfil ("Ver como"), a velocidade da simulação e a paleta de cores. Esses controles não fazem parte do produto.

## Principais decisões

- Iniciar atendimento na Home, com agente, modalidade, exames e microfone.
- Atendimento em uma tela só: Em tempo real, Dados Clínicos, Transcrição, Calculadoras, Minhas notas, Relatório, Prescrição e documentos.
- Telemedicina com a aba da videochamada compartilhada (áudio do médico e do paciente).
- Porta única "Lya" com dois modos: Fale com a Lya (clínico) e Ajuda (chatbot com abertura de chamados).
- Novos nomes: Assistentes → Agentes, Smart Apps → Prompts.
- Editor de Prompt com todos os tipos de campo (incluindo Narrativa guiada e Item repetido), com o aviso de como cada um aparece no relatório.
- Relatório estruturado (Prompt de exemplo "Evolução estruturada"): narrativa, sinais vitais em linha compacta com IMC calculado, medicamentos em tabela editável, lista de seleção, Sim / Não e lista. Itens sem vínculo com as Tabelas clínicas avisam no topo e travam o Integrar. Só front: o back-end não muda, e os dados de exemplo ficam em constantes (`RN_CASO`, `TB_CASO`) para serem trocados pela saída real.
