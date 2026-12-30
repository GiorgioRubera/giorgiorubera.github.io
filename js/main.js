{
  const EN = {
    work: "Works", about: "About", contact: "Contact", see: "See the works", close: "Close",
    h1a: "Since 2024 I have been turning ideas into reality", h1b: "in the world of sport.",
    cta: "Got a team, an athlete or an idea to film?", rights: "Giorgio Rubera, © 2027. All rights reserved.",
    all: "All works", next: "Next", off: "This video plays on the live site.", watch: "Watch on Behance", photo: "Photo",
  };
  const IT = { all: "Tutti i lavori", next: "Prossimo", off: "Questo video si vede nel sito online.", watch: "Guarda su Behance", photo: "Foto" };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  $$("[data-t]").forEach(e => IT[e.dataset.t] ??= e.textContent);

  // Barra in negativo: una copia per ogni sezione scura, ritagliata dove la sezione passa sotto la barra
  const bar = $(".bar"), row = $(".bar .row");
  const copies = [["lavori", "neg"], ["contatti", "neg"]].map(([id, cls]) => {
    const c = row.cloneNode(true);
    c.className = `row ${cls}`; c.inert = true; c.setAttribute("aria-hidden", "true");
    bar.append(c);
    return [document.getElementById(id), c];
  });
  const invert = () => {
    const h = bar.offsetHeight, top = bar.getBoundingClientRect().top;
    copies.forEach(([sec, c]) => {
      const r = sec.getBoundingClientRect();
      const a = Math.min(h, Math.max(0, r.top - top)), b = Math.min(h, Math.max(0, top + h - r.bottom));
      c.style.clipPath = r.height && a + b < h ? `inset(${a}px 0 ${b}px)` : "inset(100% 0 0)";
    });
  };
  addEventListener("scroll", invert, { passive: true });
  addEventListener("resize", invert);
  new ResizeObserver(invert).observe($("#site"));

  let lang = "it";
  try { lang = localStorage.getItem("lang") || lang; } catch {}
  const t = k => (lang === "en" ? EN : IT)[k];
  const L = v => typeof v === "object" ? v[lang] : v;
  const img = f => `assets/img/${f}`;
  const framed = window.self !== window.top; // nelle anteprime incorporate i player esterni sono bloccati

  const video = (v, p) => {
    const src = v.yt ? `https://www.youtube-nocookie.com/embed/${v.yt}` : `https://www-ccv.adobe.io/v1/player/ccv/${v.id}/embed?api_key=behance1&bgcolor=%23000000`;
    const name = v.caption || L(p.title);
    return `<figure>${framed
      ? `<div class="off">${t("off")}<a href="${p.behance}" target="_blank" rel="noopener">${t("watch")}</a></div>`
      : `<iframe src="${src}" title="${name}" loading="lazy" allow="fullscreen; autoplay" allowfullscreen></iframe>`}${v.caption ? `<figcaption>${v.caption}</figcaption>` : ""}</figure>`;
  };

  const drawProject = p => {
    const tall = (p.videos || []).filter(v => !v.wide), wide = (p.videos || []).filter(v => v.wide);
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    $("#project").innerHTML = `<h1>${L(p.title)}</h1><p class="intro">${p.intro ? L(p.intro) : L(p.kind)}</p>
      ${tall.length ? `<div class="media tall">${tall.map(v => video(v, p)).join("")}</div>` : ""}
      ${wide.length ? `<div class="media wide">${wide.map(v => video(v, p)).join("")}</div>` : ""}
      ${p.images ? `<div class="media wide">${p.images.map((f, i) => `<img class="${i === 0 && p.images.length % 2 ? "big" : ""}" src="${img(f)}" alt="${L(p.title)}, ${i + 1}" loading="lazy">`).join("")}</div>` : ""}
      ${p.photos ? `<div class="media photos">${p.photos.map((f, i) => `<button type="button" data-i="${i}"><img src="${img(f)}" alt="${t("photo")} ${i + 1}" width="1200" height="${(p.tall || []).includes(i + 1) ? 1796 : 1500}" loading="lazy"></button>`).join("")}</div>` : ""}
      <p class="foot"><a class="line" href="#lavori">${t("all")}</a><a class="line" href="#${next.id}">${t("next")}: ${L(next.title)}</a></p>`;
  };

  const route = () => {
    const id = location.hash.slice(1), p = PROJECTS.find(x => x.id === id);
    const was = !$("#project").hidden;
    $("#site").hidden = !!p; $("#project").hidden = !p;
    document.body.classList.toggle("dark", !!p);
    if (p) { drawProject(p); scrollTo({ top: 0, behavior: "instant" }); $("#project").focus({ preventScroll: true }); }
    else { $("#project").innerHTML = ""; if (was) document.getElementById(id || "home")?.scrollIntoView({ behavior: "instant" }); }
    invert();
  };

  // Copertine in movimento: da computer al passaggio del mouse, da telefono quando sono al centro dello schermo
  let watcher;
  const clips = () => {
    watcher?.disconnect();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = v => v.play().then(() => v.classList.add("on")).catch(() => {});
    const stop = v => { v.classList.remove("on"); v.pause(); };
    const videos = $$("#grid video");
    videos.forEach(v => v.muted = true);
    if (matchMedia("(hover: none)").matches) {
      watcher = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : stop(e.target)), { rootMargin: "-45% 0px -45% 0px" });
      videos.forEach(v => watcher.observe(v));
    } else videos.forEach(v => {
      const tile = v.closest(".tile");
      ["mouseenter", "focus"].forEach(n => tile.addEventListener(n, () => play(v)));
      ["mouseleave", "blur"].forEach(n => tile.addEventListener(n, () => stop(v)));
    });
  };

  const setLang = l => {
    lang = l; document.documentElement.lang = l;
    try { localStorage.setItem("lang", l); } catch {}
    $$("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    $("#grid").innerHTML = PROJECTS.map(p => `<a class="tile ${p.size}" href="#${p.id}"><div class="shot"><img src="${img(p.cover)}" alt="" loading="lazy">${p.clip ? `<video src="assets/video/${p.clip}" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>` : ""}</div><span><b>${L(p.title)}</b><small>${L(p.kind)}</small></span></a>`).join("");
    clips();
    $("#links").innerHTML = LINKS.map(l => {
      // Email: da computer apre Gmail nel browser, da telefono l'app di posta predefinita
      const phone = matchMedia("(hover: none)").matches, su = l.mail && encodeURIComponent(L(l.subject));
      const href = !l.mail ? l.url
        : phone ? `mailto:${l.text}?subject=${su}`
        : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(l.text)}&su=${su}`;
      return `<li><a href="${href}"${l.mail && phone ? "" : ' target="_blank" rel="noopener"'}><span>${L(l.label)}</span><b>${l.text}</b></a></li>`;
    }).join("");
    $("#teams").innerHTML = TEAMS.map(x => `<li><div class="slot${x.img ? "" : " empty"}">${x.img ? `<img src="${img(x.img)}" alt="" loading="lazy">` : ""}</div><b>${x.name}</b></li>`).join("");
    const open = $$("#folds > *").map(d => d.open);
    $("#folds").innerHTML = ABOUT.map((x, i) => {
      const body = `<div class="fold"><p>${L(x.intro)}</p>${x.items.length ? `<dl>${x.items.map(y => `<div><dt>${L(y.title)}</dt><dd>${L(y.text)}</dd></div>`).join("")}</dl>` : ""}</div>`;
      return x.always
        ? `<div class="vision"><h3>${L(x.title)}</h3>${body}</div>`
        : `<details${open[i] ? " open" : ""}><summary>${L(x.title)}</summary>${body}</details>`;
    }).join("");
    route();
  };
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // Foto a tutto schermo
  const box = $("#box"), big = box.querySelector("img"); let at = 0, set = [];
  const show = i => { at = (i + set.length) % set.length; big.src = img(set[at]); big.alt = `${t("photo")} ${at + 1}`; };
  $("#project").addEventListener("click", e => {
    const b = e.target.closest("[data-i]"); if (!b) return;
    set = PROJECTS.find(p => p.id === location.hash.slice(1)).photos; show(+b.dataset.i); box.showModal();
  });
  box.querySelector(".close").addEventListener("click", () => box.close());
  box.querySelector(".prev").addEventListener("click", () => show(at - 1));
  box.querySelector(".next").addEventListener("click", () => show(at + 1));
  box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });

  addEventListener("hashchange", route);
  setLang(lang);
}
