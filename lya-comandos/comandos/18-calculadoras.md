# Comando 18 de 48 · Calculadoras clínicas (configuração)

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Escolher quais calculadoras aparecem no atendimento.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `calculadoras.webp`, `d-calc.webp`.
- Leia `lya-comandos/medidas/18-calculadoras.md` e `lya-comandos/textos/18-calculadoras.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `calculadoras`: abra o arquivo no navegador com `#calculadoras` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "12 · Calculadoras"; "Calculadoras clínicas"; "Como construir". O arquivo é grande: procure pelo título, não leia inteiro.
- Esta tela não existe hoje no projeto: criar. Localize antes os componentes parecidos que dá para reaproveitar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Indicadores viram etiquetas ao lado do título, para sobrar altura para as 10 linhas.
- O interruptor da última coluna liga e desliga sem sair da lista; clicar na linha abre o painel lateral.
- O painel mostra Ativa na organização, Como calcula, Campos ou Critérios e pontos (vindos da própria calculadora, para não divergir) e Em quais agentes aparece.
- A lógica das 74 calculadoras está no repositório do protótipo, na pasta calculadoras (calculadoras-lya.js e README). Validadas em 28/12/2026 (veja Pendências).
- Nomes de calculadoras e escalas: traduzir só quando houver tradução consagrada; senão, manter em inglês, que é o mais usado.

**Cuidados neste projeto**

- Os cálculos prontos estão em referencia/calculadoras/calculadoras-lya.js, e a especificação em referencia/calculadoras/README.md. Reaproveitar; não reescrever fórmulas de cabeça.
- Levar os testes de cada conta para os testes do projeto.
- Nomes em inglês ficam em inglês quando não há tradução consagrada.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `calculadoras.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Calculadora (painel lateral) | `d-calc.webp` | Painel lateral, altura inteira. O corpo do painel rola. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Calculadoras clínicas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Ativar as mais usadas | `cfg-pop` |  |  |
| Todas as especialidades Cardiologia Renal e eletrólitos Tera | `cfg-sec` |  |  |
| Todas / Mais usadas / Ativas / Desativadas | `cfg-st` | 4× |  |
| DASIÍndice de capacidade funcional de Duke Cardiologia Gravi (e os demais da lista) | `cfg-open` | 10× |  |
| Ativar DASI / Ativar ASCVD Risk / Ativar CHA₂DS₂-VASc / Ativar Framingham Risk / Ativar GRACE ACS / Ativar HAS-BLED / Ativar HEART Score / Ativar RCRI / Ativar QTc | `cfg-on` | 10× |  |
| Página anterior / 1 / 2 / 7 / 8 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Calculadora (painel lateral)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar / Cancelar | `cfg-x` | 2× |  |
| Alternar | `cfg-on` |  |  |
| Todos | `cfg-all` |  |  |
| Clínica Médica / Gastroenterologia / Cardiologia / Dermatologia / Pediatria / Pronto-socorro / Centro cirúrgico | `cfg-ass` | 7× |  |
| Exame físico Avaliação e plano Hipóteses diagnósticas Não in | `cfg-rep` |  |  |
| Salvar | `cfg-save` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Calculadoras clínicas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar calculadora | texto |  | Nome, sigla ou fórmula |  |
| Especialidade | lista | Todas as especialidades / Cardiologia / Renal e eletrólitos / Terapia intensiva / Saúde mental / Hematologia / Respiratório e infecção / Fígado … (15 opções) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Calculadora (painel lateral)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Resultado no relatório | lista | Exame físico / Avaliação e plano / Hipóteses diagnósticas / Não incluir no relatório |  |  |

## 6. Quem acessa

Permissão no protótipo: `sa_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, B2C.
- Não abre para: Médico, Enfermagem, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Quem tem sa_list. Médico e enfermagem usam as calculadoras dentro do atendimento, não esta tela.

## 7. Back-end

- Função nova: ligar e desligar por organização e por agente.
- Guardar o resultado no atendimento com a versão da fórmula e registrar na Auditoria.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Inglês e espanhol: dados de exemplo e conteúdo das calculadoras: Os textos das telas foram traduzidos. Nomes e descrições de exemplo e o conteúdo das calculadoras continuam em português; decidir se traduz. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Mais usadas, Ativas e Desativadas são filtros rápidos.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
