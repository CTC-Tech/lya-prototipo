# Comando 28 de 48 · Minha conta

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Dados, assinatura, segurança e preferências de quem está usando.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `conta-perfil.webp`, `conta-pref.webp`.
- Leia `lya-comandos/medidas/28-minha-conta.md` e `lya-comandos/textos/28-minha-conta.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `conta`: abra o arquivo no navegador com `#conta` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Idioma da plataforma: telas em inglês e espanhol". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Três colunas sem cartão, separadas só por espaço.

**Cuidados neste projeto**

- Trocar senha, verificação em duas etapas e encerrar sessões usam o provedor de acesso; no protótipo são simulados.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Meu perfil | `conta-perfil.webp` | Médico |  |
| Personalização | `conta-pref.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Minha conta · Meu perfil**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar | `save-back` |  |  |
| Termos de uso / Política de privacidade / Trocar senha / Encerrar outras | `toast` | 4× |  |
| Trocar app | `gdlg` |  |  |

**Minha conta · Personalização**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar | `save-back` |  |  |
| Presencial / Telemedicina / Tópicos / Texto corrido / Claro / Escuro / Automático | `seg-pick` | 7× |  |
| Conciso / Detalhado | `prep` | 2× |  |
| Alternar | `tog` | 2× |  |
| Português / English / Español | `uilang-set` | 3× |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Minha conta · Meu perfil**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Trocar foto | arquivo |  |  |  |
| Nome completo | texto |  |  |  |
| Como quer ser chamada | texto |  |  |  |
| CPF | texto |  |  |  |
| Data de nascimento | texto |  |  |  |
| E-mail | texto |  |  |  |
| Celular | texto |  |  |  |
| Profissão * | lista | Médico / Enfermeiro / Técnico de enfermagem / Fisioterapeuta / Terapeuta ocupacional / Nutricionista / Psicólogo / Fonoaudiólogo … (14 opções) |  |  |
| Especialidade * | lista | Clínico geral / Anestesiologista / Cardiologista / Cirurgião geral / Dermatologista / Endocrinologista / Gastroenterologista / Ginecologista … (17 opções) |  |  |
| Tipo de registro * | lista | CRM / COREN / CREFITO / CRN / CRP / CRFa / CRO / CRF … (12 opções) |  |  |
| Número do registro * | texto |  |  |  |
| UF * | lista | SP / RJ / MG / PR / RS / BA / AM |  |  |
| Usuário de prontuário | texto |  |  |  |
| Aceito receber novidades da Lya por e-mail e telefone Dá para cancelar | liga e desliga |  |  |  |
| Li e aceito os Termos de uso e a Política de privacidade da Lya Aceito | liga e desliga |  |  |  |
| Enviar imagem | arquivo |  |  |  |

**Minha conta · Personalização**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Agente padrão | lista | Clínica Médica / Gastroenterologia / Cardiologia / Dermatologia |  |  |
| Microfone | lista | Jabra Speak 510 · USB / Microfone interno |  |  |
| Idioma de entrada | lista | Português (Brasil) / Detectar automaticamente / Inglês / Espanhol |  |  |
| Idioma de saída | lista | Português (Brasil) / Inglês / Espanhol |  |  |

## 6. Quem acessa

Permissão no protótipo: `livre`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Todos os perfis. O usuário de prontuário é definido pelo administrador.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] O e-mail é o login; a tela avisa isso abaixo do campo.
- [ ] CPF só para leitura: só o administrador altera.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
