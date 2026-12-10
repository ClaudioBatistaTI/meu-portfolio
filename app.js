const DATA_URL = "./data.json";
const STORAGE_KEY = "portfolio-curriculo-v1";

const defaultData = {
  name: "Cláudio Batista",
  role: "Educação, Tecnologia e Desenvolvimento de Soluções Digitais",
  location: "Espírito Santo, Brasil",
  summary: "Profissional com experiência em educação e tecnologia, integrando conhecimentos de informática, matemática e desenvolvimento de sistemas.",
  about: "Minha trajetória reúne educação, informática, matemática e desenvolvimento de soluções tecnológicas. Tenho interesse em projetos que aproximem tecnologia, aprendizagem e resolução de problemas reais.",
  cardTitle: "Educação + Tecnologia",
  cardDescription: "Transformando conhecimento técnico em experiências de aprendizagem e soluções práticas.",
  tags: ["Educação", "Tecnologia", "Desenvolvimento Web"],
  facts: ["Bacharel em Sistemas de Informação", "Experiência em docência e informática", "Projetos de desenvolvimento e IoT"],
  skills: [
    {category:"Educação",items:["Informática","Matemática","Planejamento de aulas","Metodologias ativas"]},
    {category:"Desenvolvimento",items:["HTML","CSS","JavaScript","Python","PHP","SQL"]},
    {category:"IoT e sistemas",items:["ESP32","ESP8266","MQTT","Node-RED","Sensores","Integração de dados"]}
  ],
  experience: [
    {role:"Professor / Docente de disciplinas técnicas",org:"Rede de ensino e cursos técnicos",period:"Experiência em educação profissional",description:"Atuação em conteúdos de informática, tecnologia, matemática e áreas correlatas. Complete com instituições, datas e atribuições específicas."},
    {role:"Monitor de Informática",org:"Rede municipal de Guarapari",period:"2017–2021",description:"Atuação de suporte e acompanhamento de atividades relacionadas à informática na rede municipal."},
    {role:"Docente",org:"CEDTEC",period:"2011–2015",description:"Atuação em disciplinas como Física, Matemática, CAD, Informática, Materiais e Metrologia."}
  ],
  education: [
    {course:"Bacharelado em Sistemas de Informação",institution:"CEDTEC",period:"2011",detail:"Formação superior."},
    {course:"Educação e Tecnologia",institution:"Formação e cursos complementares",period:"A complementar",detail:"Adicione licenciaturas, especializações, certificações e cursos livres."}
  ],
  projects: [
    {name:"Sistema Inteligente de Monitoramento Ambiental para Escolas",tech:"ESP32 · IoT · MQTT · Sensores",description:"Projeto de monitoramento de variáveis ambientais com coleta, transmissão e visualização de dados.",url:""},
    {name:"Estação meteorológica IoT",tech:"ESP8266/ESP32 · DHT22 · API · Banco de dados",description:"Aquisição e apresentação de dados ambientais em dashboard web responsivo.",url:""},
    {name:"Aplicações educacionais e sistemas web",tech:"HTML · CSS · JavaScript · PHP · SQL",description:"Desenvolvimento de recursos digitais, aplicações e materiais de apoio ao ensino.",url:""}
  ],
  email:"seuemail@exemplo.com", linkedin:"", github:""
};

let resume = structuredClone(defaultData);
const $ = (selector) => document.querySelector(selector);
const safeText = (value) => String(value ?? "");
const initials = (name) => safeText(name).trim().split(/\s+/).slice(0,2).map(part => part[0] || "").join("").toUpperCase();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function validWebUrl(value) {
  try { const url = new URL(value); return ["http:","https:"].includes(url.protocol) ? url.href : ""; }
  catch { return ""; }
}
function render() {
  $("#heroName").textContent = resume.name || "Seu nome";
  $("#heroRole").textContent = resume.role || "";
  $("#heroSummary").textContent = resume.summary || "";
  $("#avatarInitials").textContent = initials(resume.name || "CV");
  $("#cardTitle").textContent = resume.cardTitle || "";
  $("#cardDescription").textContent = resume.cardDescription || "";
  $("#locationText").textContent = resume.location || "";
  $("#aboutText").textContent = resume.about || "";
  $("#footerName").textContent = resume.name || "Portfólio";
  $("#currentYear").textContent = new Date().getFullYear();

  const tags = $("#heroMeta"); tags.replaceChildren();
  (resume.tags || []).forEach(tag => tags.append(element("span","",tag)));

  const facts = $("#factsGrid"); facts.replaceChildren();
  (resume.facts || []).forEach(fact => facts.append(element("div","fact",fact)));

  const skills = $("#skillsGrid"); skills.replaceChildren();
  (resume.skills || []).forEach(group => {
    const card = element("article","skill-card");
    card.append(element("h3","",group.category));
    const list = element("div","skill-tags");
    (group.items || []).forEach(item => list.append(element("span","",item)));
    card.append(list); skills.append(card);
  });

  const experiences = $("#experienceList"); experiences.replaceChildren();
  (resume.experience || []).forEach(item => {
    const article = element("article","timeline-item");
    article.append(element("div","timeline-period",item.period));
    article.append(element("h3","",item.role));
    article.append(element("div","timeline-org",item.org));
    article.append(element("p","",item.description));
    experiences.append(article);
  });

  const education = $("#educationList"); education.replaceChildren();
  (resume.education || []).forEach(item => {
    const card = element("article","education-card");
    card.append(element("div","period",item.period));
    card.append(element("h3","",item.course));
    card.append(element("p","",item.institution));
    if (item.detail) card.append(element("p","",item.detail));
    education.append(card);
  });

  const projects = $("#projectsList"); projects.replaceChildren();
  (resume.projects || []).forEach(item => {
    const card = element("article","project-card");
    card.append(element("div","project-tech",item.tech));
    card.append(element("h3","",item.name));
    card.append(element("p","",item.description));
    const url = validWebUrl(item.url);
    if (url) {
      const link = element("a","", "Ver projeto ↗");
      link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer";
      card.append(link);
    }
    projects.append(card);
  });

  const email = safeText(resume.email).trim();
  $("#emailText").textContent = email || "E-mail não informado";
  $("#emailLink").href = email ? `mailto:${email}` : "#contato";
  setSocialLink("linkedin", resume.linkedin);
  setSocialLink("github", resume.github);
}
function setSocialLink(type, value) {
  const url = validWebUrl(value);
  const link = $(`#${type}Link`);
  $(`#${type}Text`).textContent = url ? value : "Adicionar perfil";
  link.href = url || "#contato";
  link.style.opacity = url ? "1" : ".7";
}
function parseLines(value, fields) {
  return value.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
    const parts = line.split("|").map(part => part.trim());
    return Object.fromEntries(fields.map((field,index) => [field, parts[index] || ""]));
  });
}
function toLines(items, fields) {
  return (items || []).map(item => fields.map(field => item[field] || "").join(" | ")).join("\n");
}
function fillForm() {
  const form = $("#adminForm");
  const values = {
    ...resume,
    tags: (resume.tags || []).join(", "),
    facts: (resume.facts || []).join("\n"),
    skills: (resume.skills || []).map(group => `${group.category} | ${(group.items || []).join(", ")}`).join("\n"),
    experience: toLines(resume.experience,["role","org","period","description"]),
    education: toLines(resume.education,["course","institution","period","detail"]),
    projects: toLines(resume.projects,["name","tech","description","url"])
  };
  Object.entries(values).forEach(([key,value]) => {
    if (form.elements[key]) form.elements[key].value = value ?? "";
  });
}
function collectForm() {
  const form = $("#adminForm");
  const get = name => form.elements[name].value.trim();
  const skills = get("skills").split("\n").filter(Boolean).map(line => {
    const [category="", items=""] = line.split("|");
    return {category:category.trim(),items:items.split(",").map(x=>x.trim()).filter(Boolean)};
  });
  return {
    name:get("name"), role:get("role"), location:get("location"),
    summary:get("summary"), about:get("about"), cardTitle:get("cardTitle"),
    cardDescription:get("cardDescription"),
    tags:get("tags").split(",").map(x=>x.trim()).filter(Boolean),
    facts:get("facts").split("\n").map(x=>x.trim()).filter(Boolean),
    skills,
    experience:parseLines(get("experience"),["role","org","period","description"]),
    education:parseLines(get("education"),["course","institution","period","detail"]),
    projects:parseLines(get("projects"),["name","tech","description","url"]),
    email:get("email"), linkedin:get("linkedin"), github:get("github")
  };
}
function saveLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
async function loadData() {
  try {
    const response = await fetch(DATA_URL, {cache:"no-store"});
    if (response.ok) resume = {...defaultData, ...await response.json()};
  } catch (error) {
    console.info("Não foi possível carregar data.json; usando conteúdo padrão.", error);
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) resume = {...resume, ...JSON.parse(saved)};
  } catch (error) {
    console.warn("Dados locais inválidos; mantendo os dados padrão.", error);
  }
  render();
}

$("#adminTrigger").addEventListener("click", () => {
  fillForm(); $("#adminStatus").textContent = ""; $("#adminDialog").showModal();
});
$("#closeAdmin").addEventListener("click", () => $("#adminDialog").close());
$("#adminDialog").addEventListener("click", event => {
  if (event.target === $("#adminDialog")) $("#adminDialog").close();
});
$("#adminForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!$("#adminForm").reportValidity()) return;
  resume = collectForm();
  try {
    saveLocal(resume); render();
    $("#adminStatus").textContent = "Alterações salvas neste navegador.";
  } catch {
    $("#adminStatus").textContent = "Não foi possível salvar. Verifique o armazenamento do navegador.";
  }
});
$("#exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(resume,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "curriculo-dados.json"; link.click();
  URL.revokeObjectURL(url);
  $("#adminStatus").textContent = "Arquivo JSON exportado. Para publicar, substitua data.json no GitHub.";
});
$("#importFile").addEventListener("change", async event => {
  const file = event.target.files[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Formato inválido");
    resume = {...defaultData,...parsed}; saveLocal(resume); render(); fillForm();
    $("#adminStatus").textContent = "Dados importados e aplicados neste navegador.";
  } catch {
    $("#adminStatus").textContent = "Arquivo inválido. Selecione um JSON exportado por este painel.";
  }
  event.target.value = "";
});
$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Restaurar os dados padrão? As alterações locais serão apagadas.")) return;
  localStorage.removeItem(STORAGE_KEY); resume = structuredClone(defaultData);
  render(); fillForm(); $("#adminStatus").textContent = "Dados padrão restaurados.";
});
$("#printBtn").addEventListener("click", () => window.print());

const menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => {
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
$("#mainNav").querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.setAttribute("aria-label","Abrir menu");
}));

loadData();
