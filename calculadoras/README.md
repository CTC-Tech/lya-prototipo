# Calculadoras clínicas da Lya · especificação para construir

Gerado a partir do protótipo. São as 74 calculadoras do catálogo e as 4 escalas que acompanham o caso (SCORAD, PASI, Truelove e Witts, Mayo parcial).

- `calculadoras-lya.js`: campos, pontos e cálculos prontos para usar, sem dependências. `lyaCalcular("bmi", {w: 70, h: 175})` devolve valor, unidade e leitura.
- Este arquivo: os mesmos campos em tabela, o código de cada conta e um caso de teste por calculadora.

**Antes de usar com paciente, um médico precisa validar.** Os casos de teste mostram o que o protótipo calcula hoje. Servem para conferir se a construção ficou igual, e não provam que a conta está clinicamente certa.

## Como construir

1. **A conta é feita no front, por código.** A Lya (modelo) nunca calcula. Não há custo de modelo nem espera.
2. **Cada calculadora é um dado:** chave, lista de campos e uma função `run`. A tela é uma só e se monta a partir dos campos.
3. **Tipos de campo:** número com unidade, escolha única, marcar critério (soma pontos), data e texto.
4. **Resultado ao digitar**, assim que os obrigatórios estiverem preenchidos. Faltando algo, mostrar o que falta. Calculadora só de marcação não mostra resultado antes do primeiro toque.
5. **Preenchimento automático sempre visível e editável:** selo "Cadastro" (ou a origem) no campo. Se o médico mudar, o selo vira "Editado". Sem atendimento (Início), nada vem preenchido e o resultado não vai para relatório.
6. **Adicionar ao relatório** só por clique do médico, na seção configurada, com o texto `Nome: valor unidade · leitura`.
7. **Unidades do Brasil** (mg/dL, g/dL, mEq/L). Se o dado vier em outra unidade, converter antes, nunca presumir.
8. **Versionar:** gravar no atendimento os valores usados, o resultado, a versão da calculadora, quem e quando.

## O que depende do back

| Item | Precisa de back | Observação |
|---|---|---|
| Calcular e mostrar | Não | Tudo no front |
| Idade, sexo, peso e altura do cadastro | Não, se o front já recebe | Confirmar com o back |
| Ligar e desligar por organização e por agente | Sim | Tela Calculadoras |
| Guardar o resultado no atendimento e auditoria | Sim | Ver item 8 |
| Puxar exames de Dados Clínicos | Sim | Segunda fase; exige conferir unidade e data do exame |
| Captar valores da fala | Sim, usa modelo | Segunda fase; sempre pedir confirmação |

Viabilidade: alta para a primeira fase (cálculo, preenchimento do cadastro, manual e inclusão no relatório).

## Conferido na tela da Heidi em 28/12/2026 (o que não copiar)

| Onde | Na Heidi | Na Lya |
|---|---|---|
| Paracetamol e 9 conversores de unidade | Só a fórmula, sem campos para preencher | Têm campos e resultado |
| APGAR | Caixas de marcar com "-2" | Cinco escolhas de 0 a 2 |
| Charlson | 1 ponto para doença hepática moderada ou grave, diabetes com complicação, tumor e metástase | Pesos originais: 3, 2, 2 e 6 |
| HAS-BLED | Álcool e remédio somam 1 juntos | 1 ponto cada |
| GRACE | Parada e marcadores aparecem duas vezes | Uma vez |
| Unidades | Misturam SI e convencional; no cálcio corrigido os campos não batem com a fórmula | mg/dL e g/dL |

## Validação

Calculadoras dadas como ok pela Erika em 28/12/2026; nenhuma aparece mais como "Revisar" no protótipo. Pontos observados antes disso, para o dev conferir ao construir:

- **Framingham:** o protótipo calcula risco cardiovascular geral em 10 anos (D'Agostino, 2008, com diabetes), mas o catálogo cita Wilson, 1998. A Heidi mostra hoje outra versão (só doença coronária, ATP III). Escolher uma e acertar a referência.
- **SOFA:** o protótipo usa a versão SOFA-2 (2025), e a referência do catálogo ainda é a de 1996. Conferir também o caso de ECMO respiratória.
- **Cortes e textos de leitura** de todas as calculadoras, em especial HOMA-IR (2,7), ânion gap (8 a 12) e as doses de paracetamol.
- **Morfina equivalente:** não inclui fentanil transdérmico.
- **PSI:** exame não preenchido conta como normal.
- **Idade gestacional:** o protótipo fixa a data de referência; na Lya, usar a data do dia.
- **Business Math** não é clínica. Sugestão: deixar fora.
- **Referências** citadas no catálogo: conferir cada uma na publicação original.

## Índice

- **Cardiologia:** `dasi`, `ascvd`, `cha2ds2_vasc`, `framingham`, `grace_acs`, `has_bled`, `heart_score`, `rcri`, `qtc`, `qtc_framingham`, `qtc_fridericia`, `qtc_hodges`, `qtc_rautaharju`
- **Renal e eletrólitos:** `albumin_corrected_anion_gap`, `albumin_corrected_delta_gap`, `albumin_corrected_delta_ratio`, `anion_gap`, `corrected_calcium`, `creatinine_clearance`, `delta_gap`, `delta_ratio`, `egfr`, `fena`, `ldl`, `mdrd_gfr`, `serum_osmolality`, `sodium_correction`, `free_water_deficit`
- **Terapia intensiva:** `apache_ii`, `charlson`, `gcs`, `glasgow_blatchford`, `nihss`, `sirs`, `sofa`
- **Saúde mental:** `gad7`, `phq9`
- **Hematologia:** `caprini`, `padua`, `wells_dvt`, `wells_pe`, `perc`
- **Respiratório e infecção:** `centor`, `curb65`, `feverpain`, `psi`
- **Fígado:** `child_pugh`, `meld_na`, `fib4`
- **Metabólico:** `homa_ir`
- **Obstetrícia:** `estimated_due_date`, `gestational_age`
- **Pediatria:** `apgar`, `pecarn`, `maintenance_fluids`
- **Perioperatório e anestesia:** `stop_bang`
- **Dose de medicamentos:** `morphine_milligram_equivalents`, `paracetamol_dose`, `steroid_conversion`
- **Medidas e conversões:** `adjusted_body_weight`, `bmi`, `bsa`, `ideal_body_weight`, `map`, `concentration_convert`, `height_convert`, `mass_convert`, `meq_convert`, `mole_convert`, `pressure_convert`, `temperature_convert`, `volume_convert`, `weight_convert`
- **Outros:** `business_math`
- **Escalas do caso · derm:** `scorad`, `pasi`
- **Escalas do caso · rcu:** `tw`, `mayo`

## Cardiologia

### DASI · `dasi`

Referência: Hlatky MA, et al. Am J Cardiol. 1989;64(5):304-310

Texto no topo: Marque o que o paciente consegue fazer.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Cuidar de si (comer, vestir-se, tomar banho) | marcar |  | +2.75 |  | opcional |
| `c1` | Andar dentro de casa | marcar |  | +1.75 |  | opcional |
| `c2` | Andar 1 a 2 quarteirões no plano | marcar |  | +2.75 |  | opcional |
| `c3` | Subir um lance de escada ou uma ladeira | marcar |  | +5.5 |  | opcional |
| `c4` | Correr uma distância curta | marcar |  | +8 |  | opcional |
| `c5` | Trabalho leve em casa (tirar pó, lavar louça) | marcar |  | +2.7 |  | opcional |
| `c6` | Trabalho moderado em casa (aspirar, varrer) | marcar |  | +3.5 |  | opcional |
| `c7` | Trabalho pesado em casa (esfregar o chão, erguer móveis) | marcar |  | +8 |  | opcional |
| `c8` | Trabalho no quintal | marcar |  | +4.5 |  | opcional |
| `c9` | Ter relações sexuais | marcar |  | +5.25 |  | opcional |
| `c10` | Lazer moderado (bicicleta, dança) | marcar |  | +6 |  | opcional |
| `c11` | Esporte intenso (natação, corrida) | marcar |  | +7.5 |  | opcional |

```js
(v,s)=>{const vo=.43*s+9.6;return [fmt(s,2),"pontos",`VO₂ pico estimado ${fmt(vo,1)} mL/kg/min · ${fmt(vo/3.5,1)} METs`]}
```

Teste: Cuidar de si (comer, vestir-se, tomar banho) = marcado; Andar dentro de casa = marcado → **4,50 pontos · VO₂ pico estimado 11,5 mL/kg/min · 3,3 METs**

### ASCVD Risk · `ascvd`

Referência: Goff DC Jr, et al. Circulation. 2014;129(25 Suppl 2):S49-S73

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `raca` | Raça usada na fórmula | escolha única |  | Branca / Negra |  | sim |
| `ct` | Colesterol total | número | mg/dL |  |  | sim |
| `hdl` | HDL | número | mg/dL |  |  | sim |
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `trat` | Em tratamento para pressão | marcar |  |  |  | opcional |
| `fuma` | Fuma atualmente | marcar |  |  |  | opcional |
| `dm` | Diabetes | marcar |  |  |  | opcional |

```js
v=>{if(v.age<40||v.age>79)return "A fórmula vale de 40 a 79 anos.";const a=Math.log(v.age),t=Math.log(v.ct),h=Math.log(v.hdl),p=Math.log(v.pas),s=+v.fuma,d=+v.dm,tr=v.trat;let x,m,S0;
     if(v.sex==="F"&&v.raca==="b"){x=-29.799*a+4.884*a*a+13.540*t-3.114*a*t-13.578*h+3.149*a*h+(tr?2.019:1.957)*p+7.574*s-1.665*a*s+.661*d;m=-29.18;S0=.9665}
     else if(v.sex==="F"){x=17.114*a+.940*t-18.920*h+4.475*a*h+(tr?29.291*p-6.432*a*p:27.820*p-6.087*a*p)+.691*s+.874*d;m=86.61;S0=.9533}
     else if(v.raca==="b"){x=12.344*a+11.853*t-2.664*a*t-7.990*h+1.769*a*h+(tr?1.797:1.764)*p+7.837*s-1.795*a*s+.658*d;m=61.18;S0=.9144}
     else{x=2.469*a+.302*t-.307*h+(tr?1.916:1.809)*p+.549*s+.645*d;m=19.54;S0=.8954}
     const r=(1-Math.pow(S0,Math.exp(x-m)))*100;return [fmt(r,1),"% em 10 anos",r<5?"Risco baixo.":r<7.5?"Risco limítrofe.":r<20?"Risco intermediário.":"Risco alto."]}
```

Teste: Idade = 60; Sexo = Masculino; Raça usada na fórmula = Negra; Colesterol total = 200; HDL = 45; PA sistólica = 130; Em tratamento para pressão = marcado; Fuma atualmente = marcado → **23,3 % em 10 anos · Risco alto.**

### CHA₂DS₂-VASc · `cha2ds2_vasc`

Referência: Lip GY, et al. Chest. 2010;137(2):263-272

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `c0` | Insuficiência cardíaca ou disfunção do VE | marcar |  | +1 |  | opcional |
| `c1` | Hipertensão | marcar |  | +1 |  | opcional |
| `c2` | Diabetes | marcar |  | +1 |  | opcional |
| `c3` | AVC, AIT ou tromboembolismo prévio | marcar |  | +2 |  | opcional |
| `c4` | Doença vascular | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s+(v.age>=75?2:v.age>=65?1:0)+(v.sex==="F"?1:0),[[0,"Risco baixo de AVC."],[1,"Risco baixo a moderado de AVC."]],"Risco moderado a alto: avaliar anticoagulação.")
```

Teste: Idade = 60; Sexo = Masculino; Insuficiência cardíaca ou disfunção do VE = marcado; Hipertensão = marcado → **2 pontos · Risco moderado a alto: avaliar anticoagulação.**

### Framingham Risk · `framingham`

Referência: Wilson PW, et al. Circulation. 1998;97(18):1837-1847

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `ct` | Colesterol total | número | mg/dL |  |  | sim |
| `hdl` | HDL | número | mg/dL |  |  | sim |
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `trat` | Em tratamento para pressão | marcar |  |  |  | opcional |
| `fuma` | Fuma atualmente | marcar |  |  |  | opcional |
| `dm` | Diabetes | marcar |  |  |  | opcional |

```js
v=>{if(v.age<30||v.age>74)return "A fórmula vale de 30 a 74 anos.";const M=v.sex==="M",a=Math.log(v.age),t=Math.log(v.ct),h=Math.log(v.hdl),p=Math.log(v.pas);
     const x=M?3.06117*a+1.12370*t-.93263*h+(v.trat?1.99881:1.93303)*p+.65451*v.fuma+.57367*v.dm-23.9802:2.32888*a+1.20904*t-.70833*h+(v.trat?2.82263:2.76157)*p+.52873*v.fuma+.69154*v.dm-26.1931;
     const r=(1-Math.pow(M?.88936:.95012,Math.exp(x)))*100;return [fmt(r,1),"% em 10 anos",r<10?"Risco baixo de doença cardiovascular.":r<20?"Risco intermediário.":"Risco alto."]}
```

Teste: Idade = 60; Sexo = Masculino; Colesterol total = 200; HDL = 45; PA sistólica = 130; Em tratamento para pressão = marcado; Fuma atualmente = marcado → **36,1 % em 10 anos · Risco alto.**

### GRACE ACS · `grace_acs`

Referência: Fox KA, et al. BMJ. 2006;333(7578):1091

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |
| `killip` | Classe Killip | escolha única |  | I · sem congestão / II · estertores ou B3 / III · edema agudo de pulmão / IV · choque cardiogênico |  | sim |
| `st` | Desvio do segmento ST | marcar |  | +28 |  | opcional |
| `mk` | Marcadores cardíacos elevados | marcar |  | +14 |  | opcional |
| `pcr` | Parada cardíaca na admissão | marcar |  | +39 |  | opcional |

```js
(v,s)=>{const x=s+v.killip+faixa(v.age,[[29,0],[39,8],[49,25],[59,41],[69,58],[79,75],[89,91]],100)+faixa(v.fc,[[50,0],[69,3],[89,9],[109,15],[149,24],[199,38]],46)+faixa(v.pas,[[80,58],[99,53],[119,43],[139,34],[159,24],[199,10]],0)+faixa(v.cr,[[.39,1],[.79,4],[1.19,7],[1.59,10],[1.99,13],[3.99,21]],28);
     return sc(x,[[108,"Risco baixo de óbito hospitalar."],[140,"Risco intermediário de óbito hospitalar."]],"Risco alto de óbito hospitalar.")}
```

Teste: Idade = 60; Frequência cardíaca = 90; PA sistólica = 130; Creatinina = 1.2; Classe Killip = II · estertores ou B3; Desvio do segmento ST = marcado; Marcadores cardíacos elevados = marcado → **179 pontos · Risco alto de óbito hospitalar.**

### HAS-BLED · `has_bled`

Referência: Pisters R, et al. Chest. 2010;138(5):1093-1100

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Hipertensão não controlada (PAS acima de 160) | marcar |  | +1 |  | opcional |
| `c1` | Função renal alterada (diálise, transplante, creatinina acima de 2,26 mg/dL) | marcar |  | +1 |  | opcional |
| `c2` | Função hepática alterada (cirrose ou exames muito elevados) | marcar |  | +1 |  | opcional |
| `c3` | AVC prévio | marcar |  | +1 |  | opcional |
| `c4` | Sangramento prévio ou predisposição | marcar |  | +1 |  | opcional |
| `c5` | INR instável | marcar |  | +1 |  | opcional |
| `c6` | Idade acima de 65 anos | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c7` | Uso de antiplaquetário ou anti-inflamatório | marcar |  | +1 |  | opcional |
| `c8` | Excesso de álcool | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s,[[1,"Risco baixo de sangramento."],[2,"Risco moderado de sangramento."]],"Risco alto de sangramento: corrigir o que for possível.")
```

Teste: Hipertensão não controlada (PAS acima de 160) = marcado; Função renal alterada (diálise, transplante, creatinina acima de 2,26 mg/dL) = marcado → **2 pontos · Risco moderado de sangramento.**

### HEART Score · `heart_score`

Referência: Six AJ, et al. Neth Heart J. 2008;16(6):191-196

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `h` | História | escolha única |  | Pouco suspeita / Moderadamente suspeita / Muito suspeita |  | sim |
| `e` | ECG | escolha única |  | Normal / Alteração inespecífica de repolarização / Desvio significativo do ST |  | sim |
| `a` | Idade | escolha única |  | Menos de 45 anos / 45 a 64 anos / 65 anos ou mais | Cadastro (por regra) | sim |
| `f` | Fatores de risco | escolha única |  | Nenhum / 1 ou 2 / 3 ou mais, ou doença aterosclerótica |  | sim |
| `t` | Troponina | escolha única |  | Normal / 1 a 3 vezes o limite / Mais de 3 vezes o limite |  | sim |

```js
v=>sc(soma(v,["h","e","a","f","t"]),[[3,"Risco baixo de evento cardíaco."],[6,"Risco moderado: observar e investigar."]],"Risco alto: avaliar estratégia invasiva.")
```

Teste: História = Moderadamente suspeita; ECG = Alteração inespecífica de repolarização; Idade = 45 a 64 anos; Fatores de risco = 1 ou 2; Troponina = 1 a 3 vezes o limite → **5 pontos · Risco moderado: observar e investigar.**

### RCRI · `rcri`

Referência: Lee TH, et al. Circulation. 1999;100(10):1043-1049

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Cirurgia de alto risco | marcar |  | +1 |  | opcional |
| `c1` | Doença isquêmica do coração | marcar |  | +1 |  | opcional |
| `c2` | Insuficiência cardíaca | marcar |  | +1 |  | opcional |
| `c3` | Doença cerebrovascular (AVC ou AIT) | marcar |  | +1 |  | opcional |
| `c4` | Diabetes em uso de insulina | marcar |  | +1 |  | opcional |
| `c5` | Creatinina pré-operatória acima de 2,0 mg/dL | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s,[[0,"Classe I: risco cardíaco muito baixo."],[1,"Classe II: risco baixo."],[2,"Classe III: risco moderado."]],"Classe IV: risco alto.")
```

Teste: Cirurgia de alto risco = marcado; Doença isquêmica do coração = marcado → **2 pontos · Classe III: risco moderado.**

### QTc · `qtc`

Referência: Bazett HC. Heart. 1920;7:353-370

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `qt` | Intervalo QT | número | ms |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |

```js
(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}
```

Teste: Intervalo QT = 400; Frequência cardíaca = 90 → **490 ms · Prolongado.**

### QTc (Framingham) · `qtc_framingham`

Referência: Sagie A, et al. Am J Cardiol. 1992;70(7):797-801

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `qt` | Intervalo QT | número | ms |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |

```js
(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}
```

Teste: Intervalo QT = 400; Frequência cardíaca = 90 → **451 ms · Prolongado para homens; limite para mulheres.**

### QTc (Fridericia) · `qtc_fridericia`

Referência: Fridericia LS. Acta Med Scand. 1920;53:469-486

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `qt` | Intervalo QT | número | ms |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |

```js
(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}
```

Teste: Intervalo QT = 400; Frequência cardíaca = 90 → **458 ms · Prolongado para homens; limite para mulheres.**

### QTc (Hodges) · `qtc_hodges`

Referência: Hodges M, et al. Cardiac Pacing: Proceedings. 1983

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `qt` | Intervalo QT | número | ms |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |

```js
(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}
```

Teste: Intervalo QT = 400; Frequência cardíaca = 90 → **453 ms · Prolongado para homens; limite para mulheres.**

### QTc (Rautaharju) · `qtc_rautaharju`

Referência: Rautaharju PM, et al. Can J Cardiol. 2014;30(9):976-982

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `qt` | Intervalo QT | número | ms |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |

```js
(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}
```

Teste: Intervalo QT = 400; Frequência cardíaca = 90 → **467 ms · Prolongado.**

## Renal e eletrólitos

### Albumin-Corrected Anion Gap · `albumin_corrected_anion_gap`

Referência: Figge J, et al. J Lab Clin Med. 1998;131(5):448-454

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |
| `alb` | Albumina | número | g/dL |  |  | sim |

```js
v=>{const x=agc(v);return [fmt(x,1),"mEq/L",x>12?"Elevado após corrigir pela albumina.":"Sem elevação após corrigir pela albumina."]}
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18; Albumina = 3 → **20,5 mEq/L · Elevado após corrigir pela albumina.**

### Albumin-Corrected Delta Gap · `albumin_corrected_delta_gap`

Referência: Figge J, et al. J Lab Clin Med. 1998;131(5):448-454

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |
| `alb` | Albumina | número | g/dL |  |  | sim |

```js
v=>{const x=agc(v)-12;return [fmt(x,1),"mEq/L","Variação do ânion gap corrigido em relação a 12."]}
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18; Albumina = 3 → **8,5 mEq/L · Variação do ânion gap corrigido em relação a 12.**

### Albumin-Corrected Delta Ratio · `albumin_corrected_delta_ratio`

Referência: Figge J, et al. J Lab Clin Med. 1998;131(5):448-454

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |
| `alb` | Albumina | número | g/dL |  |  | sim |

```js
v=>dratio(agc(v),v.hco)
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18; Albumina = 3 → **1,42 · Sugere acidose com ânion gap alto.**

### Anion Gap · `anion_gap`

Referência: Kraut JA, Madias NE. Clin J Am Soc Nephrol. 2007;2(1):162-174

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |

```js
v=>{const x=ag(v);return [fmt(x,1),"mEq/L",x>12?"Elevado.":x<8?"Baixo.":"Normal (8 a 12)."]}
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18 → **18,0 mEq/L · Elevado.**

### Corrected Calcium · `corrected_calcium`

Referência: Payne RB, et al. Br Med J. 1973;4(5893):643-646

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `ca` | Cálcio total | número | mg/dL |  |  | sim |
| `alb` | Albumina | número | g/dL |  |  | sim |

```js
v=>{const x=v.ca+.8*(4-v.alb);return [fmt(x,1),"mg/dL",x>10.5?"Hipercalcemia.":x<8.5?"Hipocalcemia.":"Normal (8,5 a 10,5)."]}
```

Teste: Cálcio total = 8.5; Albumina = 3 → **9,3 mg/dL · Normal (8,5 a 10,5).**

### Creatinine Clearance · `creatinine_clearance`

Referência: Cockcroft DW, Gault MH. Nephron. 1976;16(1):31-41

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `w` | Peso | número | kg |  | Cadastro | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |

```js
v=>{if(!(v.cr>0))return null;const x=(140-v.age)*v.w/(72*v.cr)*(v.sex==="F"?.85:1);return [fmt(x,0),"mL/min",x>=90?"Função renal preservada.":x>=60?"Redução leve.":x>=30?"Redução moderada: revisar doses.":x>=15?"Redução grave: revisar doses.":"Falência renal."]}
```

Teste: Idade = 60; Sexo = Masculino; Peso = 70; Creatinina = 1.2 → **65 mL/min · Redução leve.**

### Delta Gap · `delta_gap`

Referência: Narins RG, Emmett M. Medicine (Baltimore). 1980;59(3):161-187

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |

```js
v=>{const x=ag(v)-12;return [fmt(x,1),"mEq/L","Variação do ânion gap em relação a 12."]}
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18 → **6,0 mEq/L · Variação do ânion gap em relação a 12.**

### Delta Ratio · `delta_ratio`

Referência: Haber RJ. Am J Med. 1991;91(6):591-599

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `cl` | Cloreto | número | mEq/L |  |  | sim |
| `hco` | Bicarbonato | número | mEq/L |  |  | sim |

```js
v=>dratio(ag(v),v.hco)
```

Teste: Sódio = 140; Cloreto = 104; Bicarbonato = 18 → **1,00 · Sugere acidose mista (ânion gap alto e normal).**

### eGFR (CKD-EPI) · `egfr`

Referência: Inker LA, et al. N Engl J Med. 2021;385(19):1737-1749

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |

```js
v=>{if(!(v.cr>0))return null;const F=v.sex==="F",k=F?.7:.9,al=F?-.241:-.302,x=142*Math.pow(Math.min(v.cr/k,1),al)*Math.pow(Math.max(v.cr/k,1),-1.2)*Math.pow(.9938,v.age)*(F?1.012:1);return [fmt(x,0),"mL/min/1,73 m²",faixa(-x,[[-90,"Estágio G1: normal ou elevada."],[-60,"Estágio G2: redução leve."],[-45,"Estágio G3a: redução leve a moderada."],[-30,"Estágio G3b: redução moderada a grave."],[-15,"Estágio G4: redução grave."]],"Estágio G5: falência renal.")]}
```

Teste: Idade = 60; Sexo = Masculino; Creatinina = 1.2 → **69 mL/min/1,73 m² · Estágio G2: redução leve.**

### FENa · `fena`

Referência: Espinel CH. JAMA. 1976;236(6):579-581

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `una` | Sódio na urina | número | mEq/L |  |  | sim |
| `pcr` | Creatinina no sangue | número | mg/dL |  |  | sim |
| `pna` | Sódio no sangue | número | mEq/L |  |  | sim |
| `ucr` | Creatinina na urina | número | mg/dL |  |  | sim |

```js
v=>{if(!(v.pna>0&&v.ucr>0))return null;const x=v.una*v.pcr/(v.pna*v.ucr)*100;return [fmt(x,2),"%",x<1?"Sugere causa pré-renal.":x>2?"Sugere lesão tubular.":"Indeterminado."]}
```

Teste: Sódio na urina = 20; Creatinina no sangue = 1.2; Sódio no sangue = 140; Creatinina na urina = 100 → **0,17 % · Sugere causa pré-renal.**

### LDL (Friedewald) · `ldl`

Referência: Friedewald WT, et al. Clin Chem. 1972;18(6):499-502

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `ct` | Colesterol total | número | mg/dL |  |  | sim |
| `hdl` | HDL | número | mg/dL |  |  | sim |
| `tg` | Triglicerídeos | número | mg/dL |  |  | sim |

```js
v=>{if(v.tg>=400)return "Friedewald não vale com triglicerídeos a partir de 400 mg/dL.";const x=v.ct-v.hdl-v.tg/5;return x<0?null:[fmt(x,0),"mg/dL",x<100?"Ótimo.":x<130?"Desejável.":x<160?"Limítrofe.":x<190?"Alto.":"Muito alto."]}
```

Teste: Colesterol total = 200; HDL = 45; Triglicerídeos = 150 → **125 mg/dL · Desejável.**

### MDRD GFR · `mdrd_gfr`

Referência: Levey AS, et al. Ann Intern Med. 2006;145(4):247-254

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |

```js
v=>{if(!(v.cr>0))return null;const x=175*Math.pow(v.cr,-1.154)*Math.pow(v.age,-.203)*(v.sex==="F"?.742:1);return [fmt(x,0),"mL/min/1,73 m²",x>=60?"Sem redução importante.":x>=30?"Redução moderada.":x>=15?"Redução grave.":"Falência renal."]}
```

Teste: Idade = 60; Sexo = Masculino; Creatinina = 1.2 → **62 mL/min/1,73 m² · Sem redução importante.**

### Serum Osmolality · `serum_osmolality`

Referência: Purssell RA, et al. J Toxicol Clin Toxicol. 2001;39(5):405-410

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio | número | mEq/L |  |  | sim |
| `gli` | Glicose | número | mg/dL |  |  | sim |
| `ur` | Ureia | número | mg/dL |  |  | sim |

```js
v=>{const x=2*v.na+v.gli/18+v.ur/6;return [fmt(x,0),"mOsm/kg",x>295?"Elevada.":x<275?"Baixa.":"Normal (275 a 295)."]}
```

Teste: Sódio = 140; Glicose = 100; Ureia = 50 → **294 mOsm/kg · Normal (275 a 295).**

### Sodium Correction · `sodium_correction`

Referência: Hillier TA, et al. Am J Med. 1999;106(4):399-403

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `na` | Sódio medido | número | mEq/L |  |  | sim |
| `gli` | Glicose | número | mg/dL |  |  | sim |

```js
v=>{const x=v.na+2.4*(v.gli-100)/100;return [fmt(x,0),"mEq/L",x>145?"Sódio corrigido alto.":x<135?"Sódio corrigido baixo.":"Sódio corrigido normal."]}
```

Teste: Sódio medido = 140; Glicose = 100 → **140 mEq/L · Sódio corrigido normal.**

### Free Water Deficit · `free_water_deficit`

Referência: Adrogue HJ, Madias NE. N Engl J Med. 2000;342(20):1493-1499

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `w` | Peso | número | kg |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `na` | Sódio atual | número | mEq/L |  |  | sim |
| `alvo` | Sódio desejado | número | mEq/L |  | Padrão | sim |

```js
v=>{if(!(v.alvo>0))return null;const x=(v.sex==="M"?.6:.5)*v.w*(v.na/v.alvo-1);return x<=0?"Sem déficit: o sódio não está acima do desejado.":[fmt(x,1),"L","Repor aos poucos, acompanhando o sódio."]}
```

Teste: Peso = 70; Sexo = Masculino; Sódio atual = 140; Sódio desejado = 140 → **Sem déficit: o sódio não está acima do desejado.**

## Terapia intensiva

### APACHE II · `apache_ii`

Referência: Knaus WA, et al. Crit Care Med. 1985;13(10):818-829

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `temp` | Temperatura | número | °C |  |  | sim |
| `pam` | PA média | número | mmHg |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |
| `fr` | Frequência respiratória | número | irpm |  |  | sim |
| `fio` | FiO₂ | número | % |  |  | sim |
| `aa` | Gradiente A-a | número | mmHg |  |  | sim (aparece se `fio>=50`) |
| `pao` | PaO₂ | número | mmHg |  |  | sim (aparece se `!(fio>=50)`) |
| `ph` | pH arterial | número |  |  |  | sim |
| `na` | Sódio | número | mEq/L |  |  | sim |
| `k` | Potássio | número | mEq/L |  |  | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |
| `ht` | Hematócrito | número | % |  |  | sim |
| `leu` | Leucócitos | número | mil/mm³ |  |  | sim |
| `gcs` | Glasgow | número | 3 a 15 |  |  | sim |
| `cron` | Insuficiência grave de órgão ou imunossupressão | escolha única |  | Não / Sim · clínico ou cirurgia de urgência / Sim · cirurgia eletiva |  | sim |
| `ira` | Insuficiência renal aguda | marcar |  |  |  | opcional |

```js
v=>{const R=(x,t)=>t.find(y=>x<y[0])[1],I=Infinity;let x=R(v.temp,[[30,4],[32,3],[34,2],[36,1],[38.5,0],[39,1],[41,3],[I,4]])+R(v.pam,[[50,4],[70,2],[110,0],[130,2],[160,3],[I,4]])+R(v.fc,[[40,4],[55,3],[70,2],[110,0],[140,2],[180,3],[I,4]])+R(v.fr,[[6,4],[10,2],[12,1],[25,0],[35,1],[50,3],[I,4]]);
     x+=v.fio>=50?R(v.aa,[[200,0],[350,2],[500,3],[I,4]]):(v.pao>70?0:v.pao>=61?1:v.pao>=55?3:4);
     x+=R(v.ph,[[7.15,4],[7.25,3],[7.33,2],[7.5,0],[7.6,1],[7.7,3],[I,4]])+R(v.na,[[111,4],[120,3],[130,2],[150,0],[155,1],[160,2],[180,3],[I,4]])+R(v.k,[[2.5,4],[3,2],[3.5,1],[5.5,0],[6,1],[7,3],[I,4]]);
     x+=R(v.cr,[[.6,2],[1.5,0],[2,2],[3.5,3],[I,4]])*(v.ira?2:1)+R(v.ht,[[20,4],[30,2],[46,0],[50,1],[60,2],[I,4]])+R(v.leu,[[1,4],[3,2],[15,0],[20,1],[40,2],[I,4]])+Math.max(0,15-v.gcs)+R(v.age,[[45,0],[55,2],[65,3],[75,5],[I,6]])+v.cron;
     return sc(x,[[9,"Gravidade menor."],[19,"Gravidade intermediária."],[29,"Gravidade alta."]],"Gravidade muito alta.")}
```

Teste: Idade = 60; Temperatura = 37; PA média = 80; Frequência cardíaca = 90; Frequência respiratória = 20; FiO₂ = 30; Gradiente A-a = 250; PaO₂ = 75; pH arterial = 7.4; Sódio = 140; Potássio = 4; Creatinina = 1.2; Hematócrito = 40; Leucócitos = 9; Glasgow = 15; Insuficiência grave de órgão ou imunossupressão = Sim · clínico ou cirurgia de urgência; Insuficiência renal aguda = marcado → **8 pontos · Gravidade menor.**

### Charlson Comorbidity · `charlson`

Referência: Charlson ME, et al. J Chronic Dis. 1987;40(5):373-383

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `c0` | Infarto do miocárdio | marcar |  | +1 |  | opcional |
| `c1` | Insuficiência cardíaca | marcar |  | +1 |  | opcional |
| `c2` | Doença vascular periférica | marcar |  | +1 |  | opcional |
| `c3` | Doença cerebrovascular (AVC ou AIT) | marcar |  | +1 |  | opcional |
| `c4` | Demência | marcar |  | +1 |  | opcional |
| `c5` | DPOC | marcar |  | +1 |  | opcional |
| `c6` | Doença do tecido conjuntivo | marcar |  | +1 |  | opcional |
| `c7` | Úlcera péptica | marcar |  | +1 |  | opcional |
| `c8` | Doença hepática leve | marcar |  | +1 |  | opcional |
| `c9` | Doença hepática moderada ou grave | marcar |  | +3 |  | opcional |
| `c10` | Diabetes sem complicação | marcar |  | +1 |  | opcional |
| `c11` | Diabetes com complicação | marcar |  | +2 |  | opcional |
| `c12` | Hemiplegia | marcar |  | +2 |  | opcional |
| `c13` | Doença renal moderada ou grave | marcar |  | +2 |  | opcional |
| `c14` | Leucemia | marcar |  | +2 |  | opcional |
| `c15` | Linfoma | marcar |  | +2 |  | opcional |
| `c16` | Tumor sólido | marcar |  | +2 |  | opcional |
| `c17` | Tumor sólido com metástase | marcar |  | +6 |  | opcional |
| `c18` | AIDS | marcar |  | +6 |  | opcional |

```js
(v,s)=>sc(s+(v.age>=80?4:v.age>=70?3:v.age>=60?2:v.age>=50?1:0),[[0,"Sem comorbidade pontuada."],[2,"Carga de comorbidade leve."],[4,"Carga moderada."]],"Carga alta de comorbidade.")
```

Teste: Idade = 60; Infarto do miocárdio = marcado; Insuficiência cardíaca = marcado → **4 pontos · Carga moderada.**

### Glasgow Coma Scale · `gcs`

Referência: Teasdale G, Jennett B. Lancet. 1974;2(7872):81-84

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `o` | Abertura ocular | escolha única |  | 4 · espontânea / 3 · ao chamado / 2 · à dor / 1 · nenhuma |  | sim |
| `vb` | Resposta verbal | escolha única |  | 5 · orientado / 4 · confuso / 3 · palavras soltas / 2 · sons / 1 · nenhuma |  | sim |
| `m` | Resposta motora | escolha única |  | 6 · obedece comandos / 5 · localiza a dor / 4 · retira à dor / 3 · flexão anormal / 2 · extensão / 1 · nenhuma |  | sim |

```js
v=>sc(v.o+v.vb+v.m,[[8,"Alteração grave."],[12,"Alteração moderada."]],"Alteração leve ou normal.")
```

Teste: Abertura ocular = 3 · ao chamado; Resposta verbal = 4 · confuso; Resposta motora = 5 · localiza a dor → **12 pontos · Alteração moderada.**

### Glasgow-Blatchford · `glasgow_blatchford`

Referência: Blatchford O, et al. Lancet. 2000;356(9238):1318-1321

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `ur` | Ureia | número | mg/dL |  |  | sim |
| `hb` | Hemoglobina | número | g/dL |  |  | sim |
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `fc` | Pulso | número | bpm |  |  | sim |
| `mel` | Melena | marcar |  | +1 |  | opcional |
| `sin` | Síncope | marcar |  | +2 |  | opcional |
| `hep` | Doença hepática | marcar |  | +2 |  | opcional |
| `ic` | Insuficiência cardíaca | marcar |  | +2 |  | opcional |

```js
(v,s)=>{const u=v.ur/6.006;let x=s+(u>=25?6:u>=10?4:u>=8?3:u>=6.5?2:0);x+=v.sex==="M"?(v.hb<10?6:v.hb<12?3:v.hb<13?1:0):(v.hb<10?6:v.hb<12?1:0);x+=v.pas<90?3:v.pas<100?2:v.pas<110?1:0;x+=v.fc>=100?1:0;return sc(x,[[1,"Risco muito baixo: considerar acompanhamento ambulatorial."]],"Risco de precisar de intervenção.")}
```

Teste: Sexo = Masculino; Ureia = 50; Hemoglobina = 13; PA sistólica = 130; Pulso = 90; Melena = marcado; Síncope = marcado → **6 pontos · Risco de precisar de intervenção.**

### NIHSS · `nihss`

Referência: Brott T, et al. Stroke. 1989;20(7):864-870

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `a` | Nível de consciência | escolha única |  | 0 · alerta / 1 · sonolento / 2 · estupor / 3 · coma |  | sim |
| `b` | Perguntas (mês e idade) | escolha única |  | 0 · acerta as duas / 1 · acerta uma / 2 · não acerta |  | sim |
| `c` | Comandos (olhos e mão) | escolha única |  | 0 · faz os dois / 1 · faz um / 2 · não faz |  | sim |
| `d` | Olhar conjugado | escolha única |  | 0 · normal / 1 · paralisia parcial / 2 · desvio fixo |  | sim |
| `e` | Campos visuais | escolha única |  | 0 · sem perda / 1 · perda parcial / 2 · hemianopsia completa / 3 · perda bilateral |  | sim |
| `f` | Paralisia facial | escolha única |  | 0 · normal / 1 · leve / 2 · parcial / 3 · completa |  | sim |
| `g` | Braço esquerdo | escolha única |  | 0 · sem queda / 1 · queda lenta / 2 · não sustenta / 3 · sem força contra a gravidade / 4 · sem movimento |  | sim |
| `h` | Braço direito | escolha única |  | 0 · sem queda / 1 · queda lenta / 2 · não sustenta / 3 · sem força contra a gravidade / 4 · sem movimento |  | sim |
| `i` | Perna esquerda | escolha única |  | 0 · sem queda / 1 · queda lenta / 2 · não sustenta / 3 · sem força contra a gravidade / 4 · sem movimento |  | sim |
| `j` | Perna direita | escolha única |  | 0 · sem queda / 1 · queda lenta / 2 · não sustenta / 3 · sem força contra a gravidade / 4 · sem movimento |  | sim |
| `k` | Ataxia de membros | escolha única |  | 0 · ausente / 1 · em um membro / 2 · em dois ou mais |  | sim |
| `l` | Sensibilidade | escolha única |  | 0 · normal / 1 · perda leve a moderada / 2 · perda grave |  | sim |
| `m` | Linguagem | escolha única |  | 0 · normal / 1 · afasia leve a moderada / 2 · afasia grave / 3 · mutismo ou afasia global |  | sim |
| `n` | Disartria | escolha única |  | 0 · normal / 1 · leve a moderada / 2 · grave |  | sim |
| `o` | Extinção e desatenção | escolha única |  | 0 · ausente / 1 · parcial / 2 · completa |  | sim |

```js
v=>sc(soma(v,"abcdefghijklmno".split("")),[[0,"Sem déficit medido."],[4,"AVC leve."],[15,"AVC moderado."],[20,"AVC moderado a grave."]],"AVC grave.")
```

Teste: Nível de consciência = 1 · sonolento; Perguntas (mês e idade) = 1 · acerta uma; Comandos (olhos e mão) = 1 · faz um; Olhar conjugado = 1 · paralisia parcial; Campos visuais = 1 · perda parcial; Paralisia facial = 1 · leve; Braço esquerdo = 1 · queda lenta; Braço direito = 1 · queda lenta; Perna esquerda = 1 · queda lenta; Perna direita = 1 · queda lenta; Ataxia de membros = 1 · em um membro; Sensibilidade = 1 · perda leve a moderada; Linguagem = 1 · afasia leve a moderada; Disartria = 1 · leve a moderada; Extinção e desatenção = 1 · parcial → **15 pontos · AVC moderado.**

### SIRS Criteria · `sirs`

Referência: Bone RC, et al. Chest. 1992;101(6):1644-1655

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `temp` | Temperatura | número | °C |  |  | sim |
| `fc` | Frequência cardíaca | número | bpm |  |  | sim |
| `fr` | Frequência respiratória | número | irpm |  |  | sim |
| `leu` | Leucócitos | número | mil/mm³ |  |  | sim |

```js
v=>{const x=(v.temp>38||v.temp<36)+(v.fc>90)+(v.fr>20)+(v.leu>12||v.leu<4);return [String(x),"de 4 critérios",x>=2?"SIRS presente.":"SIRS ausente."]}
```

Teste: Temperatura = 37; Frequência cardíaca = 90; Frequência respiratória = 20; Leucócitos = 9 → **0 de 4 critérios · SIRS ausente.**

### SOFA · `sofa`

Referência: Vincent JL, et al. Intensive Care Med. 1996;22(7):707-710

Texto no topo: Versão SOFA-2 (2025).

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `gcs` | Glasgow | número | 3 a 15 |  |  | sim |
| `pf` | Relação PaO₂/FiO₂ | número | mmHg |  |  | sim |
| `plq` | Plaquetas | número | mil/mm³ |  |  | sim |
| `bt` | Bilirrubina | número | mg/dL |  |  | sim |
| `pam` | PA média | número | mmHg |  |  | sim |
| `ne` | Noradrenalina + adrenalina | número | µg/kg/min |  |  | opcional |
| `cr` | Creatinina | número | mg/dL |  |  | sim |
| `du` | Diurese | escolha única |  | 0,5 mL/kg/h ou mais / Abaixo de 0,5 por 6 a 12 h / Abaixo de 0,5 por 12 h ou mais / Abaixo de 0,3 por 24 h, ou anúria por 12 h |  | sim |
| `del` | Em remédio para delirium | marcar |  |  |  | opcional |
| `vent` | Suporte ventilatório avançado ou ECMO | marcar |  |  |  | opcional |
| `outro` | Outro vasopressor ou inotrópico | marcar |  |  |  | opcional |
| `mec` | Suporte circulatório mecânico | marcar |  |  |  | opcional |
| `trs` | Em terapia renal substitutiva (ou com indicação) | marcar |  |  |  | opcional |

```js
v=>{const g=v.gcs,br=Math.max(g>=15?0:g>=13?1:g>=9?2:g>=6?3:4,v.del?1:0),re=v.pf<=75&&v.vent?4:v.pf<=150&&v.vent?3:v.pf<=225?2:v.pf<=300?1:0,d=v.ne>0?v.ne:0,o=v.outro;
     const cv=v.mec||d>.4||(d>.2&&o)?4:d>.2||(d>0&&o)?3:d>0||o?2:v.pam<70?1:0,he=v.plq<=50?4:v.plq<=80?3:v.plq<=100?2:v.plq<=150?1:0,li=v.bt>12?4:v.bt>6?3:v.bt>3?2:v.bt>1.2?1:0,ri=v.trs?4:Math.max(v.cr>3.5?3:v.cr>2?2:v.cr>1.2?1:0,v.du);
     const x=br+re+cv+he+li+ri;return [...pts(x),`Neuro ${br} · Resp. ${re} · Cardio ${cv} · Fígado ${li} · Rim ${ri} · Coag. ${he}. Quanto maior, maior a gravidade.`]}
```

Teste: Glasgow = 15; Relação PaO₂/FiO₂ = 350; Plaquetas = 200; Bilirrubina = 1.5; PA média = 80; Noradrenalina + adrenalina = 0; Creatinina = 1.2; Diurese = Abaixo de 0,5 por 6 a 12 h; Em remédio para delirium = marcado; Suporte ventilatório avançado ou ECMO = marcado → **3 pontos · Neuro 1 · Resp. 0 · Cardio 0 · Fígado 1 · Rim 1 · Coag. 0. Quanto maior, maior a gravidade.**

## Saúde mental

### GAD-7 · `gad7`

Referência: Spitzer RL, Kroenke K, Williams JBW, Löwe B. Arch Intern Med. 2006;166(10):1092-1097

Texto no topo: Nas últimas 2 semanas, com que frequência o paciente se sentiu incomodado por:

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `q0` | Sentir-se nervoso, ansioso ou muito tenso | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q1` | Não conseguir parar ou controlar as preocupações | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q2` | Preocupar-se muito com várias coisas | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q3` | Dificuldade para relaxar | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q4` | Ficar tão agitado que é difícil ficar parado | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q5` | Ficar facilmente aborrecido ou irritado | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q6` | Sentir medo de que algo horrível aconteça | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |

```js
v=>sc(soma(v,[0,1,2,3,4,5,6].map(i=>"q"+i)),[[4,"Ansiedade mínima."],[9,"Ansiedade leve."],[14,"Ansiedade moderada."]],"Ansiedade grave.")
```

Teste: Sentir-se nervoso, ansioso ou muito tenso = Vários dias; Não conseguir parar ou controlar as preocupações = Vários dias; Preocupar-se muito com várias coisas = Vários dias; Dificuldade para relaxar = Vários dias; Ficar tão agitado que é difícil ficar parado = Vários dias; Ficar facilmente aborrecido ou irritado = Vários dias; Sentir medo de que algo horrível aconteça = Vários dias → **7 pontos · Ansiedade leve.**

### PHQ-9 · `phq9`

Referência: Kroenke K, et al. J Gen Intern Med. 2001;16(9):606-613

Texto no topo: Nas últimas 2 semanas, com que frequência o paciente se sentiu incomodado por:

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `q0` | Pouco interesse ou prazer em fazer as coisas | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q1` | Sentir-se para baixo, deprimido ou sem perspectiva | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q2` | Dificuldade para dormir ou dormir demais | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q3` | Sentir-se cansado ou com pouca energia | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q4` | Falta de apetite ou comer demais | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q5` | Sentir-se mal consigo mesmo ou um fracasso | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q6` | Dificuldade para se concentrar | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q7` | Lentidão, ou agitação, percebida por outras pessoas | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |
| `q8` | Pensar que seria melhor morrer ou se ferir | escolha única |  | Nenhuma vez / Vários dias / Mais da metade dos dias / Quase todos os dias |  | sim |

```js
v=>{const r=sc(soma(v,[0,1,2,3,4,5,6,7,8].map(i=>"q"+i)),[[4,"Depressão mínima."],[9,"Depressão leve."],[14,"Depressão moderada."],[19,"Depressão moderadamente grave."]],"Depressão grave.");if(v.q8>0)r[2]+=" Atenção: item 9 positivo, avaliar risco de suicídio.";return r}
```

Teste: Pouco interesse ou prazer em fazer as coisas = Vários dias; Sentir-se para baixo, deprimido ou sem perspectiva = Vários dias; Dificuldade para dormir ou dormir demais = Vários dias; Sentir-se cansado ou com pouca energia = Vários dias; Falta de apetite ou comer demais = Vários dias; Sentir-se mal consigo mesmo ou um fracasso = Vários dias; Dificuldade para se concentrar = Vários dias; Lentidão, ou agitação, percebida por outras pessoas = Vários dias; Pensar que seria melhor morrer ou se ferir = Vários dias → **9 pontos · Depressão leve. Atenção: item 9 positivo, avaliar risco de suicídio.**

## Hematologia

### Caprini Score · `caprini`

Referência: Caprini JA. Dis Mon. 2005;51(2-3):70-78

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `c0` | Cirurgia pequena programada | marcar |  | +1 |  | opcional |
| `c1` | Cirurgia grande há menos de 1 mês | marcar |  | +1 |  | opcional |
| `c2` | Varizes | marcar |  | +1 |  | opcional |
| `c3` | Doença inflamatória intestinal | marcar |  | +1 |  | opcional |
| `c4` | Pernas inchadas | marcar |  | +1 |  | opcional |
| `c5` | IMC acima de 25 | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c6` | Infarto agudo | marcar |  | +1 |  | opcional |
| `c7` | Insuficiência cardíaca (menos de 1 mês) | marcar |  | +1 |  | opcional |
| `c8` | Sepse (menos de 1 mês) | marcar |  | +1 |  | opcional |
| `c9` | Doença pulmonar grave ou pneumonia (menos de 1 mês) | marcar |  | +1 |  | opcional |
| `c10` | DPOC | marcar |  | +1 |  | opcional |
| `c11` | Paciente clínico acamado | marcar |  | +1 |  | opcional |
| `c12` | Anticoncepcional ou reposição hormonal | marcar |  | +1 |  | opcional |
| `c13` | Gravidez ou pós-parto (menos de 1 mês) | marcar |  | +1 |  | opcional |
| `c14` | Natimorto, aborto de repetição ou prematuridade sem explicação | marcar |  | +1 |  | opcional |
| `c15` | Artroscopia | marcar |  | +2 |  | opcional |
| `c16` | Cirurgia grande (mais de 45 min) | marcar |  | +2 |  | opcional |
| `c17` | Laparoscopia (mais de 45 min) | marcar |  | +2 |  | opcional |
| `c18` | Câncer atual ou prévio | marcar |  | +2 |  | opcional |
| `c19` | Acamado há mais de 72 horas | marcar |  | +2 |  | opcional |
| `c20` | Gesso ou imobilização (menos de 1 mês) | marcar |  | +2 |  | opcional |
| `c21` | Acesso venoso central | marcar |  | +2 |  | opcional |
| `c22` | TVP ou TEP prévios | marcar |  | +3 |  | opcional |
| `c23` | História familiar de TVP ou TEP | marcar |  | +3 |  | opcional |
| `c24` | Fator V de Leiden | marcar |  | +3 |  | opcional |
| `c25` | Protrombina 20210A | marcar |  | +3 |  | opcional |
| `c26` | Anticoagulante lúpico | marcar |  | +3 |  | opcional |
| `c27` | Anticardiolipina | marcar |  | +3 |  | opcional |
| `c28` | Homocisteína elevada | marcar |  | +3 |  | opcional |
| `c29` | Trombocitopenia induzida por heparina | marcar |  | +3 |  | opcional |
| `c30` | Outra trombofilia | marcar |  | +3 |  | opcional |
| `c31` | AVC (menos de 1 mês) | marcar |  | +5 |  | opcional |
| `c32` | Artroplastia eletiva de membro inferior | marcar |  | +5 |  | opcional |
| `c33` | Fratura de quadril, pelve ou perna (menos de 1 mês) | marcar |  | +5 |  | opcional |
| `c34` | Lesão medular aguda (menos de 1 mês) | marcar |  | +5 |  | opcional |

```js
(v,s)=>sc(s+(v.age>=75?3:v.age>=61?2:v.age>=41?1:0),[[0,"Risco muito baixo de tromboembolismo venoso."],[2,"Risco baixo."],[4,"Risco moderado."]],"Risco alto: avaliar profilaxia.")
```

Teste: Idade = 60; Cirurgia pequena programada = marcado; Cirurgia grande há menos de 1 mês = marcado → **3 pontos · Risco moderado.**

### Padua Prediction · `padua`

Referência: Barbar S, et al. J Thromb Haemost. 2010;8(11):2450-2457

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Câncer ativo | marcar |  | +3 |  | opcional |
| `c1` | Tromboembolismo venoso prévio | marcar |  | +3 |  | opcional |
| `c2` | Mobilidade reduzida | marcar |  | +3 |  | opcional |
| `c3` | Trombofilia | marcar |  | +3 |  | opcional |
| `c4` | Trauma ou cirurgia recente | marcar |  | +2 |  | opcional |
| `c5` | Idade de 70 anos ou mais | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c6` | Insuficiência cardíaca ou respiratória | marcar |  | +1 |  | opcional |
| `c7` | Infarto ou AVC agudo | marcar |  | +1 |  | opcional |
| `c8` | Infecção aguda ou doença reumatológica | marcar |  | +1 |  | opcional |
| `c9` | Obesidade (IMC 30 ou mais) | marcar |  | +1 |  | opcional |
| `c10` | Tratamento hormonal | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s,[[3,"Risco baixo de tromboembolismo."]],"Risco alto: avaliar profilaxia.")
```

Teste: Câncer ativo = marcado; Tromboembolismo venoso prévio = marcado → **6 pontos · Risco alto: avaliar profilaxia.**

### Wells (DVT) · `wells_dvt`

Referência: Wells PS, et al. Ann Intern Med. 2003;138(2):787-794

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Câncer ativo (tratamento em 6 meses ou paliativo) | marcar |  | +1 |  | opcional |
| `c1` | Paralisia, paresia ou gesso recente na perna | marcar |  | +1 |  | opcional |
| `c2` | Acamado há mais de 3 dias ou cirurgia grande em 12 semanas | marcar |  | +1 |  | opcional |
| `c3` | Dor no trajeto venoso profundo | marcar |  | +1 |  | opcional |
| `c4` | Perna inteira inchada | marcar |  | +1 |  | opcional |
| `c5` | Panturrilha mais de 3 cm maior que a outra | marcar |  | +1 |  | opcional |
| `c6` | Edema com cacifo só na perna com sintomas | marcar |  | +1 |  | opcional |
| `c7` | Veias colaterais superficiais (não varicosas) | marcar |  | +1 |  | opcional |
| `c8` | TVP já documentada | marcar |  | +1 |  | opcional |
| `c9` | Outro diagnóstico tão provável quanto TVP | marcar |  | -2 |  | opcional |

```js
(v,s)=>sc(s,[[1,"TVP pouco provável."]],"TVP provável: investigar com ultrassom.")
```

Teste: Câncer ativo (tratamento em 6 meses ou paliativo) = marcado; Paralisia, paresia ou gesso recente na perna = marcado → **2 pontos · TVP provável: investigar com ultrassom.**

### Wells (PE) · `wells_pe`

Referência: Wells PS, et al. Ann Intern Med. 2001;135(2):98-107

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Sinais clínicos de TVP | marcar |  | +3 |  | opcional |
| `c1` | TEP é o diagnóstico mais provável | marcar |  | +3 |  | opcional |
| `c2` | Frequência cardíaca acima de 100 | marcar |  | +1.5 |  | opcional |
| `c3` | Imobilização ou cirurgia nas últimas 4 semanas | marcar |  | +1.5 |  | opcional |
| `c4` | TVP ou TEP prévios | marcar |  | +1.5 |  | opcional |
| `c5` | Hemoptise | marcar |  | +1 |  | opcional |
| `c6` | Câncer (tratamento em 6 meses ou paliativo) | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s,[[4,"TEP pouco provável."]],"TEP provável: investigar com imagem.")
```

Teste: Sinais clínicos de TVP = marcado; TEP é o diagnóstico mais provável = marcado → **6 pontos · TEP provável: investigar com imagem.**

### PERC Rule · `perc`

Referência: Kline JA, et al. J Thromb Haemost. 2004;2(8):1247-1255

Texto no topo: Use só quando a suspeita clínica de TEP for baixa.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Idade de 50 anos ou mais | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c1` | Frequência cardíaca de 100 ou mais | marcar |  | +1 |  | opcional |
| `c2` | Saturação abaixo de 95% em ar ambiente | marcar |  | +1 |  | opcional |
| `c3` | Inchaço em uma perna só | marcar |  | +1 |  | opcional |
| `c4` | Hemoptise | marcar |  | +1 |  | opcional |
| `c5` | Cirurgia ou trauma nas últimas 4 semanas | marcar |  | +1 |  | opcional |
| `c6` | TVP ou TEP prévios | marcar |  | +1 |  | opcional |
| `c7` | Uso de hormônio (anticoncepcional, reposição) | marcar |  | +1 |  | opcional |

```js
(v,s)=>[String(s),"critério(s)",s===0?"Todos ausentes: TEP pode ser descartado sem exames.":"PERC positivo: seguir investigação."]
```

Teste: Idade de 50 anos ou mais = marcado; Frequência cardíaca de 100 ou mais = marcado → **2 critério(s) · PERC positivo: seguir investigação.**

## Respiratório e infecção

### Centor Score · `centor`

Referência: McIsaac WJ, et al. CMAJ. 1998;158(1):75-83

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `c0` | Exsudato ou inchaço nas amígdalas | marcar |  | +1 |  | opcional |
| `c1` | Gânglios cervicais anteriores dolorosos | marcar |  | +1 |  | opcional |
| `c2` | Febre (acima de 38 °C) | marcar |  | +1 |  | opcional |
| `c3` | Sem tosse | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s+(v.age<15?1:v.age>=45?-1:0),[[1,"Baixa chance de estreptococo: sem teste."],[3,"Fazer teste rápido ou cultura."]],"Alta chance de estreptococo.")
```

Teste: Idade = 60; Exsudato ou inchaço nas amígdalas = marcado; Gânglios cervicais anteriores dolorosos = marcado → **1 ponto · Baixa chance de estreptococo: sem teste.**

### CURB-65 · `curb65`

Referência: Lim WS, et al. Thorax. 2003;58(5):377-382

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Confusão mental nova | marcar |  | +1 |  | opcional |
| `c1` | Ureia acima de 42 mg/dL | marcar |  | +1 |  | opcional |
| `c2` | Frequência respiratória de 30 ou mais | marcar |  | +1 |  | opcional |
| `c3` | PA sistólica abaixo de 90 ou diastólica até 60 | marcar |  | +1 |  | opcional |
| `c4` | Idade de 65 anos ou mais | marcar |  | +1 | Cadastro (por regra) | opcional |

```js
(v,s)=>sc(s,[[1,"Risco baixo: considerar tratamento em casa."],[2,"Risco intermediário: considerar internação."]],"Risco alto: internar e avaliar UTI.")
```

Teste: Confusão mental nova = marcado; Ureia acima de 42 mg/dL = marcado → **2 pontos · Risco intermediário: considerar internação.**

### FeverPAIN · `feverpain`

Referência: Little P, et al. BMJ. 2013;347:f5806

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Febre nas últimas 24 horas | marcar |  | +1 |  | opcional |
| `c1` | Pus nas amígdalas | marcar |  | +1 |  | opcional |
| `c2` | Procurou atendimento em até 3 dias | marcar |  | +1 |  | opcional |
| `c3` | Amígdalas muito inflamadas | marcar |  | +1 |  | opcional |
| `c4` | Sem tosse ou coriza | marcar |  | +1 |  | opcional |

```js
(v,s)=>sc(s,[[1,"Sem antibiótico."],[3,"Considerar prescrição adiada."]],"Considerar antibiótico.")
```

Teste: Febre nas últimas 24 horas = marcado; Pus nas amígdalas = marcado → **2 pontos · Considerar prescrição adiada.**

### PSI/PORT Score · `psi`

Referência: Fine MJ, et al. N Engl J Med. 1997;336(4):243-250

Texto no topo: Exames não preenchidos contam como normais.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `fr` | Frequência respiratória | número | irpm |  |  | sim |
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `temp` | Temperatura | número | °C |  |  | sim |
| `fc` | Pulso | número | bpm |  |  | sim |
| `ph` | pH arterial | número |  |  |  | opcional |
| `ur` | Ureia | número | mg/dL |  |  | opcional |
| `na` | Sódio | número | mEq/L |  |  | opcional |
| `gli` | Glicose | número | mg/dL |  |  | opcional |
| `ht` | Hematócrito | número | % |  |  | opcional |
| `pao` | PaO₂ | número | mmHg |  |  | opcional |
| `c0` | Mora em instituição de longa permanência | marcar |  | +10 |  | opcional |
| `c1` | Neoplasia | marcar |  | +30 |  | opcional |
| `c2` | Doença hepática | marcar |  | +20 |  | opcional |
| `c3` | Insuficiência cardíaca | marcar |  | +10 |  | opcional |
| `c4` | Doença cerebrovascular | marcar |  | +10 |  | opcional |
| `c5` | Doença renal | marcar |  | +10 |  | opcional |
| `c6` | Alteração do estado mental | marcar |  | +20 |  | opcional |
| `c7` | Derrame pleural | marcar |  | +10 |  | opcional |

```js
(v,s)=>{const x=s+v.age-(v.sex==="F"?10:0)+(v.fr>=30?20:0)+(v.pas<90?20:0)+(v.temp<35||v.temp>=40?15:0)+(v.fc>=125?10:0)+(v.ph<7.35?30:0)+(v.ur>=64?20:0)+(v.na<130?20:0)+(v.gli>=250?10:0)+(v.ht<30?10:0)+(v.pao<60?10:0);
     return sc(x,[[70,"Classes I e II: risco baixo, tratar em casa."],[90,"Classe III: observação ou internação curta."],[130,"Classe IV: internar."]],"Classe V: internar e avaliar UTI.")}
```

Teste: Idade = 60; Sexo = Masculino; Frequência respiratória = 20; PA sistólica = 130; Temperatura = 37; Pulso = 90; pH arterial = 7.4; Ureia = 50; Sódio = 140; Glicose = 100; Hematócrito = 40; PaO₂ = 75; Mora em instituição de longa permanência = marcado; Neoplasia = marcado → **100 pontos · Classe IV: internar.**

## Fígado

### Child-Pugh · `child_pugh`

Referência: Pugh RN, et al. Br J Surg. 1973;60(8):646-649

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `bt` | Bilirrubina | número | mg/dL |  |  | sim |
| `alb` | Albumina | número | g/dL |  |  | sim |
| `inr` | INR | número |  |  |  | sim |
| `asc` | Ascite | escolha única |  | Ausente / Leve / Moderada ou grave |  | sim |
| `enc` | Encefalopatia | escolha única |  | Ausente / Graus 1 e 2 / Graus 3 e 4 |  | sim |

```js
v=>sc((v.bt<2?1:v.bt<=3?2:3)+(v.alb>3.5?1:v.alb>=2.8?2:3)+(v.inr<1.7?1:v.inr<=2.3?2:3)+v.asc+v.enc,[[6,"Classe A."],[9,"Classe B."]],"Classe C.")
```

Teste: Bilirrubina = 1.5; Albumina = 3; INR = 1.3; Ascite = Leve; Encefalopatia = Graus 1 e 2 → **8 pontos · Classe B.**

### MELD-Na · `meld_na`

Referência: Kim WR, et al. Hepatology. 2008;47(6):1363-1370

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `bt` | Bilirrubina | número | mg/dL |  |  | sim |
| `cr` | Creatinina | número | mg/dL |  |  | sim |
| `inr` | INR | número |  |  |  | sim |
| `na` | Sódio | número | mEq/L |  |  | sim |
| `dial` | Diálise 2 vezes ou mais na última semana | marcar |  |  |  | opcional |

```js
v=>{const c=v.dial?4:Math.min(Math.max(v.cr,1),4),b=Math.max(v.bt,1),i=Math.max(v.inr,1);let m=Math.round((.957*Math.log(c)+.378*Math.log(b)+1.12*Math.log(i)+.643)*10);if(m>11){const na=Math.min(Math.max(v.na,125),137);m=m+1.32*(137-na)-.033*m*(137-na)}m=Math.min(Math.max(Math.round(m),6),40);return sc(m,[[9,"Mortalidade baixa em 3 meses."],[19,"Mortalidade intermediária em 3 meses."],[29,"Mortalidade alta em 3 meses."]],"Mortalidade muito alta em 3 meses.")}
```

Teste: Bilirrubina = 1.5; Creatinina = 1.2; INR = 1.3; Sódio = 140; Diálise 2 vezes ou mais na última semana = marcado → **24 pontos · Mortalidade alta em 3 meses.**

### FIB-4 · `fib4`

Referência: Vallet-Pichard A, et al. Hepatology. 2007;46(1):32-36

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `ast` | AST (TGO) | número | U/L |  |  | sim |
| `alt` | ALT (TGP) | número | U/L |  |  | sim |
| `plq` | Plaquetas | número | mil/mm³ |  |  | sim |

```js
v=>{if(!(v.alt>0&&v.plq>0))return null;const x=v.age*v.ast/(v.plq*Math.sqrt(v.alt));return [fmt(x,2),"",x<1.3?"Fibrose avançada pouco provável.":x<=2.67?"Indeterminado: considerar elastografia.":"Fibrose avançada provável."]}
```

Teste: Idade = 60; AST (TGO) = 40; ALT (TGP) = 40; Plaquetas = 200 → **1,90 · Indeterminado: considerar elastografia.**

## Metabólico

### HOMA-IR · `homa_ir`

Referência: Matthews DR, et al. Diabetologia. 1985;28(7):412-419

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `ins` | Insulina de jejum | número | µUI/mL |  |  | sim |
| `gli` | Glicose de jejum | número | mg/dL |  |  | sim |

```js
v=>{const x=v.ins*v.gli/405;return [fmt(x,2),"",x>2.7?"Sugere resistência à insulina (corte BRAMS 2,7).":"Sem sinal de resistência à insulina."]}
```

Teste: Insulina de jejum = 10; Glicose de jejum = 100 → **2,47 · Sem sinal de resistência à insulina.**

## Obstetrícia

### Estimated Due Date · `estimated_due_date`

Referência: Naegele FC. Lehrbuch der Geburtshülfe. 1830

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `dum` | Primeiro dia da última menstruação | data |  |  |  | sim |
| `ciclo` | Duração do ciclo | número | dias |  | Padrão | sim |

```js
v=>{const d=new Date(v.dum);d.setDate(d.getDate()+280+(v.ciclo-28));return [d.toLocaleDateString("pt-BR"),"","Data provável do parto (regra de Naegele)."]}
```

Teste: Primeiro dia da última menstruação = 2026-07-01; Duração do ciclo = 28 → **07/04/2027 · Data provável do parto (regra de Naegele).**

### Gestational Age · `gestational_age`

Referência: ACOG Committee Opinion No. 700. Obstet Gynecol. 2017;129(5):e150-e154

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `dum` | Primeiro dia da última menstruação | data |  |  |  | sim |
| `hoje` | Data de referência | data |  |  | Hoje | sim |

```js
v=>{const n=Math.round((v.hoje-v.dum)/864e5);if(n<0||n>315)return "Confira as datas.";return [`${Math.floor(n/7)} sem ${n%7} d`,"",n<98?"Primeiro trimestre.":n<196?"Segundo trimestre.":"Terceiro trimestre."]}
```

Teste: Primeiro dia da última menstruação = 2026-07-01; Data de referência = 2026-10-26 → **16 sem 5 d · Segundo trimestre.**

## Pediatria

### APGAR · `apgar`

Referência: Apgar V. Anesth Analg. 1953;32(4):260-267

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `a` | Cor | escolha única |  | Azulado ou pálido / Corpo rosado, extremidades azuladas / Todo rosado |  | sim |
| `p` | Frequência cardíaca | escolha única |  | Ausente / Abaixo de 100 / 100 ou mais |  | sim |
| `g` | Irritabilidade reflexa | escolha única |  | Sem resposta / Careta / Choro ou espirro |  | sim |
| `t` | Tônus muscular | escolha única |  | Flácido / Alguma flexão / Movimento ativo |  | sim |
| `r` | Respiração | escolha única |  | Ausente / Lenta ou irregular / Boa, com choro |  | sim |

```js
v=>sc(soma(v,["a","p","g","t","r"]),[[3,"Muito baixo: reanimação."],[6,"Moderadamente baixo."]],"Normal.")
```

Teste: Cor = Corpo rosado, extremidades azuladas; Frequência cardíaca = Abaixo de 100; Irritabilidade reflexa = Careta; Tônus muscular = Alguma flexão; Respiração = Lenta ou irregular → **5 pontos · Moderadamente baixo.**

### PECARN · `pecarn`

Referência: Kuppermann N, et al. Lancet. 2009;374(9696):1160-1170

Texto no topo: Trauma craniano em criança. Os critérios mudam conforme a idade.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `age` | Idade | número | anos |  | Cadastro | sim |
| `g` | Glasgow abaixo de 15 | marcar |  |  |  | opcional |
| `m` | Alteração do estado mental | marcar |  |  |  | opcional |
| `fr` | Fratura palpável no crânio | marcar |  |  |  | opcional (aparece se `age<2`) |
| `base` | Sinais de fratura de base de crânio | marcar |  |  |  | opcional (aparece se `age>=2`) |
| `hem` | Hematoma no couro cabeludo (fora da testa) | marcar |  |  |  | opcional (aparece se `age<2`) |
| `l5` | Perda de consciência de 5 segundos ou mais | marcar |  |  |  | opcional (aparece se `age<2`) |
| `lc` | Perda de consciência | marcar |  |  |  | opcional (aparece se `age>=2`) |
| `vom` | Vômitos | marcar |  |  |  | opcional (aparece se `age>=2`) |
| `cef` | Dor de cabeça forte | marcar |  |  |  | opcional (aparece se `age>=2`) |
| `pais` | Não age normalmente, segundo os pais | marcar |  |  |  | opcional (aparece se `age<2`) |
| `mec` | Mecanismo de trauma grave | marcar |  |  |  | opcional |

```js
v=>{if(v.age>=18)return "A regra vale para menores de 18 anos.";const b=v.age<2,alto=[v.g,v.m,b?v.fr:v.base].filter(Boolean).length,med=(b?[v.hem,v.l5,v.mec,v.pais]:[v.lc,v.vom,v.mec,v.cef]).filter(Boolean).length;return alto?["Alto","risco","Tomografia recomendada."]:med?["Intermediário","risco","Observar ou fazer tomografia, conforme a evolução."]:["Muito baixo","risco","Tomografia em geral não é necessária."]}
```

Teste: Idade = 1; Glasgow abaixo de 15 = marcado; Alteração do estado mental = marcado → **Alto risco · Tomografia recomendada.**

### Maintenance Fluids · `maintenance_fluids`

Referência: Holliday MA, Segar WE. Pediatrics. 1957;19(5):823-832

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `w` | Peso | número | kg |  | Cadastro | sim |

```js
v=>{if(!(v.w>0))return null;const x=v.w<=10?4*v.w:v.w<=20?40+2*(v.w-10):60+(v.w-20);return [fmt(x,0),"mL/h",`${fmt(x*24,0)} mL em 24 h (regra 4-2-1).`]}
```

Teste: Peso = 70 → **110 mL/h · 2.640 mL em 24 h (regra 4-2-1).**

## Perioperatório e anestesia

### STOP-BANG · `stop_bang`

Referência: Chung F, et al. Anesthesiology. 2008;108(5):812-821

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `c0` | Ronca alto | marcar |  | +1 |  | opcional |
| `c1` | Cansaço ou sonolência durante o dia | marcar |  | +1 |  | opcional |
| `c2` | Alguém já viu parar de respirar dormindo | marcar |  | +1 |  | opcional |
| `c3` | Pressão alta | marcar |  | +1 |  | opcional |
| `c4` | IMC acima de 35 | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c5` | Idade acima de 50 anos | marcar |  | +1 | Cadastro (por regra) | opcional |
| `c6` | Pescoço acima de 40 cm | marcar |  | +1 |  | opcional |
| `c7` | Sexo masculino | marcar |  | +1 | Cadastro (por regra) | opcional |

```js
(v,s)=>sc(s,[[2,"Risco baixo de apneia do sono."],[4,"Risco intermediário."]],"Risco alto: considerar polissonografia.")
```

Teste: Ronca alto = marcado; Cansaço ou sonolência durante o dia = marcado → **2 pontos · Risco baixo de apneia do sono.**

## Dose de medicamentos

### MME · `morphine_milligram_equivalents`

Referência: CDC Clinical Practice Guideline for Prescribing Opioids. 2022

Texto no topo: Preencha só os opioides em uso: dose de cada tomada e tomadas por dia.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `mo` | Morfina | número | mg |  |  | opcional |
| `mo_n` | Morfina: vezes ao dia | número |  |  |  | opcional |
| `hc` | Hidrocodona | número | mg |  |  | opcional |
| `hc_n` | Hidrocodona: vezes ao dia | número |  |  |  | opcional |
| `ox` | Oxicodona | número | mg |  |  | opcional |
| `ox_n` | Oxicodona: vezes ao dia | número |  |  |  | opcional |
| `hm` | Hidromorfona | número | mg |  |  | opcional |
| `hm_n` | Hidromorfona: vezes ao dia | número |  |  |  | opcional |
| `om` | Oximorfona | número | mg |  |  | opcional |
| `om_n` | Oximorfona: vezes ao dia | número |  |  |  | opcional |
| `fe` | Fentanil bucal ou sublingual | número | mcg |  |  | opcional |
| `fe_n` | Fentanil bucal ou sublingual: vezes ao dia | número |  |  |  | opcional |
| `me` | Metadona | número | mg |  |  | opcional |
| `me_n` | Metadona: vezes ao dia | número |  |  |  | opcional |
| `co` | Codeína | número | mg |  |  | opcional |
| `co_n` | Codeína: vezes ao dia | número |  |  |  | opcional |
| `tr` | Tramadol | número | mg |  |  | opcional |
| `tr_n` | Tramadol: vezes ao dia | número |  |  |  | opcional |
| `ta` | Tapentadol | número | mg |  |  | opcional |
| `ta_n` | Tapentadol: vezes ao dia | número |  |  |  | opcional |

```js
function(v){let x=0;this.f.forEach(f=>{if(f.fator&&v[f.k]>0&&v[f.k+"_n"]>0)x+=v[f.k]*v[f.k+"_n"]*f.fator});return x?[fmt(x,0),"MME/dia",x>=90?"Dose alta: reavaliar e considerar naloxona.":x>=50?"Atenção: risco maior a partir de 50.":"Abaixo de 50."]:"Informe a dose e as vezes ao dia de pelo menos um opioide."}
```

Teste: Morfina = 30; Morfina: vezes ao dia = 2 → **60 MME/dia · Atenção: risco maior a partir de 50.**

### Paracetamol Dose · `paracetamol_dose`

Referência: Acetaminophen Prescribing Information. FDA.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `pop` | Paciente | escolha única |  | Adulto / Criança | Cadastro (por regra) | sim |
| `w` | Peso | número | kg |  | Cadastro | sim (aparece se `pop==="c"`) |

```js
v=>{if(v.pop==="a")return ["500 a 1.000","mg por dose","A cada 4 a 6 horas, no máximo 4 g por dia. Reduzir em doença hepática."];if(!(v.w>0))return null;return [`${fmt(Math.min(10*v.w,1000),0)} a ${fmt(Math.min(15*v.w,1000),0)}`,"mg por dose",`A cada 4 a 6 horas, no máximo ${fmt(Math.min(75*v.w,4000),0)} mg por dia.`]}
```

Teste: Paciente = Criança; Peso = 70 → **700 a 1.000 mg por dose · A cada 4 a 6 horas, no máximo 4.000 mg por dia.**

### Steroid Conversion · `steroid_conversion`

Referência: Liu D, et al. Allergy Asthma Clin Immunol. 2013;9(1):30

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `de` | Corticoide atual | escolha única |  | Hidrocortisona / Cortisona / Prednisona / Prednisolona / Metilprednisolona / Triancinolona / Dexametasona / Betametasona |  | sim |
| `x` | Dose atual | número | mg |  |  | sim |
| `para` | Converter para | escolha única |  | Hidrocortisona / Cortisona / Prednisona / Prednisolona / Metilprednisolona / Triancinolona / Dexametasona / Betametasona |  | sim |

```js
function(v){const r=v.x*v.para/v.de,n=L.find(l=>l[1]===v.para);return [fmt(r,2),"mg",`Dose anti-inflamatória equivalente.`]}
```

Teste: Corticoide atual = Cortisona; Dose atual = 10; Converter para = Cortisona → **10,00 mg · Dose anti-inflamatória equivalente.**

## Medidas e conversões

### Adjusted Body Weight · `adjusted_body_weight`

Referência: Winter MA, et al. Ann Pharmacother. 2012;46(7-8):1007-1017

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `h` | Altura | número | cm |  | Cadastro | sim |
| `w` | Peso | número | kg |  | Cadastro | sim |

```js
v=>{const i=ibw(v);return i<=0?null:[fmt(i+.4*(v.w-i),1),"kg",`Peso ideal ${fmt(i,1)} kg.`]}
```

Teste: Sexo = Masculino; Altura = 170; Peso = 70 → **67,6 kg · Peso ideal 65,9 kg.**

### IMC · `bmi`

Referência: WHO Expert Consultation. Lancet. 2004;363(9403):157-163

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `w` | Peso | número | kg |  | Cadastro | sim |
| `h` | Altura | número | cm |  | Cadastro | sim |

```js
v=>{if(!(v.w>0&&v.h>0))return null;const x=v.w/Math.pow(v.h/100,2);return [fmt(x,1),"kg/m²",x<18.5?"Abaixo do peso":x<25?"Peso adequado":x<30?"Sobrepeso":"Obesidade"]}
```

Teste: Peso = 70; Altura = 170 → **24,2 kg/m² · Peso adequado**

### BSA · `bsa`

Referência: Mosteller RD. N Engl J Med. 1987;317(17):1098

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `w` | Peso | número | kg |  | Cadastro | sim |
| `h` | Altura | número | cm |  | Cadastro | sim |

```js
v=>{if(!(v.w>0&&v.h>0))return null;return [fmt(Math.sqrt(v.h*v.w/3600),2),"m²","Fórmula de Mosteller."]}
```

Teste: Peso = 70; Altura = 170 → **1,82 m² · Fórmula de Mosteller.**

### Ideal Body Weight · `ideal_body_weight`

Referência: Devine BJ. Drug Intell Clin Pharm. 1974;8:650-655

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `sex` | Sexo | escolha única |  | Feminino / Masculino | Cadastro | sim |
| `h` | Altura | número | cm |  | Cadastro | sim |

```js
v=>{const i=ibw(v);return v.h<152?"A fórmula de Devine vale a partir de 152 cm.":[fmt(i,1),"kg","Fórmula de Devine."]}
```

Teste: Sexo = Masculino; Altura = 170 → **65,9 kg · Fórmula de Devine.**

### MAP · `map`

Referência: Sesso HD, et al. Hypertension. 2000;36(5):801-807

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `pas` | PA sistólica | número | mmHg |  |  | sim |
| `pad` | PA diastólica | número | mmHg |  |  | sim |

```js
v=>{const x=(v.pas+2*v.pad)/3;return [fmt(x,0),"mmHg",x<65?"Baixa: atenção à perfusão.":x>105?"Elevada.":"Adequada."]}
```

Teste: PA sistólica = 130; PA diastólica = 80 → **97 mmHg · Adequada.**

### Concentration Convert · `concentration_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `dir` | Conversão | escolha única |  | mg/L para mmol/L / mmol/L para mg/L |  | sim |
| `pm` | Peso molecular | número | g/mol |  |  | sim |

```js
v=>{if(!(v.pm>0))return null;const r=v.dir==="m"?v.x/v.pm:v.x*v.pm;return [r.toLocaleString("pt-BR",{maximumFractionDigits:4}),v.dir==="m"?"mmol/L":"mg/L","Conversão pelo peso molecular."]}
```

Teste: Valor = 10; Conversão = mmol/L para mg/L; Peso molecular = 180 → **1.800 mg/L · Conversão pelo peso molecular.**

### Height Convert · `height_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | cm / m / pol / pés |  | sim |
| `para` | Para | escolha única |  | cm / m / pol / pés |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = m; Para = m → **10 m · 10 m = 10 m**

### Mass Convert · `mass_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | kg / g / mg / µg |  | sim |
| `para` | Para | escolha única |  | kg / g / mg / µg |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = g; Para = g → **10 g · 10 g = 10 g**

### mEq Convert · `meq_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `val` | Valência | número |  |  |  | sim |
| `dir` | Conversão | escolha única |  | mmol para mEq / mEq para mmol |  | sim |

```js
v=>{if(!(v.val>0))return null;const r=v.dir==="e"?v.x*v.val:v.x/v.val;return [r.toLocaleString("pt-BR",{maximumFractionDigits:4}),v.dir==="e"?"mEq":"mmol",`Valência ${v.val}.`]}
```

Teste: Valor = 10; Valência = 2; Conversão = mEq para mmol → **5 mmol · Valência 2.**

### Mole Convert · `mole_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | mol / mmol / µmol |  | sim |
| `para` | Para | escolha única |  | mol / mmol / µmol |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = mmol; Para = mmol → **10 mmol · 10 mmol = 10 mmol**

### Pressure Convert · `pressure_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | mmHg / kPa / atm |  | sim |
| `para` | Para | escolha única |  | mmHg / kPa / atm |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = kPa; Para = kPa → **10 kPa · 10 kPa = 10 kPa**

### Temperature Convert · `temperature_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | °C / °F / K |  | sim |
| `para` | Para | escolha única |  | °C / °F / K |  | sim |

```js
v=>{const c=v.de==="C"?v.x:v.de==="F"?(v.x-32)*5/9:v.x-273.15,r=v.para==="C"?c:v.para==="F"?c*9/5+32:c+273.15,U=k=>k==="K"?"K":"°"+k;return [fmt(r,1),U(v.para),`${String(v.x).replace(".",",")} ${U(v.de)} = ${fmt(r,1)} ${U(v.para)}`]}
```

Teste: Valor = 10; De = °F; Para = °F → **10,0 °F · 10 °F = 10,0 °F**

### Volume Convert · `volume_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | L / dL / mL / µL |  | sim |
| `para` | Para | escolha única |  | L / dL / mL / µL |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = dL; Para = dL → **10 dL · 10 dL = 10 dL**

### Weight Convert · `weight_convert`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `x` | Valor | número |  |  |  | sim |
| `de` | De | escolha única |  | kg / g / lb / stone |  | sim |
| `para` | Para | escolha única |  | kg / g / lb / stone |  | sim |

```js
v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}
```

Teste: Valor = 10; De = g; Para = g → **10 g · 10 g = 10 g**

## Outros

### Business Math · `business_math`

Referência: Internal arithmetic utility for business/administrative calculations

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `op` | Operação | escolha única |  | Soma / Média / Percentual do 1º sobre o 2º |  | sim |
| `nums` | Valores, separados por ponto e vírgula | texto |  |  |  | sim |

```js
v=>{const a=v.nums.split(";").map(x=>parseFloat(x.trim().replace(",","."))).filter(x=>!isNaN(x));if(!a.length||(v.op==="p"&&(a.length<2||!a[1])))return "Informe os valores separados por ponto e vírgula.";const s=a.reduce((x,y)=>x+y,0),r=v.op==="s"?s:v.op==="m"?s/a.length:a[0]/a[1]*100;return [r.toLocaleString("pt-BR",{maximumFractionDigits:2}),v.op==="p"?"%":"",`${a.length} valores.`]}
```

Teste: Operação = Média; Valores, separados por ponto e vírgula = 10; 20; 30 → **20 · 3 valores.**

## Escalas do caso · derm

### SCORAD · `scorad`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `a` | Extensão das lesões | número | % do corpo |  |  | sim |
| `i0` | Eritema | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `i1` | Edema ou pápulas | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `i2` | Exsudação ou crostas | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `i3` | Escoriação | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `i4` | Liquenificação | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `i5` | Ressecamento | escolha única |  | 0 · ausente / 1 · leve / 2 · moderado / 3 · intenso |  | sim |
| `p` | Prurido | número | 0 a 10 |  |  | sim |
| `s` | Perda de sono | número | 0 a 10 |  |  | sim |

```js
v=>{if(v.a>100||v.p>10||v.s>10)return "Extensão vai até 100; prurido e sono, até 10.";const x=v.a/5+3.5*soma(v,[0,1,2,3,4,5].map(i=>"i"+i))+v.p+v.s;return [fmt(x,1),"pontos",x<25?"Dermatite leve.":x<=50?"Dermatite moderada.":"Dermatite grave."]}
```

Teste: Extensão das lesões = 20; Eritema = 1 · leve; Edema ou pápulas = 1 · leve; Exsudação ou crostas = 1 · leve; Escoriação = 1 · leve; Liquenificação = 1 · leve; Ressecamento = 1 · leve; Prurido = 5; Perda de sono = 5 → **35,0 pontos · Dermatite moderada.**

### PASI · `pasi`

Texto no topo: Por região: intensidade de 0 a 4 e área de 0 (nenhuma) a 6 (90 a 100%). Região sem lesão pode ficar em 0.

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `he` | Cabeça: eritema | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `hi` | Cabeça: infiltração | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `hd` | Cabeça: descamação | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ha` | Cabeça: área | escolha única |  | 0 / 1 / 2 / 3 / 4 / 5 / 6 |  | sim |
| `ue` | Braços: eritema | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ui` | Braços: infiltração | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ud` | Braços: descamação | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ua` | Braços: área | escolha única |  | 0 / 1 / 2 / 3 / 4 / 5 / 6 |  | sim |
| `te` | Tronco: eritema | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ti` | Tronco: infiltração | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `td` | Tronco: descamação | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ta` | Tronco: área | escolha única |  | 0 / 1 / 2 / 3 / 4 / 5 / 6 |  | sim |
| `le` | Pernas: eritema | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `li` | Pernas: infiltração | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `ld` | Pernas: descamação | escolha única |  | 0 / 1 / 2 / 3 / 4 |  | sim |
| `la` | Pernas: área | escolha única |  | 0 / 1 / 2 / 3 / 4 / 5 / 6 |  | sim |

```js
v=>{const x=[["h",.1],["u",.2],["t",.3],["l",.4]].reduce((a,r)=>a+r[1]*(v[r[0]+"e"]+v[r[0]+"i"]+v[r[0]+"d"])*v[r[0]+"a"],0);return [fmt(x,1),"pontos",x<10?"Psoríase leve.":"Psoríase moderada a grave."]}
```

Teste: Cabeça: eritema = 1; Cabeça: infiltração = 1; Cabeça: descamação = 1; Cabeça: área = 1; Braços: eritema = 1; Braços: infiltração = 1; Braços: descamação = 1; Braços: área = 1; Tronco: eritema = 1; Tronco: infiltração = 1; Tronco: descamação = 1; Tronco: área = 1; Pernas: eritema = 1; Pernas: infiltração = 1; Pernas: descamação = 1; Pernas: área = 1 → **3,0 pontos · Psoríase leve.**

## Escalas do caso · rcu

### Truelove e Witts · `tw`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `ev` | Evacuações por dia | número |  |  | Dito em 00:08 | sim |
| `temp` | Temperatura | número | °C |  | Dito em 00:42 | sim |
| `fc` | Frequência cardíaca | número | bpm |  | Dito em 00:42 | sim |
| `hb` | Hemoglobina | número | g/dL |  | Lab 12/10 | sim |
| `vhs` | VHS | número | mm/h |  |  | opcional |
| `sg` | Sangue nas fezes | marcar |  |  | Dito em 00:08 | opcional |

```js
v=>{const sis=v.fc>90||v.temp>37.8||v.hb<10.5||v.vhs>30;return v.ev>=6&&v.sg&&sis?["Grave","","6 ou mais evacuações com sangue e sinal sistêmico."]:v.ev<4&&!sis?["Leve","","Menos de 4 evacuações, sem sinal sistêmico."]:["Moderada","","Entre os critérios de leve e de grave."]}
```

Teste: Evacuações por dia = 5; Temperatura = 37; Frequência cardíaca = 90; Hemoglobina = 13; VHS = 20; Sangue nas fezes = marcado → **Moderada · Entre os critérios de leve e de grave.**

### Escore de Mayo (parcial) · `mayo`

| Chave | Campo | Tipo | Unidade | Opções ou pontos | Preenche de | Obrigatório |
|---|---|---|---|---|---|---|
| `f` | Frequência evacuatória | escolha única |  | 0 · normal / 1 · 1 a 2 a mais que o normal / 2 · 3 a 4 a mais / 3 · 5 ou mais a mais |  | sim |
| `s` | Sangramento retal | escolha única |  | 0 · sem sangue / 1 · raias em menos da metade / 2 · sangue evidente na maioria / 3 · só sangue |  | sim |
| `g` | Avaliação global do médico | escolha única |  | 0 · normal / 1 · doença leve / 2 · moderada / 3 · grave |  | sim |

```js
v=>sc(soma(v,["f","s","g"]),[[1,"Remissão."],[4,"Atividade leve."],[7,"Atividade moderada."]],"Atividade grave.")
```

Teste: Frequência evacuatória = 1 · 1 a 2 a mais que o normal; Sangramento retal = 1 · raias em menos da metade; Avaliação global do médico = 1 · doença leve → **3 pontos · Atividade leve.**
