const el = (id: string) => document.getElementById(id)!;
const query = el("query") as HTMLInputElement;
const order = el("order") as HTMLSelectElement;
const geo = el("geo") as HTMLButtonElement;
const filters = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-filter]"),
);
const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[’']/g, "");
let favorites = new URLSearchParams(location.search).has("preferiti");
const cards = Array.from(
  document.querySelectorAll<HTMLElement>("[data-card]"),
  (node, index) => {
    const { text, id, lat, lng, price, flags } = node.dataset;
    const heart = node.querySelector("button")!;
    const key = "sosta:" + id;
    try {
      heart.ariaPressed = String(localStorage.getItem(key) === "1");
    } catch {}
    heart.onclick = () => {
      heart.ariaPressed = String(heart.ariaPressed !== "true");
      try {
        localStorage.setItem(key, heart.ariaPressed === "true" ? "1" : "0");
      } catch {
        el("message").textContent = "Salvataggio locale non disponibile";
      }
      update();
    };
    return {
      node,
      index,
      heart,
      text: normalize(text!),
      lat: Number(lat),
      lng: Number(lng),
      price: Number(price),
      flags: flags!,
      km: Infinity,
    };
  },
);
function update() {
  const term = normalize(query.value.trim());
  let count = 0;
  const sorted = [...cards].sort((a, b) => {
    switch (order.value) {
      case "distance":
        return a.km - b.km;
      case "name":
        return a.text.localeCompare(b.text, "it");
      case "price":
        return a.price - b.price;
      default:
        return a.index - b.index;
    }
  });
  for (const a of sorted) {
    a.node.hidden =
      !a.text.includes(term) ||
      (favorites && a.heart.ariaPressed !== "true") ||
      filters.some((f, i) => f.ariaPressed === "true" && a.flags[i] !== "1");
    if (!a.node.hidden) count++;
    el("grid").append(a.node);
  }
  el("heading").textContent = favorites ? "Preferiti" : "Aree sosta";
  el("count").textContent =
    (count
      ? count + (count === 1 ? " risultato" : " risultati")
      : "Nessun risultato. Prova a cambiare i filtri o salva una sosta.") +
    (el("grid").dataset.pending === "yes"
      ? " · Accesso e servizi da verificare · Immagini illustrative"
      : "");
  el("reset").hidden =
    !favorites && !term && !filters.some((f) => f.ariaPressed === "true");
}
filters.forEach((f, i) => {
  f.hidden = !cards.some((c) => c.flags[i] === "1");
});
filters.forEach(
  (f) =>
    (f.onclick = () => {
      if (filters.indexOf(f) >= 4)
        filters.slice(4).forEach((other) => {
          if (other !== f) other.ariaPressed = "false";
        });
      f.ariaPressed = String(f.ariaPressed !== "true");
      update();
    }),
);
query.oninput = update;
el("reset").onclick = () => {
  favorites = false;
  history.replaceState(null, "", location.pathname);
  query.value = "";
  filters.forEach((f) => (f.ariaPressed = "false"));
  update();
};
function locate() {
  const status = el("message");
  const fail = () => {
    status.textContent =
      "Posizione non disponibile. Controlla i permessi o cerca per comune.";
    geo.disabled = false;
    order.value = "default";
    update();
  };
  if (!navigator.geolocation) return fail();
  geo.disabled = true;
  status.textContent = "Ricerca della posizione…";
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const rad = (v: number) => (v * Math.PI) / 180;
      for (const a of cards) {
        const h =
          Math.sin(rad(a.lat - coords.latitude) / 2) ** 2 +
          Math.cos(rad(coords.latitude)) *
            Math.cos(rad(a.lat)) *
            Math.sin(rad(a.lng - coords.longitude) / 2) ** 2;
        a.km = 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
        a.node.querySelector(".km")!.textContent =
          a.km.toLocaleString("it-IT", { maximumFractionDigits: 2 }) +
          " km circa in linea d’aria";
      }
      geo.disabled = false;
      status.textContent = "";
      order.value = "distance";
      update();
      el("aree").scrollIntoView();
    },
    fail,
    { timeout: 10000 },
  );
}
geo.onclick = locate;
order.onchange = () =>
  order.value === "distance" && !Number.isFinite(cards[0]?.km)
    ? locate()
    : update();
update();
