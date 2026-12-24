// Dùng chung cho mọi trang. Mỗi trang khai báo trên <body>:
//   data-root   đường dẫn về thư mục gốc ("." hoặc "..")
//   data-page   "home" | "domain" | "lesson"
//   data-domain id môn (trang domain/lesson), data-lesson id bài (trang lesson)
(function () {
  const C = window.CATALOG;
  const body = document.body;
  const root = body.dataset.root || ".";
  const page = body.dataset.page;
  const domain = C.domains.find(d => d.id === body.dataset.domain);
  const lesson = domain && domain.lessons.find(l => l.id === body.dataset.lesson);

  // localStorage có thể bị chặn (chế độ riêng tư...), nên luôn bọc try/catch.
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };
  const progressKey = (d, l) => `study-lab:progress:${d}/${l}`;
  const el = (tag, attrs = {}, html = "") => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.innerHTML = html;
    return n;
  };
  const href = (...parts) => [root, ...parts].join("/");

  // ---------- Thanh trên cùng ----------
  const crumbs = [`<a href="${href("index.html")}" class="brand">${C.mark ? `<img src="${href(C.mark)}" alt="">` : "📚"} ${C.title}</a>`];
  if (domain) crumbs.push(`<a href="${href(domain.id, "index.html")}">${domain.icon} ${domain.name}</a>`);
  if (lesson) crumbs.push(`<span>${lesson.title}</span>`);
  body.prepend(el("header", { class: "topbar" }, `<nav class="crumbs">${crumbs.join('<span class="sep">/</span>')}</nav>`));
  if (domain) body.style.setProperty("--accent", domain.color);
  if (C.owner && !document.querySelector("footer")) {
    body.append(el("footer", {}, `Một sản phẩm của <a href="${C.owner.url}">${C.owner.name}</a>`));
  }

  // ---------- Trang chủ ----------
  if (page === "home") {
    document.getElementById("hero").innerHTML = C.logo
      ? `<h1 class="home-logo"><img src="${href(C.logo)}" alt="${C.title}"></h1><p>${C.tagline}</p>`
      : `<h1>${C.title}</h1><p>${C.tagline}</p>`;
    const grid = document.getElementById("domains");
    for (const d of C.domains) {
      const soon = d.status === "soon";
      const card = el(soon ? "div" : "a", {
        class: "card domain-card" + (soon ? " soon" : ""),
        style: `--accent:${d.color}`,
        ...(soon ? {} : { href: href(d.id, "index.html") })
      }, `
        ${d.logo ? `<img class="logo" src="${href(d.logo)}" alt="" loading="lazy">` : `<div class="icon">${d.icon}</div>`}
        <h2>${d.name}</h2>
        <p>${d.description}</p>
        <div class="meta">${soon ? '<span class="badge">Sắp có</span>' : `${d.lessons.length} chuyên đề`}</div>`);
      grid.append(card);
    }
  }

  // ---------- Trang môn ----------
  if (page === "domain" && domain) {
    document.getElementById("hero").innerHTML =
      (domain.logo ? `<img class="hero-logo" src="${href(domain.logo)}" alt="">` : `<div class="hero-icon">${domain.icon}</div>`) + `<h1>${domain.name}</h1><p>${domain.description}</p>`;
    const list = document.getElementById("lessons");
    let lastGroup = null;
    domain.lessons.forEach((l, i) => {
      if (l.group && l.group !== lastGroup) {
        list.append(el("h3", { class: "group-title" }, l.group));
        lastGroup = l.group;
      }
      const p = store.get(progressKey(domain.id, l.id), null);
      const pct = p && p.total ? Math.round((p.done / p.total) * 100) : 0;
      list.append(el("a", { class: "card lesson-card", href: `${l.id}.html` }, `
        <div class="num">${String(i + 1).padStart(2, "0")}</div>
        <div class="lesson-body">
          <h2>${l.title}</h2>
          <p>${l.summary}</p>
          <div class="meta">
            <span>${l.level}</span>
            ${(l.tags || []).map(t => `<span class="tag">${t}</span>`).join("")}
          </div>
          ${p ? `<div class="bar small"><span style="width:${pct}%"></span></div><div class="bar-label">${p.done}/${p.total} mục đã xong</div>` : ""}
        </div>`));
    });
    if (!domain.lessons.length) list.append(el("p", { class: "empty" }, "Chưa có bài nào."));
    if (domain.links && domain.links.length) {
      const box = document.getElementById("links");
      box.innerHTML = `<h3>Tài liệu liên quan</h3><ul>${domain.links
        .map(x => `<li><a href="${x.url}" target="_blank" rel="noopener">${x.title} ↗</a></li>`).join("")}</ul>`;
    }
  }

  // ---------- Trang bài học ----------
  // Bài viết bằng Markdown: <body data-md="ten-file.md"> và <article id="md">.
  // Mỗi tiêu đề "## ..." trong file .md tự có ô "Đã làm" để theo dõi tiến độ.
  async function renderMarkdown() {
    const box = document.getElementById("md");
    try {
      const res = await fetch(body.dataset.md, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      // Công thức: $$...$$ (dòng riêng) và $...$ (trong câu), hiển thị bằng KaTeX.
      // Tách ra trước khi chạy Markdown để Markdown không làm hỏng ký tự \ _ |.
      const math = [];
      let src = await res.text();
      if (window.katex) {
        const keep = display => (m, tex) => { math.push([tex, display]); return `KTXMATH${math.length - 1}KTX`; };
        src = src.replace(/\$\$([\s\S]+?)\$\$/g, keep(true)).replace(/\$([^$\n]+?)\$/g, keep(false));
      }
      let html = window.marked.parse(src, { breaks: true });
      html = html.replace(/KTXMATH(\d+)KTX/g, (m, i) => {
        const [tex, display] = math[+i];
        try { return window.katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
        catch { return tex; }
      });
      box.innerHTML = html;
    } catch (e) {
      box.innerHTML = `<p class="empty">Không tải được nội dung bài (${e.message}).</p>`;
      return;
    }
    // Ảnh → figure có chú thích lấy từ alt
    box.querySelectorAll("p > img:only-child").forEach(img => {
      const fig = el("figure", { class: "md-fig" });
      img.loading = "lazy";
      fig.append(img.cloneNode(true), el("figcaption", {}, img.alt));
      img.parentElement.replaceWith(fig);
    });
    // Ô "Đã làm" cho từng tiêu đề cấp 2
    box.querySelectorAll("h2").forEach((h, i) => {
      const wrap = el("div", { class: "q-head" });
      h.replaceWith(wrap);
      wrap.append(h, el("label", { class: "done-flag" }, `<input type="checkbox" data-track="muc-${i + 1}"> Đã làm`));
    });
    box.querySelectorAll("table").forEach(t => {
      const w = el("div", { class: "table-wrap" });
      t.replaceWith(w); w.append(t);
    });
  }

  async function initLesson() {
    if (body.dataset.md && window.marked) await renderMarkdown();
    {
    document.title = `${lesson.title} · ${domain.name} · ${C.title}`;
    const head = document.getElementById("lesson-head");
    if (head) head.innerHTML = `
      <div class="meta"><span>${domain.icon} ${domain.name}</span><span>${lesson.level}</span></div>
      <h1>${lesson.title}</h1><p class="lead">${lesson.summary}</p>`;

    // Checklist: mọi checkbox có data-track được lưu lại và tính vào tiến độ.
    const boxes = [...document.querySelectorAll("input[type=checkbox][data-track]")];
    const keyOf = b => `study-lab:${domain.id}/${lesson.id}:${b.dataset.track}`;
    let progress = null;
    if (boxes.length) {
      progress = el("div", { class: "progress" }, `
        <div class="bar"><span></span></div>
        <div class="progress-row"><span class="label"></span>
        <button type="button" class="link-btn">Làm lại từ đầu</button></div>`);
      head ? head.after(progress) : body.querySelector("main").prepend(progress);
      progress.querySelector("button").onclick = () => {
        if (!confirm("Bỏ đánh dấu tất cả mục trong bài này?")) return;
        boxes.forEach(b => { b.checked = false; store.del(keyOf(b)); });
        update();
      };
    }
    function update() {
      const done = boxes.filter(b => b.checked).length;
      boxes.forEach(b => b.closest("li, label")?.classList.toggle("done", b.checked));
      if (!progress) return;
      progress.querySelector(".bar span").style.width = `${(done / boxes.length) * 100}%`;
      progress.querySelector(".label").textContent = `${done}/${boxes.length} mục đã xong`;
      store.set(progressKey(domain.id, lesson.id), { done, total: boxes.length });
    }
    boxes.forEach(b => {
      b.checked = store.get(keyOf(b), false);
      b.addEventListener("change", () => { store.set(keyOf(b), b.checked); update(); });
    });
    update();

    // Bài trước / bài sau trong cùng môn
    const i = domain.lessons.indexOf(lesson);
    const prev = domain.lessons[i - 1], next = domain.lessons[i + 1];
    body.querySelector("main").append(el("nav", { class: "pager" }, `
      ${prev ? `<a href="${prev.id}.html">← ${prev.title}</a>` : `<a href="index.html">← Về ${domain.name}</a>`}
      ${next ? `<a href="${next.id}.html" class="next">${next.title} →</a>` : ""}`));
  }
  }
  if (page === "lesson" && domain && lesson) initLesson();
})();
