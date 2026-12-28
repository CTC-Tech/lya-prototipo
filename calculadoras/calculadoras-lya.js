/* Calculadoras clínicas da Lya · definições e cálculos
   Gerado a partir do protótipo (prototipo-lya.html). Sem dependências e sem chamada à Lya: a conta é feita no próprio front.
   Atenção: conferir com um médico antes de usar em paciente (ver README.md desta pasta).
   Campo: k=chave · l=rótulo · u=unidade · t=tipo (n número, s escolha única, c marcação, d data, x texto) · o=opções · p=pontos · pre=preenchimento · opt=opcional · when=condição para aparecer */
const CALC_META=[
 {
  "id": "dasi",
  "nome": "DASI",
  "secao": "Cardiologia",
  "referencia": "Hlatky MA, et al. Am J Cardiol. 1989;64(5):304-310"
 },
 {
  "id": "ascvd",
  "nome": "ASCVD Risk",
  "secao": "Cardiologia",
  "referencia": "Goff DC Jr, et al. Circulation. 2014;129(25 Suppl 2):S49-S73"
 },
 {
  "id": "cha2ds2_vasc",
  "nome": "CHA₂DS₂-VASc",
  "secao": "Cardiologia",
  "referencia": "Lip GY, et al. Chest. 2010;137(2):263-272"
 },
 {
  "id": "framingham",
  "nome": "Framingham Risk",
  "secao": "Cardiologia",
  "referencia": "Wilson PW, et al. Circulation. 1998;97(18):1837-1847"
 },
 {
  "id": "grace_acs",
  "nome": "GRACE ACS",
  "secao": "Cardiologia",
  "referencia": "Fox KA, et al. BMJ. 2006;333(7578):1091"
 },
 {
  "id": "has_bled",
  "nome": "HAS-BLED",
  "secao": "Cardiologia",
  "referencia": "Pisters R, et al. Chest. 2010;138(5):1093-1100"
 },
 {
  "id": "heart_score",
  "nome": "HEART Score",
  "secao": "Cardiologia",
  "referencia": "Six AJ, et al. Neth Heart J. 2008;16(6):191-196"
 },
 {
  "id": "rcri",
  "nome": "RCRI",
  "secao": "Cardiologia",
  "referencia": "Lee TH, et al. Circulation. 1999;100(10):1043-1049"
 },
 {
  "id": "qtc",
  "nome": "QTc",
  "secao": "Cardiologia",
  "referencia": "Bazett HC. Heart. 1920;7:353-370"
 },
 {
  "id": "qtc_framingham",
  "nome": "QTc (Framingham)",
  "secao": "Cardiologia",
  "referencia": "Sagie A, et al. Am J Cardiol. 1992;70(7):797-801"
 },
 {
  "id": "qtc_fridericia",
  "nome": "QTc (Fridericia)",
  "secao": "Cardiologia",
  "referencia": "Fridericia LS. Acta Med Scand. 1920;53:469-486"
 },
 {
  "id": "qtc_hodges",
  "nome": "QTc (Hodges)",
  "secao": "Cardiologia",
  "referencia": "Hodges M, et al. Cardiac Pacing: Proceedings. 1983"
 },
 {
  "id": "qtc_rautaharju",
  "nome": "QTc (Rautaharju)",
  "secao": "Cardiologia",
  "referencia": "Rautaharju PM, et al. Can J Cardiol. 2014;30(9):976-982"
 },
 {
  "id": "albumin_corrected_anion_gap",
  "nome": "Albumin-Corrected Anion Gap",
  "secao": "Renal e eletrólitos",
  "referencia": "Figge J, et al. J Lab Clin Med. 1998;131(5):448-454"
 },
 {
  "id": "albumin_corrected_delta_gap",
  "nome": "Albumin-Corrected Delta Gap",
  "secao": "Renal e eletrólitos",
  "referencia": "Figge J, et al. J Lab Clin Med. 1998;131(5):448-454"
 },
 {
  "id": "albumin_corrected_delta_ratio",
  "nome": "Albumin-Corrected Delta Ratio",
  "secao": "Renal e eletrólitos",
  "referencia": "Figge J, et al. J Lab Clin Med. 1998;131(5):448-454"
 },
 {
  "id": "anion_gap",
  "nome": "Anion Gap",
  "secao": "Renal e eletrólitos",
  "referencia": "Kraut JA, Madias NE. Clin J Am Soc Nephrol. 2007;2(1):162-174"
 },
 {
  "id": "corrected_calcium",
  "nome": "Corrected Calcium",
  "secao": "Renal e eletrólitos",
  "referencia": "Payne RB, et al. Br Med J. 1973;4(5893):643-646"
 },
 {
  "id": "creatinine_clearance",
  "nome": "Creatinine Clearance",
  "secao": "Renal e eletrólitos",
  "referencia": "Cockcroft DW, Gault MH. Nephron. 1976;16(1):31-41"
 },
 {
  "id": "delta_gap",
  "nome": "Delta Gap",
  "secao": "Renal e eletrólitos",
  "referencia": "Narins RG, Emmett M. Medicine (Baltimore). 1980;59(3):161-187"
 },
 {
  "id": "delta_ratio",
  "nome": "Delta Ratio",
  "secao": "Renal e eletrólitos",
  "referencia": "Haber RJ. Am J Med. 1991;91(6):591-599"
 },
 {
  "id": "egfr",
  "nome": "eGFR (CKD-EPI)",
  "secao": "Renal e eletrólitos",
  "referencia": "Inker LA, et al. N Engl J Med. 2021;385(19):1737-1749"
 },
 {
  "id": "fena",
  "nome": "FENa",
  "secao": "Renal e eletrólitos",
  "referencia": "Espinel CH. JAMA. 1976;236(6):579-581"
 },
 {
  "id": "ldl",
  "nome": "LDL (Friedewald)",
  "secao": "Renal e eletrólitos",
  "referencia": "Friedewald WT, et al. Clin Chem. 1972;18(6):499-502"
 },
 {
  "id": "mdrd_gfr",
  "nome": "MDRD GFR",
  "secao": "Renal e eletrólitos",
  "referencia": "Levey AS, et al. Ann Intern Med. 2006;145(4):247-254"
 },
 {
  "id": "serum_osmolality",
  "nome": "Serum Osmolality",
  "secao": "Renal e eletrólitos",
  "referencia": "Purssell RA, et al. J Toxicol Clin Toxicol. 2001;39(5):405-410"
 },
 {
  "id": "sodium_correction",
  "nome": "Sodium Correction",
  "secao": "Renal e eletrólitos",
  "referencia": "Hillier TA, et al. Am J Med. 1999;106(4):399-403"
 },
 {
  "id": "free_water_deficit",
  "nome": "Free Water Deficit",
  "secao": "Renal e eletrólitos",
  "referencia": "Adrogue HJ, Madias NE. N Engl J Med. 2000;342(20):1493-1499"
 },
 {
  "id": "apache_ii",
  "nome": "APACHE II",
  "secao": "Terapia intensiva",
  "referencia": "Knaus WA, et al. Crit Care Med. 1985;13(10):818-829"
 },
 {
  "id": "charlson",
  "nome": "Charlson Comorbidity",
  "secao": "Terapia intensiva",
  "referencia": "Charlson ME, et al. J Chronic Dis. 1987;40(5):373-383"
 },
 {
  "id": "gcs",
  "nome": "Glasgow Coma Scale",
  "secao": "Terapia intensiva",
  "referencia": "Teasdale G, Jennett B. Lancet. 1974;2(7872):81-84"
 },
 {
  "id": "glasgow_blatchford",
  "nome": "Glasgow-Blatchford",
  "secao": "Terapia intensiva",
  "referencia": "Blatchford O, et al. Lancet. 2000;356(9238):1318-1321"
 },
 {
  "id": "nihss",
  "nome": "NIHSS",
  "secao": "Terapia intensiva",
  "referencia": "Brott T, et al. Stroke. 1989;20(7):864-870"
 },
 {
  "id": "sirs",
  "nome": "SIRS Criteria",
  "secao": "Terapia intensiva",
  "referencia": "Bone RC, et al. Chest. 1992;101(6):1644-1655"
 },
 {
  "id": "sofa",
  "nome": "SOFA",
  "secao": "Terapia intensiva",
  "referencia": "Vincent JL, et al. Intensive Care Med. 1996;22(7):707-710"
 },
 {
  "id": "gad7",
  "nome": "GAD-7",
  "secao": "Saúde mental",
  "referencia": "Spitzer RL, Kroenke K, Williams JBW, Löwe B. Arch Intern Med. 2006;166(10):1092-1097"
 },
 {
  "id": "phq9",
  "nome": "PHQ-9",
  "secao": "Saúde mental",
  "referencia": "Kroenke K, et al. J Gen Intern Med. 2001;16(9):606-613"
 },
 {
  "id": "caprini",
  "nome": "Caprini Score",
  "secao": "Hematologia",
  "referencia": "Caprini JA. Dis Mon. 2005;51(2-3):70-78"
 },
 {
  "id": "padua",
  "nome": "Padua Prediction",
  "secao": "Hematologia",
  "referencia": "Barbar S, et al. J Thromb Haemost. 2010;8(11):2450-2457"
 },
 {
  "id": "wells_dvt",
  "nome": "Wells (DVT)",
  "secao": "Hematologia",
  "referencia": "Wells PS, et al. Ann Intern Med. 2003;138(2):787-794"
 },
 {
  "id": "wells_pe",
  "nome": "Wells (PE)",
  "secao": "Hematologia",
  "referencia": "Wells PS, et al. Ann Intern Med. 2001;135(2):98-107"
 },
 {
  "id": "perc",
  "nome": "PERC Rule",
  "secao": "Hematologia",
  "referencia": "Kline JA, et al. J Thromb Haemost. 2004;2(8):1247-1255"
 },
 {
  "id": "centor",
  "nome": "Centor Score",
  "secao": "Respiratório e infecção",
  "referencia": "McIsaac WJ, et al. CMAJ. 1998;158(1):75-83"
 },
 {
  "id": "curb65",
  "nome": "CURB-65",
  "secao": "Respiratório e infecção",
  "referencia": "Lim WS, et al. Thorax. 2003;58(5):377-382"
 },
 {
  "id": "feverpain",
  "nome": "FeverPAIN",
  "secao": "Respiratório e infecção",
  "referencia": "Little P, et al. BMJ. 2013;347:f5806"
 },
 {
  "id": "psi",
  "nome": "PSI/PORT Score",
  "secao": "Respiratório e infecção",
  "referencia": "Fine MJ, et al. N Engl J Med. 1997;336(4):243-250"
 },
 {
  "id": "child_pugh",
  "nome": "Child-Pugh",
  "secao": "Fígado",
  "referencia": "Pugh RN, et al. Br J Surg. 1973;60(8):646-649"
 },
 {
  "id": "meld_na",
  "nome": "MELD-Na",
  "secao": "Fígado",
  "referencia": "Kim WR, et al. Hepatology. 2008;47(6):1363-1370"
 },
 {
  "id": "fib4",
  "nome": "FIB-4",
  "secao": "Fígado",
  "referencia": "Vallet-Pichard A, et al. Hepatology. 2007;46(1):32-36"
 },
 {
  "id": "homa_ir",
  "nome": "HOMA-IR",
  "secao": "Metabólico",
  "referencia": "Matthews DR, et al. Diabetologia. 1985;28(7):412-419"
 },
 {
  "id": "estimated_due_date",
  "nome": "Estimated Due Date",
  "secao": "Obstetrícia",
  "referencia": "Naegele FC. Lehrbuch der Geburtshülfe. 1830"
 },
 {
  "id": "gestational_age",
  "nome": "Gestational Age",
  "secao": "Obstetrícia",
  "referencia": "ACOG Committee Opinion No. 700. Obstet Gynecol. 2017;129(5):e150-e154"
 },
 {
  "id": "apgar",
  "nome": "APGAR",
  "secao": "Pediatria",
  "referencia": "Apgar V. Anesth Analg. 1953;32(4):260-267"
 },
 {
  "id": "pecarn",
  "nome": "PECARN",
  "secao": "Pediatria",
  "referencia": "Kuppermann N, et al. Lancet. 2009;374(9696):1160-1170"
 },
 {
  "id": "maintenance_fluids",
  "nome": "Maintenance Fluids",
  "secao": "Pediatria",
  "referencia": "Holliday MA, Segar WE. Pediatrics. 1957;19(5):823-832"
 },
 {
  "id": "stop_bang",
  "nome": "STOP-BANG",
  "secao": "Perioperatório e anestesia",
  "referencia": "Chung F, et al. Anesthesiology. 2008;108(5):812-821"
 },
 {
  "id": "morphine_milligram_equivalents",
  "nome": "MME",
  "secao": "Dose de medicamentos",
  "referencia": "CDC Clinical Practice Guideline for Prescribing Opioids. 2022"
 },
 {
  "id": "paracetamol_dose",
  "nome": "Paracetamol Dose",
  "secao": "Dose de medicamentos",
  "referencia": "Acetaminophen Prescribing Information. FDA."
 },
 {
  "id": "steroid_conversion",
  "nome": "Steroid Conversion",
  "secao": "Dose de medicamentos",
  "referencia": "Liu D, et al. Allergy Asthma Clin Immunol. 2013;9(1):30"
 },
 {
  "id": "adjusted_body_weight",
  "nome": "Adjusted Body Weight",
  "secao": "Medidas e conversões",
  "referencia": "Winter MA, et al. Ann Pharmacother. 2012;46(7-8):1007-1017"
 },
 {
  "id": "bmi",
  "nome": "IMC",
  "secao": "Medidas e conversões",
  "referencia": "WHO Expert Consultation. Lancet. 2004;363(9403):157-163"
 },
 {
  "id": "bsa",
  "nome": "BSA",
  "secao": "Medidas e conversões",
  "referencia": "Mosteller RD. N Engl J Med. 1987;317(17):1098"
 },
 {
  "id": "ideal_body_weight",
  "nome": "Ideal Body Weight",
  "secao": "Medidas e conversões",
  "referencia": "Devine BJ. Drug Intell Clin Pharm. 1974;8:650-655"
 },
 {
  "id": "map",
  "nome": "MAP",
  "secao": "Medidas e conversões",
  "referencia": "Sesso HD, et al. Hypertension. 2000;36(5):801-807"
 },
 {
  "id": "concentration_convert",
  "nome": "Concentration Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "height_convert",
  "nome": "Height Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "mass_convert",
  "nome": "Mass Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "meq_convert",
  "nome": "mEq Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "mole_convert",
  "nome": "Mole Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "pressure_convert",
  "nome": "Pressure Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "temperature_convert",
  "nome": "Temperature Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "volume_convert",
  "nome": "Volume Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "weight_convert",
  "nome": "Weight Convert",
  "secao": "Medidas e conversões",
  "referencia": ""
 },
 {
  "id": "business_math",
  "nome": "Business Math",
  "secao": "Outros",
  "referencia": "Internal arithmetic utility for business/administrative calculations"
 }
];

const numBR=x=>parseFloat(String(x).replace(",",".").replace(/[^0-9.]/g,""));
const fmt=(n,d)=>n.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const cN=(k,l,u,x)=>({k,l,u,t:"n",...x}),cS=(k,l,o,x)=>({k,l,t:"s",o:o.map((y,i)=>Array.isArray(y)?y:[y,i]),...x}),cC=(k,l,p,x)=>({k,l,p:p||0,t:"c",...x}),cD=(k,l,x)=>({k,l,t:"d",...x});
const cList=(rows)=>rows.map((r,i)=>cC("c"+i,r[0],r[1],r[2]));
const cAge=()=>cN("age","Idade","anos",{pre:"age"}),cSex=()=>cS("sex","Sexo",[["Feminino","F"],["Masculino","M"]],{pre:"sex"}),cW=()=>cN("w","Peso","kg",{pre:"w"}),cH=()=>cN("h","Altura","cm",{pre:"h"});
const ageGe=n=>p=>p.age&&+p.age.v>=n?{v:true,src:"Cadastro"}:null;
const faixa=(x,cortes,resto)=>{const c=cortes.find(y=>x<=y[0]);return c?c[1]:resto};
const pts=(x,d)=>[fmt(x,Number.isInteger(x)?0:d||1),x===1?"ponto":"pontos"];
const sc=(x,cortes,resto)=>[...pts(x),faixa(x,cortes,resto)];
const soma=(v,keys)=>keys.reduce((a,k)=>a+(+v[k]||0),0);
const qtcF=(n,f,desc)=>({f:[cN("qt","Intervalo QT","ms"),cN("fc","Frequência cardíaca","bpm",desc)],run:(v)=>{if(!(v.qt>0&&v.fc>0))return null;const x=f(v.qt,v.fc);return [fmt(x,0),"ms",x>500?"Muito prolongado: risco aumentado de arritmia.":x>460?"Prolongado.":x>450?"Prolongado para homens; limite para mulheres.":"Dentro do esperado."]}});
const gapF=(alb)=>[cN("na","Sódio","mEq/L"),cN("cl","Cloreto","mEq/L"),cN("hco","Bicarbonato","mEq/L"),...(alb?[cN("alb","Albumina","g/dL")]:[])];
const ag=v=>v.na-(v.cl+v.hco),agc=v=>ag(v)+2.5*(4-v.alb);
const dratio=(g,h)=>{if(24-h===0)return "Não se calcula com bicarbonato 24.";const x=(g-12)/(24-h);return [fmt(x,2),"",x<0.4?"Sugere acidose metabólica hiperclorêmica.":x<=1?"Sugere acidose mista (ânion gap alto e normal).":x<=2?"Sugere acidose com ânion gap alto.":"Sugere alcalose metabólica ou acidose respiratória crônica associada."]};
const ibw=v=>(v.sex==="M"?50:45.5)+2.3*(v.h/2.54-60);
const conv=(units,dec)=>({f:[cN("x","Valor",""),cS("de","De",units.map(u=>[u[0],u[0]])),cS("para","Para",units.map(u=>[u[0],u[0]]))],run:v=>{const F=k=>units.find(u=>u[0]===k)[1],r=v.x*F(v.de)/F(v.para);return [r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4}),v.para,`${String(v.x).replace(".",",")} ${v.de} = ${r.toLocaleString("pt-BR",{maximumFractionDigits:dec||4})} ${v.para}`]}});
const q03=(rows)=>rows.map((l,i)=>cS("q"+i,l,["Nenhuma vez","Vários dias","Mais da metade dos dias","Quase todos os dias"]));
const nih=(k,l,o)=>cS(k,l,o.map((t,i)=>[i+" · "+t,i]));

const CALC_F={
 dasi:{intro:"Marque o que o paciente consegue fazer.",f:cList([["Cuidar de si (comer, vestir-se, tomar banho)",2.75],["Andar dentro de casa",1.75],["Andar 1 a 2 quarteirões no plano",2.75],["Subir um lance de escada ou uma ladeira",5.5],["Correr uma distância curta",8],["Trabalho leve em casa (tirar pó, lavar louça)",2.7],["Trabalho moderado em casa (aspirar, varrer)",3.5],["Trabalho pesado em casa (esfregar o chão, erguer móveis)",8],["Trabalho no quintal",4.5],["Ter relações sexuais",5.25],["Lazer moderado (bicicleta, dança)",6],["Esporte intenso (natação, corrida)",7.5]]),
   run:(v,s)=>{const vo=.43*s+9.6;return [fmt(s,2),"pontos",`VO₂ pico estimado ${fmt(vo,1)} mL/kg/min · ${fmt(vo/3.5,1)} METs`]}},
 ascvd:{f:[cAge(),cSex(),cS("raca","Raça usada na fórmula",[["Branca","b"],["Negra","n"]]),cN("ct","Colesterol total","mg/dL"),cN("hdl","HDL","mg/dL"),cN("pas","PA sistólica","mmHg"),cC("trat","Em tratamento para pressão"),cC("fuma","Fuma atualmente"),cC("dm","Diabetes")],
   run:v=>{if(v.age<40||v.age>79)return "A fórmula vale de 40 a 79 anos.";const a=Math.log(v.age),t=Math.log(v.ct),h=Math.log(v.hdl),p=Math.log(v.pas),s=+v.fuma,d=+v.dm,tr=v.trat;let x,m,S0;
     if(v.sex==="F"&&v.raca==="b"){x=-29.799*a+4.884*a*a+13.540*t-3.114*a*t-13.578*h+3.149*a*h+(tr?2.019:1.957)*p+7.574*s-1.665*a*s+.661*d;m=-29.18;S0=.9665}
     else if(v.sex==="F"){x=17.114*a+.940*t-18.920*h+4.475*a*h+(tr?29.291*p-6.432*a*p:27.820*p-6.087*a*p)+.691*s+.874*d;m=86.61;S0=.9533}
     else if(v.raca==="b"){x=12.344*a+11.853*t-2.664*a*t-7.990*h+1.769*a*h+(tr?1.797:1.764)*p+7.837*s-1.795*a*s+.658*d;m=61.18;S0=.9144}
     else{x=2.469*a+.302*t-.307*h+(tr?1.916:1.809)*p+.549*s+.645*d;m=19.54;S0=.8954}
     const r=(1-Math.pow(S0,Math.exp(x-m)))*100;return [fmt(r,1),"% em 10 anos",r<5?"Risco baixo.":r<7.5?"Risco limítrofe.":r<20?"Risco intermediário.":"Risco alto."]}},
 cha2ds2_vasc:{f:[cAge(),cSex(),...cList([["Insuficiência cardíaca ou disfunção do VE",1],["Hipertensão",1],["Diabetes",1],["AVC, AIT ou tromboembolismo prévio",2],["Doença vascular",1]])],
   run:(v,s)=>sc(s+(v.age>=75?2:v.age>=65?1:0)+(v.sex==="F"?1:0),[[0,"Risco baixo de AVC."],[1,"Risco baixo a moderado de AVC."]],"Risco moderado a alto: avaliar anticoagulação.")},
 framingham:{f:[cAge(),cSex(),cN("ct","Colesterol total","mg/dL"),cN("hdl","HDL","mg/dL"),cN("pas","PA sistólica","mmHg"),cC("trat","Em tratamento para pressão"),cC("fuma","Fuma atualmente"),cC("dm","Diabetes")],
   run:v=>{if(v.age<30||v.age>74)return "A fórmula vale de 30 a 74 anos.";const M=v.sex==="M",a=Math.log(v.age),t=Math.log(v.ct),h=Math.log(v.hdl),p=Math.log(v.pas);
     const x=M?3.06117*a+1.12370*t-.93263*h+(v.trat?1.99881:1.93303)*p+.65451*v.fuma+.57367*v.dm-23.9802:2.32888*a+1.20904*t-.70833*h+(v.trat?2.82263:2.76157)*p+.52873*v.fuma+.69154*v.dm-26.1931;
     const r=(1-Math.pow(M?.88936:.95012,Math.exp(x)))*100;return [fmt(r,1),"% em 10 anos",r<10?"Risco baixo de doença cardiovascular.":r<20?"Risco intermediário.":"Risco alto."]}},
 grace_acs:{f:[cAge(),cN("fc","Frequência cardíaca","bpm"),cN("pas","PA sistólica","mmHg"),cN("cr","Creatinina","mg/dL"),cS("killip","Classe Killip",[["I · sem congestão",0],["II · estertores ou B3",20],["III · edema agudo de pulmão",39],["IV · choque cardiogênico",59]]),cC("st","Desvio do segmento ST",28),cC("mk","Marcadores cardíacos elevados",14),cC("pcr","Parada cardíaca na admissão",39)],
   run:(v,s)=>{const x=s+v.killip+faixa(v.age,[[29,0],[39,8],[49,25],[59,41],[69,58],[79,75],[89,91]],100)+faixa(v.fc,[[50,0],[69,3],[89,9],[109,15],[149,24],[199,38]],46)+faixa(v.pas,[[80,58],[99,53],[119,43],[139,34],[159,24],[199,10]],0)+faixa(v.cr,[[.39,1],[.79,4],[1.19,7],[1.59,10],[1.99,13],[3.99,21]],28);
     return sc(x,[[108,"Risco baixo de óbito hospitalar."],[140,"Risco intermediário de óbito hospitalar."]],"Risco alto de óbito hospitalar.")}},
 has_bled:{f:cList([["Hipertensão não controlada (PAS acima de 160)",1],["Função renal alterada (diálise, transplante, creatinina acima de 2,26 mg/dL)",1],["Função hepática alterada (cirrose ou exames muito elevados)",1],["AVC prévio",1],["Sangramento prévio ou predisposição",1],["INR instável",1],["Idade acima de 65 anos",1,{pre:ageGe(66)}],["Uso de antiplaquetário ou anti-inflamatório",1],["Excesso de álcool",1]]),
   run:(v,s)=>sc(s,[[1,"Risco baixo de sangramento."],[2,"Risco moderado de sangramento."]],"Risco alto de sangramento: corrigir o que for possível.")},
 heart_score:{f:[cS("h","História",["Pouco suspeita","Moderadamente suspeita","Muito suspeita"]),cS("e","ECG",["Normal","Alteração inespecífica de repolarização","Desvio significativo do ST"]),cS("a","Idade",["Menos de 45 anos","45 a 64 anos","65 anos ou mais"],{pre:p=>p.age?{v:+p.age.v>=65?"2":+p.age.v>=45?"1":"0",src:"Cadastro"}:null}),cS("f","Fatores de risco",["Nenhum","1 ou 2","3 ou mais, ou doença aterosclerótica"]),cS("t","Troponina",["Normal","1 a 3 vezes o limite","Mais de 3 vezes o limite"])],
   run:v=>sc(soma(v,["h","e","a","f","t"]),[[3,"Risco baixo de evento cardíaco."],[6,"Risco moderado: observar e investigar."]],"Risco alto: avaliar estratégia invasiva.")},
 rcri:{f:cList([["Cirurgia de alto risco",1],["Doença isquêmica do coração",1],["Insuficiência cardíaca",1],["Doença cerebrovascular (AVC ou AIT)",1],["Diabetes em uso de insulina",1],["Creatinina pré-operatória acima de 2,0 mg/dL",1]]),
   run:(v,s)=>sc(s,[[0,"Classe I: risco cardíaco muito baixo."],[1,"Classe II: risco baixo."],[2,"Classe III: risco moderado."]],"Classe IV: risco alto.")},
 qtc:qtcF("Bazett",(q,f)=>q/Math.sqrt(60/f)),
 qtc_framingham:qtcF("Framingham",(q,f)=>q+.154*(1000-60000/f)),
 qtc_fridericia:qtcF("Fridericia",(q,f)=>q/Math.cbrt(60/f)),
 qtc_hodges:qtcF("Hodges",(q,f)=>q+1.75*(f-60)),
 qtc_rautaharju:qtcF("Rautaharju",(q,f)=>q*(120+f)/180),
 anion_gap:{f:gapF(),run:v=>{const x=ag(v);return [fmt(x,1),"mEq/L",x>12?"Elevado.":x<8?"Baixo.":"Normal (8 a 12)."]}},
 albumin_corrected_anion_gap:{f:gapF(1),run:v=>{const x=agc(v);return [fmt(x,1),"mEq/L",x>12?"Elevado após corrigir pela albumina.":"Sem elevação após corrigir pela albumina."]}},
 delta_gap:{f:gapF(),run:v=>{const x=ag(v)-12;return [fmt(x,1),"mEq/L","Variação do ânion gap em relação a 12."]}},
 albumin_corrected_delta_gap:{f:gapF(1),run:v=>{const x=agc(v)-12;return [fmt(x,1),"mEq/L","Variação do ânion gap corrigido em relação a 12."]}},
 delta_ratio:{f:gapF(),run:v=>dratio(ag(v),v.hco)},
 albumin_corrected_delta_ratio:{f:gapF(1),run:v=>dratio(agc(v),v.hco)},
 corrected_calcium:{f:[cN("ca","Cálcio total","mg/dL"),cN("alb","Albumina","g/dL")],run:v=>{const x=v.ca+.8*(4-v.alb);return [fmt(x,1),"mg/dL",x>10.5?"Hipercalcemia.":x<8.5?"Hipocalcemia.":"Normal (8,5 a 10,5)."]}},
 creatinine_clearance:{f:[cAge(),cSex(),cW(),cN("cr","Creatinina","mg/dL")],run:v=>{if(!(v.cr>0))return null;const x=(140-v.age)*v.w/(72*v.cr)*(v.sex==="F"?.85:1);return [fmt(x,0),"mL/min",x>=90?"Função renal preservada.":x>=60?"Redução leve.":x>=30?"Redução moderada: revisar doses.":x>=15?"Redução grave: revisar doses.":"Falência renal."]}},
 egfr:{f:[cAge(),cSex(),cN("cr","Creatinina","mg/dL")],run:v=>{if(!(v.cr>0))return null;const F=v.sex==="F",k=F?.7:.9,al=F?-.241:-.302,x=142*Math.pow(Math.min(v.cr/k,1),al)*Math.pow(Math.max(v.cr/k,1),-1.2)*Math.pow(.9938,v.age)*(F?1.012:1);return [fmt(x,0),"mL/min/1,73 m²",faixa(-x,[[-90,"Estágio G1: normal ou elevada."],[-60,"Estágio G2: redução leve."],[-45,"Estágio G3a: redução leve a moderada."],[-30,"Estágio G3b: redução moderada a grave."],[-15,"Estágio G4: redução grave."]],"Estágio G5: falência renal.")]}},
 mdrd_gfr:{f:[cAge(),cSex(),cN("cr","Creatinina","mg/dL")],run:v=>{if(!(v.cr>0))return null;const x=175*Math.pow(v.cr,-1.154)*Math.pow(v.age,-.203)*(v.sex==="F"?.742:1);return [fmt(x,0),"mL/min/1,73 m²",x>=60?"Sem redução importante.":x>=30?"Redução moderada.":x>=15?"Redução grave.":"Falência renal."]}},
 fena:{f:[cN("una","Sódio na urina","mEq/L"),cN("pcr","Creatinina no sangue","mg/dL"),cN("pna","Sódio no sangue","mEq/L"),cN("ucr","Creatinina na urina","mg/dL")],run:v=>{if(!(v.pna>0&&v.ucr>0))return null;const x=v.una*v.pcr/(v.pna*v.ucr)*100;return [fmt(x,2),"%",x<1?"Sugere causa pré-renal.":x>2?"Sugere lesão tubular.":"Indeterminado."]}},
 ldl:{f:[cN("ct","Colesterol total","mg/dL"),cN("hdl","HDL","mg/dL"),cN("tg","Triglicerídeos","mg/dL")],run:v=>{if(v.tg>=400)return "Friedewald não vale com triglicerídeos a partir de 400 mg/dL.";const x=v.ct-v.hdl-v.tg/5;return x<0?null:[fmt(x,0),"mg/dL",x<100?"Ótimo.":x<130?"Desejável.":x<160?"Limítrofe.":x<190?"Alto.":"Muito alto."]}},
 serum_osmolality:{f:[cN("na","Sódio","mEq/L"),cN("gli","Glicose","mg/dL"),cN("ur","Ureia","mg/dL")],run:v=>{const x=2*v.na+v.gli/18+v.ur/6;return [fmt(x,0),"mOsm/kg",x>295?"Elevada.":x<275?"Baixa.":"Normal (275 a 295)."]}},
 sodium_correction:{f:[cN("na","Sódio medido","mEq/L"),cN("gli","Glicose","mg/dL")],run:v=>{const x=v.na+2.4*(v.gli-100)/100;return [fmt(x,0),"mEq/L",x>145?"Sódio corrigido alto.":x<135?"Sódio corrigido baixo.":"Sódio corrigido normal."]}},
 free_water_deficit:{f:[cW(),cSex(),cN("na","Sódio atual","mEq/L"),cN("alvo","Sódio desejado","mEq/L",{pre:{v:"140",src:"Padrão"}})],run:v=>{if(!(v.alvo>0))return null;const x=(v.sex==="M"?.6:.5)*v.w*(v.na/v.alvo-1);return x<=0?"Sem déficit: o sódio não está acima do desejado.":[fmt(x,1),"L","Repor aos poucos, acompanhando o sódio."]}},
 apache_ii:{f:[cAge(),cN("temp","Temperatura","°C"),cN("pam","PA média","mmHg"),cN("fc","Frequência cardíaca","bpm"),cN("fr","Frequência respiratória","irpm"),cN("fio","FiO₂","%"),cN("aa","Gradiente A-a","mmHg",{when:v=>v.fio>=50}),cN("pao","PaO₂","mmHg",{when:v=>!(v.fio>=50)}),cN("ph","pH arterial",""),cN("na","Sódio","mEq/L"),cN("k","Potássio","mEq/L"),cN("cr","Creatinina","mg/dL"),cN("ht","Hematócrito","%"),cN("leu","Leucócitos","mil/mm³"),cN("gcs","Glasgow","3 a 15"),cS("cron","Insuficiência grave de órgão ou imunossupressão",[["Não",0],["Sim · clínico ou cirurgia de urgência",5],["Sim · cirurgia eletiva",2]]),cC("ira","Insuficiência renal aguda")],
   run:v=>{const R=(x,t)=>t.find(y=>x<y[0])[1],I=Infinity;let x=R(v.temp,[[30,4],[32,3],[34,2],[36,1],[38.5,0],[39,1],[41,3],[I,4]])+R(v.pam,[[50,4],[70,2],[110,0],[130,2],[160,3],[I,4]])+R(v.fc,[[40,4],[55,3],[70,2],[110,0],[140,2],[180,3],[I,4]])+R(v.fr,[[6,4],[10,2],[12,1],[25,0],[35,1],[50,3],[I,4]]);
     x+=v.fio>=50?R(v.aa,[[200,0],[350,2],[500,3],[I,4]]):(v.pao>70?0:v.pao>=61?1:v.pao>=55?3:4);
     x+=R(v.ph,[[7.15,4],[7.25,3],[7.33,2],[7.5,0],[7.6,1],[7.7,3],[I,4]])+R(v.na,[[111,4],[120,3],[130,2],[150,0],[155,1],[160,2],[180,3],[I,4]])+R(v.k,[[2.5,4],[3,2],[3.5,1],[5.5,0],[6,1],[7,3],[I,4]]);
     x+=R(v.cr,[[.6,2],[1.5,0],[2,2],[3.5,3],[I,4]])*(v.ira?2:1)+R(v.ht,[[20,4],[30,2],[46,0],[50,1],[60,2],[I,4]])+R(v.leu,[[1,4],[3,2],[15,0],[20,1],[40,2],[I,4]])+Math.max(0,15-v.gcs)+R(v.age,[[45,0],[55,2],[65,3],[75,5],[I,6]])+v.cron;
     return sc(x,[[9,"Gravidade menor."],[19,"Gravidade intermediária."],[29,"Gravidade alta."]],"Gravidade muito alta.")}},
 charlson:{f:[cAge(),...cList([["Infarto do miocárdio",1],["Insuficiência cardíaca",1],["Doença vascular periférica",1],["Doença cerebrovascular (AVC ou AIT)",1],["Demência",1],["DPOC",1],["Doença do tecido conjuntivo",1],["Úlcera péptica",1],["Doença hepática leve",1],["Doença hepática moderada ou grave",3],["Diabetes sem complicação",1],["Diabetes com complicação",2],["Hemiplegia",2],["Doença renal moderada ou grave",2],["Leucemia",2],["Linfoma",2],["Tumor sólido",2],["Tumor sólido com metástase",6],["AIDS",6]])],
   run:(v,s)=>sc(s+(v.age>=80?4:v.age>=70?3:v.age>=60?2:v.age>=50?1:0),[[0,"Sem comorbidade pontuada."],[2,"Carga de comorbidade leve."],[4,"Carga moderada."]],"Carga alta de comorbidade.")},
 gcs:{f:[cS("o","Abertura ocular",[["4 · espontânea",4],["3 · ao chamado",3],["2 · à dor",2],["1 · nenhuma",1]]),cS("vb","Resposta verbal",[["5 · orientado",5],["4 · confuso",4],["3 · palavras soltas",3],["2 · sons",2],["1 · nenhuma",1]]),cS("m","Resposta motora",[["6 · obedece comandos",6],["5 · localiza a dor",5],["4 · retira à dor",4],["3 · flexão anormal",3],["2 · extensão",2],["1 · nenhuma",1]])],
   run:v=>sc(v.o+v.vb+v.m,[[8,"Alteração grave."],[12,"Alteração moderada."]],"Alteração leve ou normal.")},
 glasgow_blatchford:{f:[cSex(),cN("ur","Ureia","mg/dL"),cN("hb","Hemoglobina","g/dL"),cN("pas","PA sistólica","mmHg"),cN("fc","Pulso","bpm"),cC("mel","Melena",1),cC("sin","Síncope",2),cC("hep","Doença hepática",2),cC("ic","Insuficiência cardíaca",2)],
   run:(v,s)=>{const u=v.ur/6.006;let x=s+(u>=25?6:u>=10?4:u>=8?3:u>=6.5?2:0);x+=v.sex==="M"?(v.hb<10?6:v.hb<12?3:v.hb<13?1:0):(v.hb<10?6:v.hb<12?1:0);x+=v.pas<90?3:v.pas<100?2:v.pas<110?1:0;x+=v.fc>=100?1:0;return sc(x,[[1,"Risco muito baixo: considerar acompanhamento ambulatorial."]],"Risco de precisar de intervenção.")}},
 nihss:{f:[nih("a","Nível de consciência",["alerta","sonolento","estupor","coma"]),nih("b","Perguntas (mês e idade)",["acerta as duas","acerta uma","não acerta"]),nih("c","Comandos (olhos e mão)",["faz os dois","faz um","não faz"]),nih("d","Olhar conjugado",["normal","paralisia parcial","desvio fixo"]),nih("e","Campos visuais",["sem perda","perda parcial","hemianopsia completa","perda bilateral"]),nih("f","Paralisia facial",["normal","leve","parcial","completa"]),nih("g","Braço esquerdo",["sem queda","queda lenta","não sustenta","sem força contra a gravidade","sem movimento"]),nih("h","Braço direito",["sem queda","queda lenta","não sustenta","sem força contra a gravidade","sem movimento"]),nih("i","Perna esquerda",["sem queda","queda lenta","não sustenta","sem força contra a gravidade","sem movimento"]),nih("j","Perna direita",["sem queda","queda lenta","não sustenta","sem força contra a gravidade","sem movimento"]),nih("k","Ataxia de membros",["ausente","em um membro","em dois ou mais"]),nih("l","Sensibilidade",["normal","perda leve a moderada","perda grave"]),nih("m","Linguagem",["normal","afasia leve a moderada","afasia grave","mutismo ou afasia global"]),nih("n","Disartria",["normal","leve a moderada","grave"]),nih("o","Extinção e desatenção",["ausente","parcial","completa"])],
   run:v=>sc(soma(v,"abcdefghijklmno".split("")),[[0,"Sem déficit medido."],[4,"AVC leve."],[15,"AVC moderado."],[20,"AVC moderado a grave."]],"AVC grave.")},
 sirs:{f:[cN("temp","Temperatura","°C"),cN("fc","Frequência cardíaca","bpm"),cN("fr","Frequência respiratória","irpm"),cN("leu","Leucócitos","mil/mm³")],run:v=>{const x=(v.temp>38||v.temp<36)+(v.fc>90)+(v.fr>20)+(v.leu>12||v.leu<4);return [String(x),"de 4 critérios",x>=2?"SIRS presente.":"SIRS ausente."]}},
 sofa:{intro:"Versão SOFA-2 (2025).",f:[cN("gcs","Glasgow","3 a 15"),cN("pf","Relação PaO₂/FiO₂","mmHg"),cN("plq","Plaquetas","mil/mm³"),cN("bt","Bilirrubina","mg/dL"),cN("pam","PA média","mmHg"),cN("ne","Noradrenalina + adrenalina","µg/kg/min",{opt:1}),cN("cr","Creatinina","mg/dL"),cS("du","Diurese",[["0,5 mL/kg/h ou mais",0],["Abaixo de 0,5 por 6 a 12 h",1],["Abaixo de 0,5 por 12 h ou mais",2],["Abaixo de 0,3 por 24 h, ou anúria por 12 h",3]]),cC("del","Em remédio para delirium"),cC("vent","Suporte ventilatório avançado ou ECMO"),cC("outro","Outro vasopressor ou inotrópico"),cC("mec","Suporte circulatório mecânico"),cC("trs","Em terapia renal substitutiva (ou com indicação)")],
   run:v=>{const g=v.gcs,br=Math.max(g>=15?0:g>=13?1:g>=9?2:g>=6?3:4,v.del?1:0),re=v.pf<=75&&v.vent?4:v.pf<=150&&v.vent?3:v.pf<=225?2:v.pf<=300?1:0,d=v.ne>0?v.ne:0,o=v.outro;
     const cv=v.mec||d>.4||(d>.2&&o)?4:d>.2||(d>0&&o)?3:d>0||o?2:v.pam<70?1:0,he=v.plq<=50?4:v.plq<=80?3:v.plq<=100?2:v.plq<=150?1:0,li=v.bt>12?4:v.bt>6?3:v.bt>3?2:v.bt>1.2?1:0,ri=v.trs?4:Math.max(v.cr>3.5?3:v.cr>2?2:v.cr>1.2?1:0,v.du);
     const x=br+re+cv+he+li+ri;return [...pts(x),`Neuro ${br} · Resp. ${re} · Cardio ${cv} · Fígado ${li} · Rim ${ri} · Coag. ${he}. Quanto maior, maior a gravidade.`]}},
 gad7:{intro:"Nas últimas 2 semanas, com que frequência o paciente se sentiu incomodado por:",f:q03(["Sentir-se nervoso, ansioso ou muito tenso","Não conseguir parar ou controlar as preocupações","Preocupar-se muito com várias coisas","Dificuldade para relaxar","Ficar tão agitado que é difícil ficar parado","Ficar facilmente aborrecido ou irritado","Sentir medo de que algo horrível aconteça"]),
   run:v=>sc(soma(v,[0,1,2,3,4,5,6].map(i=>"q"+i)),[[4,"Ansiedade mínima."],[9,"Ansiedade leve."],[14,"Ansiedade moderada."]],"Ansiedade grave.")},
 phq9:{intro:"Nas últimas 2 semanas, com que frequência o paciente se sentiu incomodado por:",f:q03(["Pouco interesse ou prazer em fazer as coisas","Sentir-se para baixo, deprimido ou sem perspectiva","Dificuldade para dormir ou dormir demais","Sentir-se cansado ou com pouca energia","Falta de apetite ou comer demais","Sentir-se mal consigo mesmo ou um fracasso","Dificuldade para se concentrar","Lentidão, ou agitação, percebida por outras pessoas","Pensar que seria melhor morrer ou se ferir"]),
   run:v=>{const r=sc(soma(v,[0,1,2,3,4,5,6,7,8].map(i=>"q"+i)),[[4,"Depressão mínima."],[9,"Depressão leve."],[14,"Depressão moderada."],[19,"Depressão moderadamente grave."]],"Depressão grave.");if(v.q8>0)r[2]+=" Atenção: item 9 positivo, avaliar risco de suicídio.";return r}},
 caprini:{f:[cAge(),...cList([["Cirurgia pequena programada",1],["Cirurgia grande há menos de 1 mês",1],["Varizes",1],["Doença inflamatória intestinal",1],["Pernas inchadas",1],["IMC acima de 25",1,{pre:p=>p.w&&p.h&&numBR(p.w.v)/Math.pow(p.h.v/100,2)>25?{v:true,src:"Cadastro"}:null}],["Infarto agudo",1],["Insuficiência cardíaca (menos de 1 mês)",1],["Sepse (menos de 1 mês)",1],["Doença pulmonar grave ou pneumonia (menos de 1 mês)",1],["DPOC",1],["Paciente clínico acamado",1],["Anticoncepcional ou reposição hormonal",1],["Gravidez ou pós-parto (menos de 1 mês)",1],["Natimorto, aborto de repetição ou prematuridade sem explicação",1],["Artroscopia",2],["Cirurgia grande (mais de 45 min)",2],["Laparoscopia (mais de 45 min)",2],["Câncer atual ou prévio",2],["Acamado há mais de 72 horas",2],["Gesso ou imobilização (menos de 1 mês)",2],["Acesso venoso central",2],["TVP ou TEP prévios",3],["História familiar de TVP ou TEP",3],["Fator V de Leiden",3],["Protrombina 20210A",3],["Anticoagulante lúpico",3],["Anticardiolipina",3],["Homocisteína elevada",3],["Trombocitopenia induzida por heparina",3],["Outra trombofilia",3],["AVC (menos de 1 mês)",5],["Artroplastia eletiva de membro inferior",5],["Fratura de quadril, pelve ou perna (menos de 1 mês)",5],["Lesão medular aguda (menos de 1 mês)",5]])],
   run:(v,s)=>sc(s+(v.age>=75?3:v.age>=61?2:v.age>=41?1:0),[[0,"Risco muito baixo de tromboembolismo venoso."],[2,"Risco baixo."],[4,"Risco moderado."]],"Risco alto: avaliar profilaxia.")},
 padua:{f:cList([["Câncer ativo",3],["Tromboembolismo venoso prévio",3],["Mobilidade reduzida",3],["Trombofilia",3],["Trauma ou cirurgia recente",2],["Idade de 70 anos ou mais",1,{pre:ageGe(70)}],["Insuficiência cardíaca ou respiratória",1],["Infarto ou AVC agudo",1],["Infecção aguda ou doença reumatológica",1],["Obesidade (IMC 30 ou mais)",1],["Tratamento hormonal",1]]),
   run:(v,s)=>sc(s,[[3,"Risco baixo de tromboembolismo."]],"Risco alto: avaliar profilaxia.")},
 wells_dvt:{f:cList([["Câncer ativo (tratamento em 6 meses ou paliativo)",1],["Paralisia, paresia ou gesso recente na perna",1],["Acamado há mais de 3 dias ou cirurgia grande em 12 semanas",1],["Dor no trajeto venoso profundo",1],["Perna inteira inchada",1],["Panturrilha mais de 3 cm maior que a outra",1],["Edema com cacifo só na perna com sintomas",1],["Veias colaterais superficiais (não varicosas)",1],["TVP já documentada",1],["Outro diagnóstico tão provável quanto TVP",-2]]),
   run:(v,s)=>sc(s,[[1,"TVP pouco provável."]],"TVP provável: investigar com ultrassom.")},
 wells_pe:{f:cList([["Sinais clínicos de TVP",3],["TEP é o diagnóstico mais provável",3],["Frequência cardíaca acima de 100",1.5],["Imobilização ou cirurgia nas últimas 4 semanas",1.5],["TVP ou TEP prévios",1.5],["Hemoptise",1],["Câncer (tratamento em 6 meses ou paliativo)",1]]),
   run:(v,s)=>sc(s,[[4,"TEP pouco provável."]],"TEP provável: investigar com imagem.")},
 perc:{intro:"Use só quando a suspeita clínica de TEP for baixa.",f:cList([["Idade de 50 anos ou mais",1,{pre:ageGe(50)}],["Frequência cardíaca de 100 ou mais",1],["Saturação abaixo de 95% em ar ambiente",1],["Inchaço em uma perna só",1],["Hemoptise",1],["Cirurgia ou trauma nas últimas 4 semanas",1],["TVP ou TEP prévios",1],["Uso de hormônio (anticoncepcional, reposição)",1]]),
   run:(v,s)=>[String(s),"critério(s)",s===0?"Todos ausentes: TEP pode ser descartado sem exames.":"PERC positivo: seguir investigação."]},
 centor:{f:[cAge(),...cList([["Exsudato ou inchaço nas amígdalas",1],["Gânglios cervicais anteriores dolorosos",1],["Febre (acima de 38 °C)",1],["Sem tosse",1]])],
   run:(v,s)=>sc(s+(v.age<15?1:v.age>=45?-1:0),[[1,"Baixa chance de estreptococo: sem teste."],[3,"Fazer teste rápido ou cultura."]],"Alta chance de estreptococo.")},
 curb65:{f:cList([["Confusão mental nova",1],["Ureia acima de 42 mg/dL",1],["Frequência respiratória de 30 ou mais",1],["PA sistólica abaixo de 90 ou diastólica até 60",1],["Idade de 65 anos ou mais",1,{pre:ageGe(65)}]]),
   run:(v,s)=>sc(s,[[1,"Risco baixo: considerar tratamento em casa."],[2,"Risco intermediário: considerar internação."]],"Risco alto: internar e avaliar UTI.")},
 feverpain:{f:cList([["Febre nas últimas 24 horas",1],["Pus nas amígdalas",1],["Procurou atendimento em até 3 dias",1],["Amígdalas muito inflamadas",1],["Sem tosse ou coriza",1]]),
   run:(v,s)=>sc(s,[[1,"Sem antibiótico."],[3,"Considerar prescrição adiada."]],"Considerar antibiótico.")},
 psi:{intro:"Exames não preenchidos contam como normais.",f:[cAge(),cSex(),cN("fr","Frequência respiratória","irpm"),cN("pas","PA sistólica","mmHg"),cN("temp","Temperatura","°C"),cN("fc","Pulso","bpm"),cN("ph","pH arterial","",{opt:1}),cN("ur","Ureia","mg/dL",{opt:1}),cN("na","Sódio","mEq/L",{opt:1}),cN("gli","Glicose","mg/dL",{opt:1}),cN("ht","Hematócrito","%",{opt:1}),cN("pao","PaO₂","mmHg",{opt:1}),...cList([["Mora em instituição de longa permanência",10],["Neoplasia",30],["Doença hepática",20],["Insuficiência cardíaca",10],["Doença cerebrovascular",10],["Doença renal",10],["Alteração do estado mental",20],["Derrame pleural",10]])],
   run:(v,s)=>{const x=s+v.age-(v.sex==="F"?10:0)+(v.fr>=30?20:0)+(v.pas<90?20:0)+(v.temp<35||v.temp>=40?15:0)+(v.fc>=125?10:0)+(v.ph<7.35?30:0)+(v.ur>=64?20:0)+(v.na<130?20:0)+(v.gli>=250?10:0)+(v.ht<30?10:0)+(v.pao<60?10:0);
     return sc(x,[[70,"Classes I e II: risco baixo, tratar em casa."],[90,"Classe III: observação ou internação curta."],[130,"Classe IV: internar."]],"Classe V: internar e avaliar UTI.")}},
 child_pugh:{f:[cN("bt","Bilirrubina","mg/dL"),cN("alb","Albumina","g/dL"),cN("inr","INR",""),cS("asc","Ascite",[["Ausente",1],["Leve",2],["Moderada ou grave",3]]),cS("enc","Encefalopatia",[["Ausente",1],["Graus 1 e 2",2],["Graus 3 e 4",3]])],
   run:v=>sc((v.bt<2?1:v.bt<=3?2:3)+(v.alb>3.5?1:v.alb>=2.8?2:3)+(v.inr<1.7?1:v.inr<=2.3?2:3)+v.asc+v.enc,[[6,"Classe A."],[9,"Classe B."]],"Classe C.")},
 meld_na:{f:[cN("bt","Bilirrubina","mg/dL"),cN("cr","Creatinina","mg/dL"),cN("inr","INR",""),cN("na","Sódio","mEq/L"),cC("dial","Diálise 2 vezes ou mais na última semana")],
   run:v=>{const c=v.dial?4:Math.min(Math.max(v.cr,1),4),b=Math.max(v.bt,1),i=Math.max(v.inr,1);let m=Math.round((.957*Math.log(c)+.378*Math.log(b)+1.12*Math.log(i)+.643)*10);if(m>11){const na=Math.min(Math.max(v.na,125),137);m=m+1.32*(137-na)-.033*m*(137-na)}m=Math.min(Math.max(Math.round(m),6),40);return sc(m,[[9,"Mortalidade baixa em 3 meses."],[19,"Mortalidade intermediária em 3 meses."],[29,"Mortalidade alta em 3 meses."]],"Mortalidade muito alta em 3 meses.")}},
 fib4:{f:[cAge(),cN("ast","AST (TGO)","U/L"),cN("alt","ALT (TGP)","U/L"),cN("plq","Plaquetas","mil/mm³")],run:v=>{if(!(v.alt>0&&v.plq>0))return null;const x=v.age*v.ast/(v.plq*Math.sqrt(v.alt));return [fmt(x,2),"",x<1.3?"Fibrose avançada pouco provável.":x<=2.67?"Indeterminado: considerar elastografia.":"Fibrose avançada provável."]}},
 homa_ir:{f:[cN("ins","Insulina de jejum","µUI/mL"),cN("gli","Glicose de jejum","mg/dL")],run:v=>{const x=v.ins*v.gli/405;return [fmt(x,2),"",x>2.7?"Sugere resistência à insulina (corte BRAMS 2,7).":"Sem sinal de resistência à insulina."]}},
 estimated_due_date:{f:[cD("dum","Primeiro dia da última menstruação"),cN("ciclo","Duração do ciclo","dias",{pre:{v:"28",src:"Padrão"}})],run:v=>{const d=new Date(v.dum);d.setDate(d.getDate()+280+(v.ciclo-28));return [d.toLocaleDateString("pt-BR"),"","Data provável do parto (regra de Naegele)."]}},
 gestational_age:{f:[cD("dum","Primeiro dia da última menstruação"),cD("hoje","Data de referência",{pre:{v:"2026-10-26",src:"Hoje"}})],run:v=>{const n=Math.round((v.hoje-v.dum)/864e5);if(n<0||n>315)return "Confira as datas.";return [`${Math.floor(n/7)} sem ${n%7} d`,"",n<98?"Primeiro trimestre.":n<196?"Segundo trimestre.":"Terceiro trimestre."]}},
 apgar:{f:[cS("a","Cor",["Azulado ou pálido","Corpo rosado, extremidades azuladas","Todo rosado"]),cS("p","Frequência cardíaca",["Ausente","Abaixo de 100","100 ou mais"]),cS("g","Irritabilidade reflexa",["Sem resposta","Careta","Choro ou espirro"]),cS("t","Tônus muscular",["Flácido","Alguma flexão","Movimento ativo"]),cS("r","Respiração",["Ausente","Lenta ou irregular","Boa, com choro"])],
   run:v=>sc(soma(v,["a","p","g","t","r"]),[[3,"Muito baixo: reanimação."],[6,"Moderadamente baixo."]],"Normal.")},
 pecarn:{intro:"Trauma craniano em criança. Os critérios mudam conforme a idade.",f:[cAge(),cC("g","Glasgow abaixo de 15"),cC("m","Alteração do estado mental"),cC("fr","Fratura palpável no crânio",0,{when:v=>v.age<2}),cC("base","Sinais de fratura de base de crânio",0,{when:v=>v.age>=2}),cC("hem","Hematoma no couro cabeludo (fora da testa)",0,{when:v=>v.age<2}),cC("l5","Perda de consciência de 5 segundos ou mais",0,{when:v=>v.age<2}),cC("lc","Perda de consciência",0,{when:v=>v.age>=2}),cC("vom","Vômitos",0,{when:v=>v.age>=2}),cC("cef","Dor de cabeça forte",0,{when:v=>v.age>=2}),cC("pais","Não age normalmente, segundo os pais",0,{when:v=>v.age<2}),cC("mec","Mecanismo de trauma grave")],
   run:v=>{if(v.age>=18)return "A regra vale para menores de 18 anos.";const b=v.age<2,alto=[v.g,v.m,b?v.fr:v.base].filter(Boolean).length,med=(b?[v.hem,v.l5,v.mec,v.pais]:[v.lc,v.vom,v.mec,v.cef]).filter(Boolean).length;return alto?["Alto","risco","Tomografia recomendada."]:med?["Intermediário","risco","Observar ou fazer tomografia, conforme a evolução."]:["Muito baixo","risco","Tomografia em geral não é necessária."]}},
 maintenance_fluids:{f:[cW()],run:v=>{if(!(v.w>0))return null;const x=v.w<=10?4*v.w:v.w<=20?40+2*(v.w-10):60+(v.w-20);return [fmt(x,0),"mL/h",`${fmt(x*24,0)} mL em 24 h (regra 4-2-1).`]}},
 stop_bang:{f:cList([["Ronca alto",1],["Cansaço ou sonolência durante o dia",1],["Alguém já viu parar de respirar dormindo",1],["Pressão alta",1],["IMC acima de 35",1,{pre:p=>p.w&&p.h&&numBR(p.w.v)/Math.pow(p.h.v/100,2)>35?{v:true,src:"Cadastro"}:null}],["Idade acima de 50 anos",1,{pre:ageGe(51)}],["Pescoço acima de 40 cm",1],["Sexo masculino",1,{pre:p=>p.sex&&p.sex.v==="1"?{v:true,src:"Cadastro"}:null}]]),
   run:(v,s)=>sc(s,[[2,"Risco baixo de apneia do sono."],[4,"Risco intermediário."]],"Risco alto: considerar polissonografia.")},
 morphine_milligram_equivalents:{intro:"Preencha só os opioides em uso: dose de cada tomada e tomadas por dia.",f:[["mo","Morfina",1],["hc","Hidrocodona",1],["ox","Oxicodona",1.5],["hm","Hidromorfona",5],["om","Oximorfona",3],["fe","Fentanil bucal ou sublingual",.13,"mcg"],["me","Metadona",4.7],["co","Codeína",.15],["tr","Tramadol",.2],["ta","Tapentadol",.4]].flatMap(o=>[cN(o[0],o[1],o[3]||"mg",{opt:1,fator:o[2]}),cN(o[0]+"_n",o[1]+": vezes ao dia","",{opt:1})]),
   run:function(v){let x=0;this.f.forEach(f=>{if(f.fator&&v[f.k]>0&&v[f.k+"_n"]>0)x+=v[f.k]*v[f.k+"_n"]*f.fator});return x?[fmt(x,0),"MME/dia",x>=90?"Dose alta: reavaliar e considerar naloxona.":x>=50?"Atenção: risco maior a partir de 50.":"Abaixo de 50."]:"Informe a dose e as vezes ao dia de pelo menos um opioide."}},
 paracetamol_dose:{f:[cS("pop","Paciente",[["Adulto","a"],["Criança","c"]],{pre:p=>p.age?{v:+p.age.v>=12?"0":"1",src:"Cadastro"}:null}),cN("w","Peso","kg",{pre:"w",when:v=>v.pop==="c"})],
   run:v=>{if(v.pop==="a")return ["500 a 1.000","mg por dose","A cada 4 a 6 horas, no máximo 4 g por dia. Reduzir em doença hepática."];if(!(v.w>0))return null;return [`${fmt(Math.min(10*v.w,1000),0)} a ${fmt(Math.min(15*v.w,1000),0)}`,"mg por dose",`A cada 4 a 6 horas, no máximo ${fmt(Math.min(75*v.w,4000),0)} mg por dia.`]}},
 steroid_conversion:(()=>{const L=[["Hidrocortisona",20],["Cortisona",25],["Prednisona",5],["Prednisolona",5],["Metilprednisolona",4],["Triancinolona",4],["Dexametasona",.75],["Betametasona",.6]];return {f:[cS("de","Corticoide atual",L),cN("x","Dose atual","mg"),cS("para","Converter para",L)],run:function(v){const r=v.x*v.para/v.de,n=L.find(l=>l[1]===v.para);return [fmt(r,2),"mg",`Dose anti-inflamatória equivalente.`]}}})(),
 adjusted_body_weight:{f:[cSex(),cH(),cW()],run:v=>{const i=ibw(v);return i<=0?null:[fmt(i+.4*(v.w-i),1),"kg",`Peso ideal ${fmt(i,1)} kg.`]}},
 ideal_body_weight:{f:[cSex(),cH()],run:v=>{const i=ibw(v);return v.h<152?"A fórmula de Devine vale a partir de 152 cm.":[fmt(i,1),"kg","Fórmula de Devine."]}},
 map:{f:[cN("pas","PA sistólica","mmHg"),cN("pad","PA diastólica","mmHg")],run:v=>{const x=(v.pas+2*v.pad)/3;return [fmt(x,0),"mmHg",x<65?"Baixa: atenção à perfusão.":x>105?"Elevada.":"Adequada."]}},
 concentration_convert:{f:[cN("x","Valor",""),cS("dir","Conversão",[["mg/L para mmol/L","m"],["mmol/L para mg/L","g"]]),cN("pm","Peso molecular","g/mol")],run:v=>{if(!(v.pm>0))return null;const r=v.dir==="m"?v.x/v.pm:v.x*v.pm;return [r.toLocaleString("pt-BR",{maximumFractionDigits:4}),v.dir==="m"?"mmol/L":"mg/L","Conversão pelo peso molecular."]}},
 height_convert:conv([["cm",1],["m",100],["pol",2.54],["pés",30.48]]),
 mass_convert:conv([["kg",1e9],["g",1e6],["mg",1e3],["µg",1]],6),
 meq_convert:{f:[cN("x","Valor",""),cN("val","Valência",""),cS("dir","Conversão",[["mmol para mEq","e"],["mEq para mmol","m"]])],run:v=>{if(!(v.val>0))return null;const r=v.dir==="e"?v.x*v.val:v.x/v.val;return [r.toLocaleString("pt-BR",{maximumFractionDigits:4}),v.dir==="e"?"mEq":"mmol",`Valência ${v.val}.`]}},
 mole_convert:conv([["mol",1e6],["mmol",1e3],["µmol",1]],6),
 pressure_convert:conv([["mmHg",1],["kPa",7.50062],["atm",760]]),
 temperature_convert:{f:[cN("x","Valor",""),cS("de","De",[["°C","C"],["°F","F"],["K","K"]]),cS("para","Para",[["°C","C"],["°F","F"],["K","K"]])],run:v=>{const c=v.de==="C"?v.x:v.de==="F"?(v.x-32)*5/9:v.x-273.15,r=v.para==="C"?c:v.para==="F"?c*9/5+32:c+273.15,U=k=>k==="K"?"K":"°"+k;return [fmt(r,1),U(v.para),`${String(v.x).replace(".",",")} ${U(v.de)} = ${fmt(r,1)} ${U(v.para)}`]}},
 volume_convert:conv([["L",1e6],["dL",1e5],["mL",1e3],["µL",1]],6),
 weight_convert:conv([["kg",1],["g",.001],["lb",.453592],["stone",6.35029]]),
 business_math:{f:[cS("op","Operação",[["Soma","s"],["Média","m"],["Percentual do 1º sobre o 2º","p"]]),{k:"nums",l:"Valores, separados por ponto e vírgula",t:"x"}],run:v=>{const a=v.nums.split(";").map(x=>parseFloat(x.trim().replace(",","."))).filter(x=>!isNaN(x));if(!a.length||(v.op==="p"&&(a.length<2||!a[1])))return "Informe os valores separados por ponto e vírgula.";const s=a.reduce((x,y)=>x+y,0),r=v.op==="s"?s:v.op==="m"?s/a.length:a[0]/a[1]*100;return [r.toLocaleString("pt-BR",{maximumFractionDigits:2}),v.op==="p"?"%":"",`${a.length} valores.`]}},
 bmi:{f:[cW(),cH()],run:v=>{if(!(v.w>0&&v.h>0))return null;const x=v.w/Math.pow(v.h/100,2);return [fmt(x,1),"kg/m²",x<18.5?"Abaixo do peso":x<25?"Peso adequado":x<30?"Sobrepeso":"Obesidade"]},txt:(v,r)=>`IMC: ${r[0]} kg/m² (peso ${fmt(v.w,1)} kg, altura ${v.h} cm)`},
 bsa:{f:[cW(),cH()],run:v=>{if(!(v.w>0&&v.h>0))return null;return [fmt(Math.sqrt(v.h*v.w/3600),2),"m²","Fórmula de Mosteller."]},txt:(v,r)=>`Superfície corporal (Mosteller): ${r[0]} m²`}
};

/* escalas que acompanham o caso do atendimento */
const CALC_CASO={
 derm:{
  scorad:{n:"SCORAD",f:[cN("a","Extensão das lesões","% do corpo"),...["Eritema","Edema ou pápulas","Exsudação ou crostas","Escoriação","Liquenificação","Ressecamento"].map((l,i)=>cS("i"+i,l,["0 · ausente","1 · leve","2 · moderado","3 · intenso"])),cN("p","Prurido","0 a 10"),cN("s","Perda de sono","0 a 10")],
    run:v=>{if(v.a>100||v.p>10||v.s>10)return "Extensão vai até 100; prurido e sono, até 10.";const x=v.a/5+3.5*soma(v,[0,1,2,3,4,5].map(i=>"i"+i))+v.p+v.s;return [fmt(x,1),"pontos",x<25?"Dermatite leve.":x<=50?"Dermatite moderada.":"Dermatite grave."]}},
  pasi:{n:"PASI",intro:"Por região: intensidade de 0 a 4 e área de 0 (nenhuma) a 6 (90 a 100%). Região sem lesão pode ficar em 0.",f:[["h","Cabeça",.1],["u","Braços",.2],["t","Tronco",.3],["l","Pernas",.4]].flatMap(r=>[["e","eritema",4],["i","infiltração",4],["d","descamação",4],["a","área",6]].map(c=>cS(r[0]+c[0],`${r[1]}: ${c[1]}`,Array.from({length:c[2]+1},(_,i)=>String(i)),{peso:r[2]}))),
    run:v=>{const x=[["h",.1],["u",.2],["t",.3],["l",.4]].reduce((a,r)=>a+r[1]*(v[r[0]+"e"]+v[r[0]+"i"]+v[r[0]+"d"])*v[r[0]+"a"],0);return [fmt(x,1),"pontos",x<10?"Psoríase leve.":"Psoríase moderada a grave."]}}},
 rcu:{
  tw:{n:"Truelove e Witts",f:[cN("ev","Evacuações por dia","",{pre:{v:"6",src:"Dito em 00:08"}}),cN("temp","Temperatura","°C",{pre:{v:"36,5",src:"Dito em 00:42"}}),cN("fc","Frequência cardíaca","bpm",{pre:{v:"92",src:"Dito em 00:42"}}),cN("hb","Hemoglobina","g/dL",{pre:{v:"10,9",src:"Lab 12/10"}}),cN("vhs","VHS","mm/h",{opt:1}),cC("sg","Sangue nas fezes",0,{pre:{v:true,src:"Dito em 00:08"}})],
    run:v=>{const sis=v.fc>90||v.temp>37.8||v.hb<10.5||v.vhs>30;return v.ev>=6&&v.sg&&sis?["Grave","","6 ou mais evacuações com sangue e sinal sistêmico."]:v.ev<4&&!sis?["Leve","","Menos de 4 evacuações, sem sinal sistêmico."]:["Moderada","","Entre os critérios de leve e de grave."]},txt:(v,r)=>`Truelove e Witts: colite ${r[0].toLowerCase()} · ${r[2]}`},
  mayo:{n:"Escore de Mayo (parcial)",f:[cS("f","Frequência evacuatória",["0 · normal","1 · 1 a 2 a mais que o normal","2 · 3 a 4 a mais","3 · 5 ou mais a mais"]),cS("s","Sangramento retal",["0 · sem sangue","1 · raias em menos da metade","2 · sangue evidente na maioria","3 · só sangue"]),cS("g","Avaliação global do médico",["0 · normal","1 · doença leve","2 · moderada","3 · grave"])],
    run:v=>sc(soma(v,["f","s","g"]),[[1,"Remissão."],[4,"Atividade leve."],[7,"Atividade moderada."]],"Atividade grave.")}}};

const calcMiss=(f,v)=>!f.opt&&f.t!=="c"&&(f.t==="n"?isNaN(v[f.k]):f.t==="s"?v[f.k]===undefined:!v[f.k]);
const calcVis=(d,v)=>d.f.filter(f=>!f.when||f.when(v));

/* Calcula sem tela. entrada = {chave: valor}. Número: número ou texto "1,2". Escolha única: índice da opção (0,1,2…). Marcação: true/false. Data: "AAAA-MM-DD". */
function lyaCalcular(id, entrada){
  const d = CALC_F[id] || Object.values(CALC_CASO).map(g=>g[id]).find(Boolean);
  if(!d) return {erro:"calculadora desconhecida"};
  const v={};
  d.f.forEach(f=>{const r=entrada[f.k]!==undefined?entrada[f.k]:(f.t==="c"?false:"");
    v[f.k]=f.t==="n"?(r===""?NaN:numBR(r)):f.t==="s"?(r===""?undefined:f.o[+r][1]):f.t==="d"?(r?new Date(r+"T00:00:00"):null):f.t==="x"?String(r):!!r});
  const vis=calcVis(d,v), faltam=vis.filter(f=>calcMiss(f,v)).map(f=>f.l);
  if(faltam.length) return {faltam};
  const r=d.run.call(d, v, vis.reduce((a,f)=>a+(f.t==="c"&&v[f.k]?f.p:0),0));
  if(typeof r==="string") return {mensagem:r};
  if(!r||/NaN|Infinity|∞|Invalid/.test(r[0])) return {mensagem:"Confira os valores informados."};
  return {valor:r[0], unidade:r[1], leitura:r[2]};
}
if(typeof module!=="undefined") module.exports={CALC_META, CALC_F, CALC_CASO, lyaCalcular};
