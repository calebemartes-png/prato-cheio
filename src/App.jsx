import { useState } from "react";

const C = {
  green: "#1B7A4B", greenLight: "#E8F5EE", greenMid: "#2E9E62",
  orange: "#F47C2B", orangeLight: "#FEF0E5", cream: "#FAF6EF",
  text: "#1C1C1E", textMuted: "#6B6B70", white: "#FFFFFF",
  border: "#E2DDD6", error: "#D93025",
};

const REC = {
  cafe: [
    { nome: "Pão com ovo mexido", det: "Rápido e proteico", custo: 1, tags: ["semlactose","diabetico"], ing: { padaria: ["pão francês"], outros: ["ovos"] } },
    { nome: "Tapioca com queijo", det: "Sem glúten, saciante", custo: 1, tags: ["semgluten","vegetariano"], ing: { mercearia: ["goma de tapioca"], laticinios: ["queijo muçarela"] } },
    { nome: "Cuscuz com ovo", det: "Nordestino e barato", custo: 1, tags: ["semgluten","semlactose","vegetariano","diabetico"], ing: { mercearia: ["flocão de milho"], outros: ["ovos"] } },
    { nome: "Vitamina de banana com aveia", det: "Energia pra manhã", custo: 1, tags: ["vegetariano"], ing: { hortifruti: ["banana"], laticinios: ["leite"], mercearia: ["aveia"] } },
    { nome: "Pão integral com requeijão", det: "Leve e prático", custo: 1, tags: ["vegetariano"], ing: { padaria: ["pão integral"], laticinios: ["requeijão"] } },
    { nome: "Mingau de aveia", det: "Quentinho e saudável", custo: 1, tags: ["vegetariano"], ing: { mercearia: ["aveia"], laticinios: ["leite"] } },
    { nome: "Ovos mexidos com tomate", det: "Low carb", custo: 1, tags: ["semgluten","semlactose","vegetariano","diabetico"], ing: { outros: ["ovos"], hortifruti: ["tomate"] } },
    { nome: "Panqueca de banana", det: "Sem farinha, 2 ingredientes", custo: 1, tags: ["semgluten","vegetariano"], ing: { hortifruti: ["banana"], outros: ["ovos"] } },
    { nome: "Iogurte com granola e fruta", det: "Fresco e nutritivo", custo: 2, tags: ["vegetariano"], ing: { laticinios: ["iogurte natural"], mercearia: ["granola"], hortifruti: ["maçã"] } },
    { nome: "Crepioca", det: "Tapioca + ovo, proteica", custo: 1, tags: ["semgluten","vegetariano","diabetico"], ing: { mercearia: ["goma de tapioca"], outros: ["ovos"] } },
    { nome: "Tapioca com banana e canela", det: "Vegana e sem glúten", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano"], ing: { mercearia: ["goma de tapioca","canela"], hortifruti: ["banana"] } },
    { nome: "Pão com pasta de amendoim e banana", det: "Vegano e energético", custo: 1, tags: ["semlactose","vegano","vegetariano"], ing: { padaria: ["pão francês"], mercearia: ["pasta de amendoim"], hortifruti: ["banana"] } },
    { nome: "Mingau de aveia com água e frutas", det: "Vegano e quentinho", custo: 1, tags: ["semlactose","vegano","vegetariano"], ing: { mercearia: ["aveia"], hortifruti: ["banana","maçã"] } },
    { nome: "Vitamina de banana com aveia e água", det: "Vegana, sem leite", custo: 1, tags: ["semlactose","vegano","vegetariano"], ing: { hortifruti: ["banana"], mercearia: ["aveia"] } },
  ],
  lanche: [
    { nome: "Banana com canela", det: "Doce natural", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { hortifruti: ["banana"], mercearia: ["canela"] } },
    { nome: "Mix de castanhas", det: "Gorduras boas", custo: 2, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { mercearia: ["castanhas"] } },
    { nome: "Iogurte natural", det: "Probiótico", custo: 1, tags: ["semgluten","vegetariano"], ing: { laticinios: ["iogurte natural"] } },
    { nome: "Maçã", det: "Prática pra levar", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { hortifruti: ["maçã"] } },
    { nome: "Pipoca caseira", det: "Barata e crocante", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano"], ing: { mercearia: ["milho de pipoca"] } },
    { nome: "Sanduíche natural", det: "Frango desfiado", custo: 2, tags: [], ing: { padaria: ["pão de forma"], carnes: ["peito de frango"], hortifruti: ["cenoura"] } },
    { nome: "Cenoura com homus", det: "Crocante e saudável", custo: 2, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { hortifruti: ["cenoura"], mercearia: ["grão-de-bico"] } },
    { nome: "Ovo cozido", det: "Proteína barata", custo: 1, tags: ["semgluten","semlactose","vegetariano","diabetico"], ing: { outros: ["ovos"] } },
    { nome: "Torrada com pasta de amendoim", det: "Energia rápida", custo: 1, tags: ["vegetariano","vegano"], ing: { padaria: ["pão de forma"], mercearia: ["pasta de amendoim"] } },
    { nome: "Salada de frutas", det: "Refrescante", custo: 2, tags: ["semgluten","semlactose","vegano","vegetariano"], ing: { hortifruti: ["banana","maçã","laranja"] } },
  ],
  almoco: [
    { nome: "Arroz, feijão, frango grelhado e salada", det: "Clássico completo", custo: 1, tags: ["semgluten","semlactose","diabetico"], ing: { mercearia: ["arroz","feijão"], carnes: ["peito de frango"], hortifruti: ["alface","tomate"] } },
    { nome: "Arroz, feijão, ovo frito e couve", det: "Vegetariano econômico", custo: 1, tags: ["semgluten","semlactose","vegetariano","diabetico"], ing: { mercearia: ["arroz","feijão"], outros: ["ovos"], hortifruti: ["couve"] } },
    { nome: "Macarrão com molho de carne moída", det: "Família toda gosta", custo: 2, tags: [], ing: { mercearia: ["macarrão","molho de tomate"], carnes: ["carne moída"] } },
    { nome: "Frango ensopado com batata e arroz", det: "Rende bastante", custo: 2, tags: ["semgluten","semlactose","diabetico"], ing: { carnes: ["coxa de frango"], hortifruti: ["batata"], mercearia: ["arroz"] } },
    { nome: "Feijoada light com arroz", det: "Sabor de domingo", custo: 2, tags: ["semgluten","semlactose"], ing: { mercearia: ["feijão preto","arroz"], carnes: ["linguiça"] } },
    { nome: "Omelete recheado com salada", det: "Rápido e leve", custo: 1, tags: ["semgluten","vegetariano","diabetico"], ing: { outros: ["ovos"], hortifruti: ["tomate","cebola"], laticinios: ["queijo"] } },
    { nome: "Arroz, lentilha e legumes refogados", det: "Vegano completo", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { mercearia: ["arroz","lentilha"], hortifruti: ["abobrinha","cenoura"] } },
    { nome: "Arroz, feijão e legumes refogados", det: "Vegano e econômico", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { mercearia: ["arroz","feijão"], hortifruti: ["abobrinha","cenoura","couve"] } },
    { nome: "Estrogonofe de grão-de-bico", det: "Vegano e cremoso", custo: 2, tags: ["semgluten","semlactose","vegano","vegetariano"], ing: { mercearia: ["grão-de-bico","arroz","molho de tomate"], hortifruti: ["champignon"] } },
    { nome: "Macarrão ao alho e óleo com brócolis", det: "Vegano e rápido", custo: 1, tags: ["semlactose","vegano","vegetariano"], ing: { mercearia: ["macarrão"], hortifruti: ["brócolis","alho"] } },
    { nome: "Strogonoff de frango com arroz", det: "Cremoso e gostoso", custo: 2, tags: ["semgluten"], ing: { carnes: ["peito de frango"], laticinios: ["creme de leite"], mercearia: ["arroz","molho de tomate"] } },
    { nome: "Peixe assado com purê e legumes", det: "Leve e nutritivo", custo: 3, tags: ["semgluten","semlactose","diabetico"], ing: { carnes: ["filé de tilápia"], hortifruti: ["batata","brócolis"] } },
    { nome: "Bife acebolado, arroz e feijão", det: "Almoço reforçado", custo: 2, tags: ["semgluten","semlactose","diabetico"], ing: { carnes: ["bife"], hortifruti: ["cebola"], mercearia: ["arroz","feijão"] } },
    { nome: "Escondidinho de frango", det: "Conforto em forma de prato", custo: 2, tags: ["semgluten"], ing: { carnes: ["peito de frango"], hortifruti: ["mandioca"], laticinios: ["queijo"] } },
    { nome: "Arroz de forno com legumes", det: "Aproveita sobras", custo: 1, tags: ["semgluten","vegetariano"], ing: { mercearia: ["arroz"], hortifruti: ["cenoura","ervilha"], laticinios: ["queijo"] } },
  ],
  jantar: [
    { nome: "Sopa de legumes com frango", det: "Quentinha e leve", custo: 1, tags: ["semgluten","semlactose","diabetico"], ing: { carnes: ["peito de frango"], hortifruti: ["batata","cenoura","chuchu"] } },
    { nome: "Omelete com salada verde", det: "Rápido e leve", custo: 1, tags: ["semgluten","vegetariano","diabetico"], ing: { outros: ["ovos"], hortifruti: ["alface","tomate"] } },
    { nome: "Sopa de feijão", det: "Reaproveita o feijão do almoço", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano"], ing: { mercearia: ["feijão"], hortifruti: ["mandioquinha"] } },
    { nome: "Tapioca recheada com frango", det: "Sem glúten, saciante", custo: 1, tags: ["semgluten","semlactose"], ing: { mercearia: ["goma de tapioca"], carnes: ["peito de frango"] } },
    { nome: "Wrap de frango com salada", det: "Prático", custo: 2, tags: [], ing: { padaria: ["tortilha"], carnes: ["peito de frango"], hortifruti: ["alface","tomate"] } },
    { nome: "Caldo verde", det: "Aconchegante", custo: 1, tags: ["semgluten","semlactose"], ing: { hortifruti: ["batata","couve"], carnes: ["linguiça"] } },
    { nome: "Panqueca de carne", det: "Rende bem", custo: 2, tags: [], ing: { mercearia: ["farinha de trigo","molho de tomate"], carnes: ["carne moída"], laticinios: ["leite"], outros: ["ovos"] } },
    { nome: "Salada com ovo e grão-de-bico", det: "Leve e nutritiva", custo: 1, tags: ["semgluten","semlactose","vegetariano","diabetico"], ing: { hortifruti: ["alface","tomate","pepino"], outros: ["ovos"], mercearia: ["grão-de-bico"] } },
    { nome: "Creme de abóbora", det: "Cremoso sem leite", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { hortifruti: ["abóbora","cebola"] } },
    { nome: "Sopa de legumes com grão-de-bico", det: "Vegana e nutritiva", custo: 1, tags: ["semgluten","semlactose","vegano","vegetariano","diabetico"], ing: { hortifruti: ["batata","cenoura","chuchu"], mercearia: ["grão-de-bico"] } },
    { nome: "Wrap vegano de legumes", det: "Prático e sem origem animal", custo: 1, tags: ["semlactose","vegano","vegetariano"], ing: { padaria: ["tortilha"], hortifruti: ["alface","tomate","cenoura"], mercearia: ["grão-de-bico"] } },
    { nome: "Sanduíche quente com salada", det: "Fácil pra noite", custo: 1, tags: ["vegetariano"], ing: { padaria: ["pão"], laticinios: ["queijo"], hortifruti: ["tomate"] } },
  ],
};

const OBJETIVOS = [
  { id: "economizar", label: "💰 Economizar" },
  { id: "saudavel",   label: "🥗 Comer saudável" },
  { id: "emagrecer",  label: "⚖️ Emagrecer" },
  { id: "marmitas",   label: "📦 Marmitas" },
  { id: "familia",    label: "👨‍👩‍👧 Família" },
];

const RESTRICOES = [
  { id: "vegetariano", label: "Vegetariano" },
  { id: "vegano", label: "Vegano" },
  { id: "semgluten", label: "Sem glúten" },
  { id: "semlactose", label: "Sem lactose" },
  { id: "diabetico", label: "Diabético" },
];

const MEAL_LABELS = {
  cafe:   { icon: "☕", nome: "Café da manhã" },
  lanche: { icon: "🍎", nome: "Lanche" },
  almoco: { icon: "🍽️", nome: "Almoço" },
  jantar: { icon: "🌙", nome: "Jantar" },
};

const SHOP_CATS = [
  { key: "hortifruti", label: "🥬 Hortifrúti" },
  { key: "carnes",     label: "🥩 Carnes" },
  { key: "laticinios", label: "🧀 Laticínios" },
  { key: "padaria",    label: "🍞 Padaria" },
  { key: "mercearia",  label: "🛒 Mercearia" },
  { key: "outros",     label: "📦 Outros" },
];

const DIAS = ["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];

const DICAS = [
  "Faça a feira com lista pronta — você evita comprar por impulso.",
  "Compre frutas e verduras da estação: são mais baratas e saborosas.",
  "Cozinhe arroz e feijão em maior quantidade e congele em porções.",
  "Reaproveite sobras do almoço como base do jantar do dia seguinte.",
  "Prefira cortes de carne mais econômicos e use temperos para realçar o sabor.",
  "Compre ovos: são a proteína mais barata e versátil que existe.",
  "Guarde legumes higienizados e picados — facilita cozinhar no dia a dia.",
  "Evite produtos prontos: o caseiro rende mais e custa menos.",
  "Use o congelador como aliado: congele porções para semanas corridas.",
  "Compare preço por quilo, não por embalagem — nem sempre o maior compensa.",
];

function filtrarReceitas(lista, restricoes, objetivo) {
  // Filtra respeitando TODAS as restrições. Isso é inviolável.
  let filtradas = lista.filter(r => restricoes.every(rest => r.tags.includes(rest)));
  if (objetivo === "economizar" || objetivo === "emagrecer") filtradas = [...filtradas].sort((a, b) => a.custo - b.custo);
  // IMPORTANTE: se não houver receita compatível, NÃO devolvemos a lista inteira
  // (isso quebraria a restrição, ex: sugerir ovo para vegano). Retornamos o que houver.
  return filtradas;
}

function pick(arr, usados) {
  if (!arr || arr.length === 0) return null; // sem receita compatível
  const livres = arr.filter(r => !usados.has(r.nome));
  const pool = livres.length ? livres : arr;
  const escolhido = pool[Math.floor(Math.random() * pool.length)];
  usados.add(escolhido.nome);
  return escolhido;
}

function gerarCardapio(form) {
  const usados = { cafe: new Set(), lanche: new Set(), almoco: new Set(), jantar: new Set() };
  const dias = DIAS.map(dia => {
    const d = { dia };
    for (const meal of ["cafe","lanche","almoco","jantar"]) {
      const opcoes = filtrarReceitas(REC[meal], form.restricoes, form.objetivo);
      const r = pick(opcoes, usados[meal]);
      d[meal] = r
        ? { nome: r.nome, detalhe: r.det, ing: r.ing }
        : { nome: "Sem opção para esta combinação", detalhe: "Tente remover uma restrição", ing: {} };
    }
    return d;
  });
  const lista = { hortifruti: new Set(), carnes: new Set(), laticinios: new Set(), padaria: new Set(), mercearia: new Set(), outros: new Set() };
  dias.forEach(d => ["cafe","lanche","almoco","jantar"].forEach(meal => { const ing = d[meal].ing || {}; Object.keys(ing).forEach(cat => ing[cat].forEach(item => lista[cat]?.add(item))); }));
  const listaDeCompras = {};
  Object.keys(lista).forEach(k => { listaDeCompras[k] = [...lista[k]]; });
  const orc = parseInt(form.orcamento) || 800;
  const economia = Math.round(orc * 0.18);
  const dicas = [...DICAS].sort(() => Math.random() - 0.5).slice(0, 5);
  const obj = OBJETIVOS.find(o => o.id === form.objetivo)?.label || "";
  return {
    resumo: `Cardápio de 7 dias para ${form.pessoas} ${form.pessoas==="1"?"pessoa":"pessoas"}, focado em ${obj.replace(/^[^ ]+ /,"").toLowerCase()}`,
    economiaEstimada: `até R$${economia} por mês`,
    dias, listaDeCompras, dicas,
  };
}

function trocarRefeicao(form, meal, nomeAtual) {
  const opcoes = filtrarReceitas(REC[meal], form.restricoes, form.objetivo).filter(r => r.nome !== nomeAtual);
  const pool = opcoes.length ? opcoes : REC[meal];
  const r = pool[Math.floor(Math.random() * pool.length)];
  return { nome: r.nome, detalhe: r.det, ing: r.ing };
}

const gs = {
  app: { fontFamily: "'Inter',system-ui,sans-serif", background: C.cream, minHeight: "100vh", color: C.text },
  header: { background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 6px rgba(0,0,0,0.07)" },
  logo: { display: "flex", alignItems: "center", gap: 10 },
  logoBox: { width: 34, height: 34, borderRadius: 9, background: `linear-gradient(135deg,${C.green},${C.greenMid})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
  logoText: { fontWeight: 800, fontSize: 19, color: C.green, letterSpacing: "-0.4px" },
  badge: { background: C.orangeLight, color: C.orange, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, letterSpacing: "0.5px", textTransform: "uppercase" },
  hero: { background: `linear-gradient(150deg,${C.green} 0%,#0D5C38 100%)`, color: C.white, padding: "48px 20px 56px", textAlign: "center" },
  heroEyebrow: { display: "inline-block", background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 20, marginBottom: 18, letterSpacing: "1px", textTransform: "uppercase" },
  heroTitle: { fontSize: "clamp(24px,5vw,42px)", fontWeight: 800, lineHeight: 1.15, marginBottom: 14, letterSpacing: "-0.8px" },
  heroSub: { fontSize: 16, opacity: 0.85, maxWidth: 440, margin: "0 auto", lineHeight: 1.65 },
  card: { background: C.white, borderRadius: 18, boxShadow: "0 4px 28px rgba(0,0,0,0.10)", padding: "28px 24px", maxWidth: 680, margin: "-28px auto 40px", position: "relative", zIndex: 10 },
  cardTitle: { fontSize: 17, fontWeight: 700, marginBottom: 4 },
  cardSub: { fontSize: 13, color: C.textMuted, marginBottom: 24 },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, marginBottom: 14 },
  field: { display: "flex", flexDirection: "column", gap: 5 },
  label: { fontSize: 12, fontWeight: 600, color: C.text },
  input: { padding: "9px 13px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 14, color: C.text, background: C.cream, outline: "none", width: "100%" },
  select: { padding: "9px 13px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: 14, color: C.text, background: C.cream, outline: "none", width: "100%", cursor: "pointer" },
  chipRow: { display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 },
  chip: (a) => ({ padding: "6px 13px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer", userSelect: "none", border: `1.5px solid ${a ? C.green : C.border}`, background: a ? C.greenLight : C.white, color: a ? C.green : C.textMuted }),
  btnPrimary: { padding: "13px 24px", borderRadius: 11, fontSize: 15, fontWeight: 700, cursor: "pointer", border: "none", width: "100%", background: `linear-gradient(135deg,${C.green},${C.greenMid})`, color: C.white, boxShadow: `0 4px 14px rgba(27,122,75,0.28)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
  btnSm: (color) => ({ padding: "7px 14px", borderRadius: 9, fontSize: 12, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${color}`, background: "transparent", color }),
  summaryBar: { background: C.greenLight, border: `1px solid ${C.green}`, borderRadius: 10, padding: "10px 16px", fontSize: 13, color: C.green, fontWeight: 600, marginBottom: 18 },
  tabRow: { display: "flex", gap: 8, marginBottom: 18, overflowX: "auto" },
  tab: (a) => ({ padding: "7px 16px", borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", border: "none", background: a ? C.green : C.white, color: a ? C.white : C.textMuted, boxShadow: a ? "none" : `inset 0 0 0 1.5px ${C.border}` }),
  dayCard: { background: C.white, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 14, overflow: "hidden" },
  dayHeader: { background: `linear-gradient(90deg,${C.green},${C.greenMid})`, color: C.white, padding: "10px 18px", fontWeight: 700, fontSize: 14 },
  mealsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))" },
  mealCell: { padding: "13px 16px", borderRight: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` },
  mealLabel: { fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: C.orange, marginBottom: 5 },
  mealName: { fontSize: 13, fontWeight: 600, lineHeight: 1.4, marginBottom: 3 },
  mealDetail: { fontSize: 11, color: C.textMuted, lineHeight: 1.5 },
  shopCard: { background: C.white, borderRadius: 14, padding: "22px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" },
  shopCatLabel: { fontSize: 12, fontWeight: 700, color: C.green, textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 8, paddingBottom: 5, borderBottom: `2px solid ${C.greenLight}` },
  shopItem: { display: "flex", alignItems: "center", gap: 8, padding: "4px 0", fontSize: 13 },
  dot: { width: 6, height: 6, borderRadius: "50%", background: C.green, flexShrink: 0 },
  tipsCard: { background: `linear-gradient(135deg,${C.greenLight},${C.orangeLight})`, borderRadius: 14, padding: "20px 22px", border: `1px solid ${C.border}` },
  tipItem: { fontSize: 13, padding: "4px 0", display: "flex", gap: 8, lineHeight: 1.6 },
};

export default function PratoCheio() {
  // ⬇️ TROQUE AQUI a senha que você vai entregar ao cliente após a compra na Hotmart.
  const SENHA_ACESSO = "PC-cozinha-7392";

  const [liberado, setLiberado] = useState(false);
  const [senhaDigitada, setSenhaDigitada] = useState("");
  const [senhaErro, setSenhaErro] = useState(false);

  const [tela, setTela] = useState("form");
  const [form, setForm] = useState({ pessoas: "4", orcamento: "800", objetivo: "economizar", restricoes: [], tempo: "30", regiao: "" });
  const [cardapio, setCardapio] = useState(null);
  const [aba, setAba] = useState("cardapio");

  const tentarEntrar = () => {
    if (senhaDigitada.trim().toLowerCase() === SENHA_ACESSO.toLowerCase()) {
      setLiberado(true); setSenhaErro(false);
    } else {
      setSenhaErro(true);
    }
  };

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleR = (id) => setForm(f => ({ ...f, restricoes: f.restricoes.includes(id) ? f.restricoes.filter(r => r !== id) : [...f.restricoes, id] }));

  const gerar = () => { setCardapio(gerarCardapio(form)); setAba("cardapio"); setTela("result"); };
  const trocar = (di, meal) => {
    setCardapio(prev => {
      const n = JSON.parse(JSON.stringify(prev));
      n.dias[di][meal] = trocarRefeicao(form, meal, n.dias[di][meal].nome);
      const lista = { hortifruti: new Set(), carnes: new Set(), laticinios: new Set(), padaria: new Set(), mercearia: new Set(), outros: new Set() };
      n.dias.forEach(d => ["cafe","lanche","almoco","jantar"].forEach(m => { const ing = d[m].ing || {}; Object.keys(ing).forEach(cat => ing[cat].forEach(it => lista[cat]?.add(it))); }));
      Object.keys(lista).forEach(k => { n.listaDeCompras[k] = [...lista[k]]; });
      return n;
    });
  };

  if (!liberado) return (
    <div style={gs.app}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}button:hover{opacity:.85}`}</style>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20px", background: `linear-gradient(150deg,${C.green} 0%,#0D5C38 100%)` }}>
        <div style={{ background: C.white, borderRadius: 20, padding: "36px 28px", maxWidth: 380, width: "100%", textAlign: "center", boxShadow: "0 8px 40px rgba(0,0,0,0.2)" }}>
          <div style={{ ...gs.logoBox, width: 56, height: 56, margin: "0 auto 16px", fontSize: 28, borderRadius: 14 }}>🥗</div>
          <div style={{ fontWeight: 800, fontSize: 24, color: C.green, marginBottom: 6 }}>Prato Cheio</div>
          <div style={{ fontSize: 14, color: C.textMuted, marginBottom: 24, lineHeight: 1.5 }}>
            Digite a senha de acesso que você recebeu após a compra.
          </div>
          <input
            style={{ ...gs.input, textAlign: "center", fontSize: 16, marginBottom: 12 }}
            type="password"
            value={senhaDigitada}
            onChange={e => { setSenhaDigitada(e.target.value); setSenhaErro(false); }}
            onKeyDown={e => e.key === "Enter" && tentarEntrar()}
            placeholder="Sua senha de acesso"
            autoFocus
          />
          {senhaErro && <div style={{ color: C.error, fontSize: 13, marginBottom: 12 }}>Senha incorreta. Verifique o e-mail da sua compra.</div>}
          <button style={gs.btnPrimary} onClick={tentarEntrar}>🔓 Acessar o app</button>
          <div style={{ fontSize: 12, color: C.textMuted, marginTop: 18 }}>
            Ainda não tem acesso? <span style={{ color: C.green, fontWeight: 700 }}>Adquira o Prato Cheio</span>
          </div>
        </div>
      </div>
    </div>
  );

  if (tela === "form") return (
    <div style={gs.app}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}button:hover{opacity:.85}`}</style>
      <header style={gs.header}><div style={gs.logo}><div style={gs.logoBox}>🥗</div><span style={gs.logoText}>Prato Cheio</span></div><span style={gs.badge}>Grátis</span></header>
      <div style={gs.hero}>
        <span style={gs.heroEyebrow}>Planejamento alimentar inteligente</span>
        <h1 style={gs.heroTitle}>Seu cardápio do mês,<br/>personalizado em 2 minutos</h1>
        <p style={gs.heroSub}>Informa o orçamento e o app monta tudo: cardápio, lista de compras e dicas de economia.</p>
      </div>
      <div style={gs.card}>
        <div style={gs.cardTitle}>Monte seu planejamento</div>
        <div style={gs.cardSub}>Preencha os dados abaixo — leva menos de 1 minuto.</div>
        <div style={gs.grid2}>
          <div style={gs.field}><label style={gs.label}>👥 Pessoas na casa</label>
            <select style={gs.select} value={form.pessoas} onChange={e=>setF("pessoas",e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n} {n===1?"pessoa":"pessoas"}</option>)}</select></div>
          <div style={gs.field}><label style={gs.label}>💵 Orçamento mensal (R$)</label>
            <input style={gs.input} type="number" value={form.orcamento} onChange={e=>setF("orcamento",e.target.value)} placeholder="Ex: 800"/></div>
          <div style={gs.field}><label style={gs.label}>⏱️ Tempo por refeição</label>
            <select style={gs.select} value={form.tempo} onChange={e=>setF("tempo",e.target.value)}><option value="15">Até 15 min</option><option value="30">Até 30 min</option><option value="45">Até 45 min</option><option value="60">Até 1 hora</option></select></div>
          <div style={gs.field}><label style={gs.label}>📍 Cidade / região (opcional)</label>
            <input style={gs.input} value={form.regiao} onChange={e=>setF("regiao",e.target.value)} placeholder="Ex: São Paulo…"/></div>
        </div>
        <label style={{...gs.label,display:"block",marginBottom:8}}>🎯 Meu objetivo</label>
        <div style={gs.chipRow}>{OBJETIVOS.map(o=><span key={o.id} style={gs.chip(form.objetivo===o.id)} onClick={()=>setF("objetivo",o.id)}>{o.label}</span>)}</div>
        <label style={{...gs.label,display:"block",marginBottom:8}}>🚫 Restrições alimentares</label>
        <div style={{...gs.chipRow,marginBottom:22}}>{RESTRICOES.map(r=><span key={r.id} style={gs.chip(form.restricoes.includes(r.id))} onClick={()=>toggleR(r.id)}>{r.label}</span>)}</div>
        <button style={gs.btnPrimary} onClick={gerar}>🍽️ Gerar meu cardápio personalizado</button>
        <p style={{textAlign:"center",fontSize:11,color:C.textMuted,marginTop:10}}>Resultado instantâneo · Sem cadastro</p>
      </div>
    </div>
  );

  return (
    <div style={gs.app}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}button:hover{opacity:.85}@media print{.np{display:none!important}}`}</style>
      <header style={gs.header} className="np"><div style={gs.logo}><div style={gs.logoBox}>🥗</div><span style={gs.logoText}>Prato Cheio</span></div><button style={gs.btnSm(C.textMuted)} onClick={()=>setTela("form")}>← Novo</button></header>
      <div style={{maxWidth:860,margin:"0 auto",padding:"24px 16px 60px"}}>
        {cardapio?.resumo && <div style={gs.summaryBar}>✨ {cardapio.resumo} · Economia estimada: {cardapio.economiaEstimada}</div>}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}} className="np">
          <button style={gs.btnSm(C.green)} onClick={gerar}>↺ Gerar outro</button>
          <button style={gs.btnSm(C.textMuted)} onClick={()=>window.print()}>📄 Imprimir / PDF</button>
        </div>
        <div style={gs.tabRow} className="np">{[["cardapio","🍽️ Cardápio"],["compras","🛒 Compras"],["dicas","💡 Dicas"]].map(([id,lbl])=><button key={id} style={gs.tab(aba===id)} onClick={()=>setAba(id)}>{lbl}</button>)}</div>
        {aba==="cardapio" && cardapio?.dias?.map((dia,di)=>(
          <div key={di} style={gs.dayCard}><div style={gs.dayHeader}>📅 {dia.dia}</div>
            <div style={gs.mealsGrid}>{["cafe","lanche","almoco","jantar"].map(meal=>(
              <div key={meal} style={gs.mealCell}><div style={gs.mealLabel}>{MEAL_LABELS[meal].icon} {MEAL_LABELS[meal].nome}</div>
                <div style={gs.mealName}>{dia[meal]?.nome}</div>{dia[meal]?.detalhe&&<div style={gs.mealDetail}>{dia[meal].detalhe}</div>}
                <button style={{...gs.btnSm(C.border),marginTop:8,fontSize:11,color:C.textMuted}} className="np" onClick={()=>trocar(di,meal)}>↺ trocar</button>
              </div>))}</div>
          </div>))}
        {aba==="compras" && <div style={gs.shopCard}><div style={{fontSize:17,fontWeight:700,marginBottom:20}}>🛒 Lista de Compras da Semana</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:20}}>{SHOP_CATS.map(({key,label})=>cardapio?.listaDeCompras?.[key]?.length>0?(
            <div key={key}><div style={gs.shopCatLabel}>{label}</div>{cardapio.listaDeCompras[key].map((item,i)=><div key={i} style={gs.shopItem}><span style={gs.dot}/>{item}</div>)}</div>):null)}</div></div>}
        {aba==="dicas" && <div style={gs.tipsCard}><div style={{fontSize:15,fontWeight:700,marginBottom:14,color:C.green}}>💡 Dicas para economizar mais</div>
          {cardapio?.dicas?.map((d,i)=><div key={i} style={gs.tipItem}><span style={{color:C.orange,fontWeight:700,flexShrink:0}}>{i+1}.</span>{d}</div>)}</div>}
      </div>
    </div>
  );
}
