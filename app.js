const events = [
  {
    id:"v-odsłona-2027",
    date:"21 SIERPNIA 2027",
    title:"V Odsłona – Eksploracja Boru pod Pawężą Leszego",
    place:"Boisko Sportowe w Kamieniu",
    description:"Jubileuszowa odsłona spotkania miłośników historii i poszukiwań. Szczegółowy program, informacje o pakietach i harmonogram zostaną opublikowane przez organizatorów.",
    symbol:"ᛉ"
  },
  {
    id:"spotkanie-leszy",
    date:"TERMIN DO USTALENIA",
    title:"Spotkanie społeczności Leszego",
    place:"Informacja zostanie podana",
    description:"Miejsce na kolejne spotkanie, integrację lub wydarzenie organizowane przez stowarzyszenie.",
    symbol:"✦"
  }
];

const eventList = document.querySelector("#eventList");
const dialog = document.querySelector("#eventDialog");
let selectedEvent = null;

document.querySelector("#eventCount").textContent = events.length;

function renderEvents(){
  eventList.innerHTML = events.map(event => `
    <article class="event-card">
      <div class="event-art" aria-hidden="true">${event.symbol}</div>
      <div class="event-content">
        <div class="event-date">${event.date}</div>
        <h3>${escapeHTML(event.title)}</h3>
        <div class="event-meta">⌖ ${escapeHTML(event.place)}</div>
        <p>${escapeHTML(event.description)}</p>
        <button class="outline" data-event="${escapeHTML(event.id)}">Szczegóły i zapisy →</button>
      </div>
    </article>`).join("");
  eventList.querySelectorAll("[data-event]").forEach(button => {
    button.addEventListener("click", () => openEvent(button.dataset.event));
  });
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function openEvent(id){
  selectedEvent = events.find(e => e.id === id);
  if(!selectedEvent) return;
  document.querySelector("#dialogTitle").textContent = selectedEvent.title;
  document.querySelector("#dialogDate").textContent = "◷ " + selectedEvent.date;
  document.querySelector("#dialogPlace").textContent = "⌖ " + selectedEvent.place;
  document.querySelector("#dialogDescription").textContent = selectedEvent.description;
  document.querySelector("#formMessage").textContent = "";
  document.querySelector("#registrationForm").reset();
  dialog.showModal();
}
document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if(e.target === dialog) dialog.close(); });

document.querySelector("#registrationForm").addEventListener("submit", e => {
  e.preventDefault();
  if(!selectedEvent) return;
  const form = new FormData(e.currentTarget);
  const registrations = JSON.parse(localStorage.getItem("leszyRegistrations") || "[]");
  registrations.push({
    eventId:selectedEvent.id,
    eventTitle:selectedEvent.title,
    name:form.get("name"),
    email:form.get("email"),
    phone:form.get("phone"),
    createdAt:new Date().toISOString()
  });
  localStorage.setItem("leszyRegistrations", JSON.stringify(registrations));
  document.querySelector("#formMessage").textContent = "Zgłoszenie zapisane lokalnie na tym urządzeniu. W tej wersji organizator go nie otrzyma.";
  e.currentTarget.reset();
});

document.querySelector("#adminToggle").addEventListener("click", () => {
  const panel = document.querySelector("#adminData");
  panel.classList.toggle("hidden");
  const registrations = JSON.parse(localStorage.getItem("leszyRegistrations") || "[]");
  panel.innerHTML = registrations.length
    ? registrations.map(r => `<div class="registration-row"><strong>${escapeHTML(r.name)}</strong><br>${escapeHTML(r.eventTitle)}<br>${escapeHTML(r.email)} ${r.phone ? "· "+escapeHTML(r.phone) : ""}</div>`).join("")
    : '<p class="muted">Brak lokalnych zgłoszeń. Pamiętaj, że widoczne są tylko zgłoszenia z tej przeglądarki.</p>';
  document.querySelector("#adminToggle").textContent = panel.classList.contains("hidden") ? "Pokaż zgłoszenia" : "Ukryj zgłoszenia";
});

let installPrompt;
const installBtn = document.querySelector("#installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.classList.remove("hidden");
});
installBtn.addEventListener("click", async () => {
  if(!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.classList.add("hidden");
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));
}
renderEvents();
