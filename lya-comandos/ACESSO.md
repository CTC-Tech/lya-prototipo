# Quem acessa cada tela

| Tela | Permissão | Adm. produto | Adm. organização | Gestor | Médico | Enfermagem | Auditoria | Integração TI | B2C |
|---|---|---|---|---|---|---|---|---|---|
| Início | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Preparar atendimento | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Fale com a Lya | `at_chat` | sim | sim | sim | sim | – | – | – | sim |
| Base de conhecimento | `sa_list` | sim | sim | sim | – | – | sim | – | sim |
| Atendimento anterior | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Atendimento ao vivo | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Relatório | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Histórico | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Versões dos documentos | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Pacientes | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Ficha do paciente | `clin` | sim | sim | sim | sim | sim | sim | – | sim |
| Prompts | `sa_list` | sim | sim | sim | – | – | sim | – | sim |
| Novo Prompt | `sa_criar` | sim | sim | sim | – | – | – | – | sim |
| Editor de Prompt | `sa_ver` | sim | sim | sim | – | – | sim | – | sim |
| Agentes | `as_list` | sim | sim | sim | – | – | sim | – | sim |
| Editor de agente | `as_ver` | sim | sim | sim | – | – | sim | – | sim |
| Usuários | `us_list` | sim | sim | sim | – | – | sim | sim | – |
| Editar usuário | `us_list` | sim | sim | sim | – | – | sim | sim | – |
| Adicionar usuário | `us_criar` | sim | sim | – | – | – | – | – | – |
| Perfis e permissões | `us_perm` | sim | sim | – | – | – | – | – | – |
| Grupos | `gr_list` | sim | sim | sim | – | – | sim | – | – |
| Editar perfil | `us_perm` | sim | sim | – | – | – | – | – | – |
| Novo perfil | `us_perm` | sim | sim | – | – | – | – | – | – |
| Editar grupo | `gr_ver` | sim | sim | sim | – | – | sim | – | – |
| Novo grupo | `gr_criar` | sim | sim | – | – | – | – | – | – |
| Mapa de acesso | `aud_view` | sim | sim | sim | – | – | sim | – | – |
| Auditoria | `aud_view` | sim | sim | sim | – | – | sim | – | – |
| Relatórios | `rel_view` | sim | sim | sim | – | – | sim | – | – |
| Integração | `int_view` | sim | sim | – | – | – | sim | sim | – |
| Centro cirúrgico | `cp_list` | sim | sim | sim | – | – | – | – | – |
| Tabelas clínicas | `ex_list` | sim | sim | sim | – | – | sim | – | – |
| Fluxos | `fx_list` | sim | sim | sim | – | – | sim | – | – |
| Editar fluxo | `fx_ver` | sim | sim | sim | – | – | sim | – | – |
| Configurações | `cfg` | sim | sim | sim | – | – | sim | sim | sim |
| Minha conta | `livre` | sim | sim | sim | sim | sim | sim | sim | sim |
| Suporte | `sup_list` | sim | sim | sim | sim | sim | sim | sim | sim |
| Ajuda | `livre` | sim | sim | sim | sim | sim | sim | sim | sim |
| Planos | `livre` | sim | sim | sim | sim | sim | sim | sim | sim |
| Novo paciente | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Questionário | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Calculadoras | `sa_list` | sim | sim | sim | – | – | sim | – | sim |

## Ações que mais mudam entre perfis

| Ação | Permissão | Adm. produto | Adm. organização | Gestor | Médico | Enfermagem | Auditoria | Integração TI | B2C |
|---|---|---|---|---|---|---|---|---|---|
| Ver atendimentos da organização | `at_org` | sim | sim | sim | – | – | sim | – | – |
| Atender (criar atendimentos) | `at_criar` | sim | sim | sim | sim | sim | – | – | sim |
| Ver transcrição no histórico | `at_trhist` | sim | sim | sim | sim | – | sim | – | sim |
| Criar Prompts | `sa_criar` | sim | sim | sim | – | – | – | – | sim |
| Publicar Prompt para a equipe | `sa_pub` | sim | sim | sim | – | – | – | – | sim |
| Criar Prompts de tempo real e Função agente | `sa_rt` | sim | – | – | – | – | – | – | – |
| Criar Checklist de tempo real | `sa_chk` | sim | sim | sim | – | – | – | – | sim |
| Criar agentes | `as_criar` | sim | sim | sim | – | – | – | – | sim |
| Editar agentes | `as_edit` | sim | sim | sim | – | – | – | – | sim |
| Criar usuários | `us_criar` | sim | sim | – | – | – | – | – | – |
| Gerenciar permissões | `us_perm` | sim | sim | – | – | – | – | – | – |
| Criar grupos | `gr_criar` | sim | sim | – | – | – | – | – | – |
| Ver conteúdo do payload | `int_payload` | – | – | – | – | – | – | sim | – |
| Ver relatórios | `rel_view` | sim | sim | sim | – | – | sim | – | – |
| Ver auditoria | `aud_view` | sim | sim | sim | – | – | sim | – | – |
| Enviar e ler exames | `at_exam` | sim | sim | sim | sim | sim | – | – | sim |
| Editar mapeamentos de integração | `int_map` | sim | sim | – | – | – | – | sim | – |
| Ver Siglário e Abreviaturas | `sg_list` | sim | sim | sim | – | – | – | – | – |
| Editar Siglário e Abreviaturas | `sg_edit` | sim | sim | sim | – | – | – | – | – |
