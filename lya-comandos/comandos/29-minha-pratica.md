# Comando 29 de 48 · Minha prática

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** O que a Lya aprendeu com o médico e um retrato da prática dele.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `pratica-est.webp`, `pratica-num.webp`, `pratica-pac.webp`, `pratica-tra.webp`, `pratica-ret.webp`.
- Leia `lya-comandos/medidas/29-minha-pratica.md` e `lya-comandos/textos/29-minha-pratica.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `conta`: abra o arquivo no navegador com `#conta` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Perfil do médico: relatório com a cara de quem atende". O arquivo é grande: procure pelo título, não leia inteiro.
- Esta tela não existe hoje no projeto: criar. Localize antes os componentes parecidos que dá para reaproveitar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Segundo nível de abas com cinco partes; bloco de até 1180 px.
- Meu estilo: dois interruptores no topo e uma linha por assunto, com a origem (Você definiu, Lya aprendeu ou Regra da Lya).
- Barras horizontais para percentuais; nada de pizza.

**Cuidados neste projeto**

- Só construir a tela com dados de exemplo tipados até a API existir, atrás de uma chave desligada.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Meu estilo | `pratica-est.webp` | Médico |  |
| Em números | `pratica-num.webp` | Médico |  |
| Pacientes | `pratica-pac.webp` | Médico |  |
| Tratamentos e registro | `pratica-tra.webp` | Médico |  |
| Retrospectiva | `pratica-ret.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Minha prática · Meu estilo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `pr-apply` |  |  |
| Alternar | `pr-learn` |  |  |
| Editar / Adicionar o que a Lya deve saber | `pr-edit` | 8× |  |
| Apagar Atuação / Apagar Estilo do texto / Apagar Exames que mais pede / Apagar Diagnósticos mais frequentes / Apagar Seções que costuma cortar / Apagar Como escreve a conduta / Apagar Siglas que usa | `pr-del` | 7× |  |
| Apagar o que a Lya aprendeu | `pr-clear` |  |  |

**Minha prática · Retrospectiva**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Ver um exemplo / Baixar resumo em PDF | `toast` | 2× |  |

## 6. Quem acessa

Permissão no protótipo: `livre`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Só faz sentido para quem atende. No protótipo a aba aparece para todos os perfis (veja Pendências).

## 7. Back-end

- Função nova: perfil do médico, atualização diária e API.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Minha prática para quem não atende: Definir se Auditoria e Integração TI veem a aba. (com Produto)
- Nome da área de configuração da Lya por profissional: Confirmar o nome. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Nada aqui traz nome, documento ou dado de um paciente.
- [ ] Alergias e doses sempre entram no relatório e não podem ser desligadas.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
