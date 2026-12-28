# Comando 02 de 48 · Cores, tipografia e tema

Leia `lya-comandos/00-REGRAS.md`. Crie a base visual no projeto, sem mudar telas ainda.

Comece pelo arquivo de tema e pelos estilos globais do projeto.

**Cores**

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--navy` | `#162B73` | `#BCCBFF` | Azul Lya escuro: aba ativa, texto de destaque |
| `--btn` | `#2C4FD6` | `#8FA8FF` | Botão principal, página atual e foco de campo |
| `--ink` | `#1B2839` | `#E7ECF4` | Texto principal |
| `--muted` | `#5C6675` | `#9AA8BC` | Texto de apoio |
| `--line` | `#E4E6EA` | `#263346` | Divisor fino |
| `--surface` | `#FFFFFF` | `#111A27` | Fundo de bloco |
| `--surface-2` | `#EEF0F3` | `#172231` | Fundo de campo, filtro e cabeçalho de tabela |
| `--bg` | `#FAFAFB` | `#0A1018` | Fundo da página |
| `--navy-tint` | `#EBF1FF` | `#1A2550` | Destaque suave: etiqueta, item ativo, hover, anel do campo |
| `--ok` | `#087A5D` | `#4BD9B2` | Sucesso |
| `--ok-tint` | `#DCF4EB` | `#0E2E26` | Fundo de sucesso |
| `--warn` | `#9A5B00` | `#F5B54A` | Atenção |
| `--warn-tint` | `#FDF0D9` | `#33250D` | Fundo de atenção |
| `--danger` | `#B8302A` | `#FF8A80` | Erro e exclusão |
| `--danger-tint` | `#FCE6E4` | `#3A1715` | Fundo de erro |

**Tipografia:** Geist e Geist Mono.

| Elemento | Medida | Observação |
|---|---|---|
| Título da página (h1) | 24 px · 600 · espaçamento -0,36 px | Exceção: saudação da Início, 20 px · 700 |
| Título de janela | 18 px · 700 |  |
| Subtítulo e corpo | 14 px | Subtítulo em cor de apoio, uma frase |
| Tabelas e listas | 13 px | Cabeçalho 11,5 px · 600 · fundo --surface-2 |
| Campos e selects | 13 px · altura 36 px | Raio 12, margem interna 8 × 11, fundo --surface-2 sem borda |
| Caixa de escrever | 13,5 px | Branca, contorno suave, raio 10 |
| Rótulo de campo | 12,5 px · 500 |  |
| Botão | 12,5 px · 500 · altura 31 a 33 | Raio 10, margem interna 8 × 14 |
| Botão pequeno | 12 px · 500 · altura 28 | Margem interna 4 × 10 |
| Abas | 13 px; 600 na ativa · altura 42 | Margem interna 10 × 14 |
| Etiqueta | 11,5 px · 500 · altura 23 | Raio total, 3 × 9, sem borda |
| Texto de apoio | 12 a 12,5 px | Uma linha; o resto vai em dica |
| Legal e rodapé | 11 px |  |

- Ligue as variáveis ao tema do projeto; não espalhe cor fixa em componente.
- Atrás da mesma chave das telas novas: quem está na tela antiga não pode ver a cor mudar.
- Confira se a cor da organização (tema personalizado) continua funcionando.

Pronto quando: existe uma página interna de amostra com todas as cores e tamanhos, em claro e escuro, e o contraste de texto passa em WCAG AA.
