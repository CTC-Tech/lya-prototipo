# Comando 33 de 48 · Entrar na Lya

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Entrada com Google ou com e-mail e senha.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `login.webp`, `login-forgot.webp`, `login-reset.webp`, `login-code.webp`, `login-su1.webp`, `login-su2.webp`, `login-google.webp`, `login-org.webp`.
- Leia `lya-comandos/medidas/33-login.md` e `lya-comandos/textos/33-login.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `login`. Ela depende de um passo anterior: saia da conta pelo menu do usuário.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "01 · Entrada"; "01 · Esqueci minha senha e entrar com Google"; "01 · Mapa completo do login: estados, mensagens e saídas"; "01 · Criar conta (médico particular, B2C)"; "01 · Sessão de 1 hora". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Duas metades: foto com a frase de apoio à esquerda (cerca de 60%) e formulário centralizado à direita.
- Ordem do formulário: logo, Continuar com Google, e-mail, senha, Esqueci minha senha, Entrar, Criar conta.
- O aviso "Por segurança, a sessão termina após 1 hora" fica logo abaixo de Entrar.

**Cuidados neste projeto**

- Só o visual muda: não alterar o fluxo de acesso nem a verificação em duas etapas.
- Página de senha e código: nunca registrar valores em log.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Entrada | `login.webp` | Médico |  |
| Esqueci a senha | `login-forgot.webp` | Médico |  |
| Código e nova senha | `login-reset.webp` | Médico | A senha nova mostra as regras e marca as já cumpridas. |
| Verificação em duas etapas | `login-code.webp` | Médico |  |
| Criar conta · e-mail | `login-su1.webp` | Médico |  |
| Criar conta · código do e-mail | `login-su2.webp` | Médico |  |
| Google | `login-google.webp` | Médico | Simula a janela do Google: no produto, é a tela do próprio Google. |
| Escolher organização | `login-org.webp` | Médico | Só para quem tem mais de uma. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Entrar na Lya**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Continuar com Google | `lg-google` |  |  |
| Esqueci minha senha | `lg-forgot` |  |  |
| Entrar | `lg-cred` |  |  |
| Criar conta | `lg-su` |  |  |

**Entrar · Esqueci a senha**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar | `lg-back` |  |  |
| Enviar código | `lg-fsend` |  |  |

**Entrar · Código e nova senha**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar senha | `lg-eye` | 2× |  |
| Alterar senha | `lg-reset` |  | algum desativado neste estado |
| Voltar | `lg-forgot-back` |  |  |
| Reenviar código | `lg-resend` |  |  |

**Entrar · Verificação em duas etapas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar | `lg-back` |  |  |
| Confirmar | `lg-code` |  |  |
| Perdi o acesso ao app | `toast` |  |  |

**Criar conta · E-mail**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cadastrar com Google | `lg-google-su` |  |  |
| Continuar | `lg-su1` |  | algum desativado neste estado |
| Voltar | `lg-back` |  |  |
| Termos de Serviço / Política de Privacidade | `toast` | 2× |  |

**Criar conta · Seus dados**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Confirmar e-mail | `lg-su2` |  |  |
| Reenviar código | `lg-resend` |  |  |
| Voltar | `lg-sup` |  |  |

**Entrar com Google**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar | `lg-back` |  |  |
| Dra. Helena Duarte helena.duarte@exemplo.com.br / HD Helena (conta pessoal) helena.d.pessoal@pessoal.example / Usar outra conta | `lg-gacc` | 3× |  |

**Entrar · Escolher organização**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar ao login | `lg-back` |  |  |
| HA Hospital Aurora Administrador · 3 unidades / HA Hospital Aurora Médico · Clínica Médica / CD Consultório Dra. Helena Médico particular · plano Gratuit | `lg-org` | 3× |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Entrar na Lya**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| E-mail | e-mail |  |  |  |
| Senha | senha |  |  |  |

**Entrar · Esqueci a senha**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| E-mail | e-mail |  | nome@instituicao.com.br |  |

**Entrar · Código e nova senha**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Código | texto |  | 000000 |  |
| Nova senha | senha |  |  |  |
| Confirmar nova senha | senha |  |  |  |

**Entrar · Verificação em duas etapas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Código | texto |  | 000000 |  |

**Criar conta · E-mail**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| E-mail | e-mail |  |  |  |

**Criar conta · Seus dados**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Código | texto |  | 000000 |  |

## 6. Quem acessa

Permissão no protótipo: `livre`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Igual para todos. Depois de entrar, cada perfil abre a tela inicial dele (veja Acesso por perfil).

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Sem barra lateral nesta tela.
- [ ] Erro de login aparece junto do campo, sem janela.
- [ ] Todos os passos usam a mesma moldura: a foto fica parada e só o formulário troca, sempre com Voltar.
- [ ] A resposta de Esqueci minha senha é a mesma, exista ou não a conta.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
