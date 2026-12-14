// O painel mostra o protótipo da Lya (só o tempo real, sem menus) e abre o relatório em tela inteira numa nova aba.
const BASE = "https://ctc-tech.github.io/lya-prototipo/prototipo-lya.html";
const frame = document.getElementById("app");
frame.src = BASE + "?medico=1&painel=1&ext=1&t=" + Date.now();
if (!navigator.onLine) { frame.style.display = "none"; document.getElementById("off").style.display = "block"; }
window.addEventListener("message", (e) => {
  if (e.origin !== "https://ctc-tech.github.io") return;
  if (e.data && e.data.lya === "full") {
    // O relatório abre em tela inteira: o painel lateral some nessa aba (continua na aba da chamada).
    chrome.tabs.create({ url: BASE + "?medico=1&tela=relatorio&t=" + Date.now() }, (tab) => {
      if (tab && tab.id != null) chrome.sidePanel.setOptions({ tabId: tab.id, enabled: false });
    });
  }
});
