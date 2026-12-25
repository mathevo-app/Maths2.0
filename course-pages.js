/* Découpe une fiche de cours en pages courtes avec « Précédent » et « Suivant », et un sommaire pour aller droit à une page.
   Agit sur la fiche déjà construite : aucun contenu n'est modifié, seulement réparti. Les pages lues sont retenues (parcours.js). */
(function (root) {
  "use strict";
  // Quantité de texte visible qu'une page peut contenir (les démonstrations repliées ne comptent pas).
  const ROOM = 800;
  const current = new Map();

  function size(node) {
    if (node.querySelector?.("video")) return ROOM;
    let total = node.textContent.length;
    // Un schéma occupe la place d'un paragraphe moyen, quel que soit le nombre de ses étiquettes.
    const schemas = [...(node.matches?.("figure.schema") ? [node] : node.querySelectorAll?.("figure.schema") || [])];
    schemas.forEach(schema => { total += 330 - schema.textContent.length; });
    node.querySelectorAll?.("details").forEach(details => [...details.children].slice(1).forEach(child => { total -= child.textContent.length; }));
    return total;
  }

  // Une section trop longue devient plusieurs pages, chacune reprenant son titre.
  function split(section) {
    const content = section.querySelector(".lesson-section-content");
    if (!content) return [section];
    const heading = content.querySelector("h3");
    const parts = [section];
    let body = content, used = 0;
    for (const item of [...content.children].filter(child => child !== heading)) {
      const wanted = size(item);
      if (used && used + wanted > ROOM) {
        const next = section.cloneNode(false);
        body = content.cloneNode(false);
        if (heading) body.append(heading.cloneNode(true));
        next.append(body);
        parts.push(next);
        used = 0;
      }
      if (body !== content) body.append(item);
      used += wanted;
    }
    return parts;
  }

  // Les pages très courtes sont réunies tant qu'elles restent lisibles d'un coup d'œil.
  const weight = page => page.nodes.reduce((sum, node) => sum + size(node), 0);
  function merge(pages) {
    const out = [];
    for (const page of pages) {
      const last = out[out.length - 1];
      if (last && weight(last) + weight(page) <= ROOM) last.nodes.push(...page.nodes);
      else out.push(page);
    }
    return out;
  }

  function group(nodes) {
    const pages = [], intro = [], asides = [];
    for (const node of nodes) {
      if (node.matches(".course-prerequisites")) intro.push(node);
      else if (node.matches("section.lesson-section")) split(node).forEach(part => pages.push({ nodes: [part], title: part.querySelector("h3")?.textContent || "Voir l’idée en mouvement" }));
      else if (node.matches("aside")) asides.push(node);
      else if (pages.length) pages[pages.length - 1].nodes.push(node);
      else intro.push(node);
    }
    const methods = asides.filter(a => a.matches(".lesson-summary"));
    const warnings = asides.filter(a => !a.matches(".lesson-summary"));
    if (methods.length) pages.push({ nodes: methods, title: "Méthodes à maîtriser" });
    if (warnings.length) pages.push({ nodes: warnings, title: "Pièges à éviter" });
    if (pages.length) pages[0].nodes.unshift(...intro);
    // Deux pages de suite issues de la même section portent un numéro, pour être distinguées dans le sommaire.
    const out = merge(pages), seen = new Map();
    out.forEach(page => seen.set(page.title, (seen.get(page.title) || 0) + 1));
    const rank = new Map();
    out.forEach(page => { if (seen.get(page.title) < 2) return; rank.set(page.title, (rank.get(page.title) || 0) + 1); page.suite = rank.get(page.title); });
    return out;
  }

  const button = (direction, text) => {
    const element = root.document.createElement("button");
    element.type = "button";
    element.className = "btn " + (direction > 0 ? "primary" : "ghost") + " course-page-" + (direction > 0 ? "next" : "prev");
    element.textContent = text;
    return element;
  };

  let turn = null; // tourne la page affichée (flèches du clavier)

  function paginate(host, topicId) {
    turn = null;
    const actions = host.querySelector(".detail-actions");
    const anchor = host.querySelector(".prepa-rigor-note") || host.querySelector(".course-meta");
    if (!actions || !anchor) return;
    const nodes = [];
    for (let node = anchor.nextElementSibling; node && node !== actions; node = node.nextElementSibling) nodes.push(node);
    const pages = group(nodes);
    if (!pages.length) return;

    const doc = root.document, book = doc.createElement("div"), reading = root.MathEvoParcours;
    const read = () => new Set(root.MathEvoApp?.training().lus?.[topicId]?.v || []);
    book.className = "course-book";
    const make = (tag, name) => { const element = doc.createElement(tag); element.className = name; return element; };
    const head = make("div", "course-page-head"), menu = make("details", "course-sommaire"), summary = doc.createElement("summary"), count = make("span", "course-page-count"), place = make("b", "course-page-title"), list = doc.createElement("ol"); place.textContent = "Sommaire";
    count.setAttribute("aria-live", "polite");
    summary.append(count, place); menu.append(summary, list);
    const dots = make("div", "course-page-dots"); dots.setAttribute("aria-hidden", "true");
    head.append(menu, dots);
    book.append(head);

    const lines = [];
    const sheets = pages.map((page, i) => {
      const sheet = make("div", "course-page");
      sheet.append(...page.nodes);
      book.append(sheet);
      dots.append(make("i", "course-page-dot"));
      const line = doc.createElement("li"), go = doc.createElement("button");
      go.type = "button"; go.append(page.title + (page.suite > 1 ? " (suite)" : ""));
      go.onclick = () => { menu.open = false; show(i, true); };
      line.append(go); list.append(line); lines.push(line);
      return sheet;
    });

    const foot = make("div", "course-page-foot"), previous = button(-1, "← Précédent"), next = button(1, "Suivant →");
    // La dernière page mène à l'étape suivante du chapitre.
    const last = () => index === pages.length - 1;
    previous.onclick = () => show(index - 1, true);
    next.onclick = () => { reading?.lis(topicId, index, pages.length); if (!last()) show(index + 1, true); else if (!root.MathEvoTheme?.select("skills")) root.MathEvoTheme?.select("practice"); };
    foot.append(previous, next);
    book.append(foot);
    anchor.after(book);
    if (pages.length < 2) { dots.hidden = true; previous.hidden = true; }

    let index = 0;
    function show(wanted, byUser) {
      const target = Math.max(0, Math.min(pages.length - 1, wanted));
      const backwards = target < index;
      index = target;
      current.set(topicId, index);
      sheets.forEach((sheet, i) => {
        sheet.hidden = i !== index;
        sheet.classList.remove("page-from-left", "page-from-right");
        if (i !== index) sheet.querySelectorAll("video").forEach(video => video.pause());
      });
      root.MathEvoRender?.ajuste(sheets[index]);
      if (byUser) {
        void sheets[index].offsetWidth;
        sheets[index].classList.add(backwards ? "page-from-left" : "page-from-right");
        const top = head.getBoundingClientRect().top;
        if (top < 60 || top > root.innerHeight * .6) head.scrollIntoView({ behavior: root.MathEvoPrefs?.scrollBehavior() || "smooth", block: "start" });
      }
      const done = read();
      count.textContent = "Page " + (index + 1) + " / " + pages.length;
      [...dots.children].forEach((dot, i) => { dot.classList.toggle("active", i === index); dot.classList.toggle("lu", done.has(i) && i !== index); });
      lines.forEach((line, i) => { line.classList.toggle("lu", done.has(i)); const go = line.firstChild; if (i === index) go.setAttribute("aria-current", "page"); else go.removeAttribute("aria-current"); });
      previous.disabled = index === 0;
      next.textContent = last() ? "Passer à l’entraînement →" : "Suivant →";
      reading?.page(topicId, index, pages.length);
    }
    show(current.get(topicId) || 0, false);
    turn = step => { if (step > 0 ? !last() : index > 0) { if (step > 0) reading?.lis(topicId, index, pages.length); show(index + step, true); return true; } return false; };
  }

  // Flèches du clavier : tourner les pages, sauf pendant une saisie ou dans un autre écran.
  root.document?.addEventListener("keydown", event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || !turn || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.target.closest?.("input,textarea,select,video,[contenteditable],[role=tablist],[role=dialog],.lab-root")) return;
    const book = root.document.querySelector("#view-courses.active #courseDetail .theme-course:not([hidden]) .course-book");
    if (book && turn(step)) event.preventDefault();
  });

  root.MathEvoCoursePages = { paginate, reset: topicId => current.delete(topicId) };
})(typeof globalThis !== "undefined" ? globalThis : this);
