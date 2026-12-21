const el = s => document.querySelector(s);
const chat = el("#chat"), campo = el("form input"), llm = el("#llm");
let contexto = "";
function adicionar(pai, tag, texto) {
  const item = document.createElement(tag);
  item.textContent = texto;
  pai.append(item);
  return item;
}
for (const r of manual) {
  adicionar(el("#manual"), "b", "§ " + r.secao + " · " + r.titulo);
  adicionar(el("#manual"), "p", r.texto);
}
function iniciar() {
  chat.replaceChildren();
  contexto = "";
  adicionar(chat,"article","Olá! Sou a Lira. Posso ajudar você a fazer a carteirinha, pegar um livro ou entender o que fazer se o prazo passou. Qual é a sua dúvida?");
  campo.value = "";
  campo.focus();
}
for (const q of ["Como faço a carteirinha?", "Quantos livros posso levar?", "Abre no sábado?"]) {
  adicionar(el("#atalhos"),"button",q).onclick = () => {
    campo.value = q;
    el("form").requestSubmit();
  };
}
llm.onchange = () => el("#status").textContent = llm.checked ? "Ollama ativado" : "Busca local";
el("#reset").onclick = iniciar;
el("form").onsubmit = async event => {
  event.preventDefault();
  const q = campo.value.trim();
  if (!q) return;
  campo.value = "";
  adicionar(chat,"article",q).className = "eu";
  const balao = adicionar(chat,"article","Consultando o manual…");
  chat.scrollTop = chat.scrollHeight;
  const controles = document.querySelectorAll("input,button");
  controles.forEach(c => c.disabled = true);
  try {
    const r = await responder(q, contexto, llm.checked ? classificar : null);
    contexto = r.secao ? r.id : "";
    balao.textContent = r.texto;
    if (r.secao) adicionar(balao,"small",`Manual § ${r.secao} · ${r.titulo} · ${r.modo}`);
    else if (r.modo) adicionar(balao,"small",r.modo);
  } catch {
    balao.textContent = "Não consegui consultar o manual. Tente novamente.";
  } finally {
    controles.forEach(c => c.disabled = false);
    chat.scrollTop = chat.scrollHeight;
    campo.focus();
  }
};
iniciar();
