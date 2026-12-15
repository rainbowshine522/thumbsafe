(function () {
  "use strict";

  const COMPETITORS = [
    {
      title: "I Built a 100% Local AI Workflow on a $400 Mini PC",
      channel: "BuildLab Daily",
      views: "418K views · 2 days ago",
      duration: "14:22",
      bg: ["#0f172a", "#1d4ed8"],
      badge: "LOCAL AI",
      big: "$400 MINI PC",
      sub: "ZERO CLOUD BILLS",
      avatar: "BL",
      avatarColor: "#2563eb"
    },
    {
      title: "Stop Making These 5 Thumbnail Mistakes (Real CTR Data)",
      channel: "Creator Signals",
      views: "192K views · 5 days ago",
      duration: "09:47",
      bg: ["#1c1917", "#b91c1c"],
      badge: "CTR AUDIT",
      big: "5 MISTAKES",
      sub: "2.1% -> 8.9% CTR",
      avatar: "CS",
      avatarColor: "#dc2626"
    },
    {
      title: "Minimal Desk Setup Tour 2026 — Quiet, Fast & Cable-Free",
      channel: "Studio North",
      views: "89K views · 1 week ago",
      duration: "11:05",
      bg: ["#134e4a", "#0f766e"],
      badge: "DESK TOUR",
      big: "CLEAN DESK",
      sub: "ZERO CLUTTER",
      avatar: "SN",
      avatarColor: "#0d9488"
    },
    {
      title: "How One 3-Second Hook Doubled Our Short-Form Retention",
      channel: "EditCraft",
      views: "640K views · 3 weeks ago",
      duration: "08:19",
      bg: ["#3b0764", "#7e22ce"],
      badge: "RETENTION",
      big: "3-SEC HOOK",
      sub: "78% STAYED",
      avatar: "EC",
      avatarColor: "#7c3aed"
    },
    {
      title: "Why Your Dark-Mode Thumbnails Disappear on Mobile Feeds",
      channel: "Pixel & Click",
      views: "127K views · 4 days ago",
      duration: "16:34",
      bg: ["#1e293b", "#475569"],
      badge: "CONTRAST",
      big: "DARK MODE",
      sub: "FIX VISIBILITY",
      avatar: "PC",
      avatarColor: "#475569"
    }
  ];

  const state = {
    lang: "en",
    pageTheme: "light",
    mode: document.body.dataset.defaultMode || "youtube", // youtube | safezone | x
    szPlatform: document.body.dataset.defaultSz || "tiktok", // tiktok | shorts | reels
    ytDevice: "desktop", // desktop | mobile
    ytFeedTheme: "light", // light | dark
    xTheme: "dark", // light | dark
    xRatio: "16-9", // 16-9 | 4-5
    showDanger: true,
    overlayOpacity: 0.9,
    title: "I Tested 7 Creator Thumbnails in Dark Mode — Here's What Won",
    channel: "Alex Mercer Studio",
    duration: "12:48",
    views: "128K views · 4 hours ago",
    userImg16x9: null,
    userImg9x16: null,
    userImgEl16x9: null,
    userImgEl9x16: null
  };

  function makeSampleCanvas(w, h, opts) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, opts.bg[0]);
    g.addColorStop(1, opts.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle geometric accent
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.22, Math.min(w, h) * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w * 0.14, h * 0.85, Math.min(w, h) * 0.24, 0, Math.PI * 2);
    ctx.fill();

    // Badge
    const padX = Math.round(w * 0.06);
    ctx.fillStyle = "#facc15";
    const bh = Math.round(Math.min(w, h) * 0.09);
    const bw = Math.round(w * 0.34);
    ctx.fillRect(padX, Math.round(h * 0.12), bw, bh);
    ctx.fillStyle = "#0f172a";
    ctx.font = `800 ${Math.round(bh * 0.54)}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillText(opts.badge, padX + 16, Math.round(h * 0.12 + bh / 2));

    // Big headline
    ctx.fillStyle = "#ffffff";
    const bigSize = Math.round(Math.min(w, h) * (w > h ? 0.16 : 0.115));
    ctx.font = `900 ${bigSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillText(opts.big, padX, Math.round(h * (w > h ? 0.48 : 0.44)));

    if (opts.big2) {
      ctx.fillStyle = "#fde047";
      ctx.fillText(opts.big2, padX, Math.round(h * (w > h ? 0.68 : 0.56)));
    }

    // Sub caption
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = `700 ${Math.round(bigSize * 0.42)}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillText(opts.sub, padX, Math.round(h * (w > h ? 0.84 : 0.67)));

    return c.toDataURL("image/png");
  }

  function initSamples() {
    state.userImg16x9 = makeSampleCanvas(1280, 720, {
      bg: ["#111827", "#dc2626"],
      badge: "BEFORE vs AFTER",
      big: "3X HIGHER",
      big2: "THUMBNAIL CTR",
      sub: "TEST LIGHT + DARK MODE BEFORE PUBLISHING"
    });
    state.userImg9x16 = makeSampleCanvas(720, 1280, {
      bg: ["#0f172a", "#0d9488"],
      badge: "9:16 HOOK CHECK",
      big: "IS YOUR",
      big2: "CAPTION BLOCKED?",
      sub: "KEEP SUBTITLES INSIDE THE GREEN SAFE BOX"
    });
    loadImgObj(state.userImg16x9, (img) => { state.userImgEl16x9 = img; });
    loadImgObj(state.userImg9x16, (img) => { state.userImgEl9x16 = img; });
  }

  function loadImgObj(src, cb) {
    const img = new Image();
    img.onload = () => cb(img);
    img.src = src;
  }

  function t(key) {
    const dict = (window.THUMBSAFE_I18N && window.THUMBSAFE_I18N[state.lang]) || window.THUMBSAFE_I18N.en;
    return dict[key] || window.THUMBSAFE_I18N.en[key] || key;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    const exportBtn = document.getElementById("btn-export");
    if (exportBtn) {
      exportBtn.textContent = state.mode === "safezone" ? t("btn_export_sz") : t("btn_export");
    }
  }

  function renderAudit() {
    const box = document.getElementById("audit-box");
    if (!box) return;
    const len = state.title.trim().length;
    const titleOk = len > 0 && len <= 60;
    box.innerHTML = `
      <div class="audit-item">
        <span class="${titleOk ? "badge-ok" : "badge-warn"}">${titleOk ? "OK" : "WARN"}</span>
        <span>${titleOk ? t("audit_ok_title") : t("audit_warn_title")} (${len} chars)</span>
      </div>
      <div class="audit-item">
        <span class="badge-ok">CHECK</span>
        <span>${t("audit_ok_badge")}</span>
      </div>
      <div class="audit-item">
        <span class="badge-ok">LOCAL</span>
        <span>${t("audit_ok_privacy")}</span>
      </div>
    `;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStage() {
    const stage = document.getElementById("stage-mount");
    if (!stage) return;

    // Update mode tabs
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
    const exportBtn = document.getElementById("btn-export");
    if (exportBtn) {
      exportBtn.textContent = state.mode === "safezone" ? t("btn_export_sz") : t("btn_export");
    }

    if (state.mode === "youtube") {
      const cards = [
        {
          isUser: true,
          img: state.userImg16x9,
          title: state.title,
          channel: state.channel,
          views: state.views,
          duration: state.duration,
          avatar: (state.channel || "TS").slice(0, 2).toUpperCase(),
          avatarColor: "#ef4444"
        },
        ...COMPETITORS.map((c) => ({
          isUser: false,
          img: makeSampleCanvas(640, 360, c),
          title: c.title,
          channel: c.channel,
          views: c.views,
          duration: c.duration,
          avatar: c.avatar,
          avatarColor: c.avatarColor
        }))
      ];

      stage.innerHTML = `
        <div class="stage-toolbar">
          <div class="stage-toolbar-group">
            <div class="pill-switch">
              <button type="button" data-act="yt-device" data-val="desktop" class="${state.ytDevice === "desktop" ? "active" : ""}">${t("stage_desktop")}</button>
              <button type="button" data-act="yt-device" data-val="mobile" class="${state.ytDevice === "mobile" ? "active" : ""}">${t("stage_mobile")}</button>
            </div>
            <div class="pill-switch">
              <button type="button" data-act="yt-theme" data-val="light" class="${state.ytFeedTheme === "light" ? "active" : ""}">${t("stage_light")}</button>
              <button type="button" data-act="yt-theme" data-val="dark" class="${state.ytFeedTheme === "dark" ? "active" : ""}">${t("stage_dark")}</button>
            </div>
          </div>
          <div class="stage-toolbar-group">
            <button type="button" class="btn-chip" data-act="toggle-danger">
              ${state.showDanger ? t("stage_danger_off") : t("stage_danger_on")}
            </button>
          </div>
        </div>
        <div class="yt-canvas theme-${state.ytFeedTheme} device-${state.ytDevice}">
          <div class="yt-topbar">
            <div class="yt-logo"><span class="yt-play-icon">▶</span><span>YouTube Feed Preview</span></div>
            <div class="yt-chips">
              <span class="yt-chip active">All</span>
              <span class="yt-chip">Creator Tools</span>
              <span class="yt-chip">Tech</span>
              <span class="yt-chip">Recently uploaded</span>
            </div>
          </div>
          <div class="yt-grid">
            ${cards.map((card) => `
              <article class="yt-card ${card.isUser ? "is-user" : ""}">
                <div class="yt-thumb-wrap">
                  <img src="${card.img}" alt="${escapeHtml(card.title)}">
                  ${card.isUser ? `<span class="yt-user-tag">YOUR THUMBNAIL</span>` : ""}
                  <span class="yt-duration">${escapeHtml(card.duration)}</span>
                  ${card.isUser && state.showDanger ? `<div class="yt-danger-box" title="Duration badge clash zone"></div>` : ""}
                </div>
                <div class="yt-meta">
                  <div class="yt-avatar" style="background:${card.avatarColor}">${escapeHtml(card.avatar)}</div>
                  <div class="yt-text">
                    <h3 class="yt-title">${escapeHtml(card.title)}</h3>
                    <div class="yt-sub">${escapeHtml(card.channel)} ✓<br>${escapeHtml(card.views)}</div>
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      `;
    } else if (state.mode === "safezone") {
      const platMeta = {
        tiktok: { label: "TikTok 9:16", top: "Following  |  For You", handle: "@" + (state.channel || "creator").toLowerCase().replace(/\s+/g, ""), audio: "♪ Original Sound — Creator Studio" },
        shorts: { label: "YouTube Shorts", top: "Shorts", handle: "@" + (state.channel || "creator").toLowerCase().replace(/\s+/g, ""), audio: "♫ Shorts Audio Track" },
        reels: { label: "Instagram Reels", top: "Reels", handle: (state.channel || "creator").toLowerCase().replace(/\s+/g, "_"), audio: "♫ Original Audio" }
      }[state.szPlatform];

      stage.innerHTML = `
        <div class="stage-toolbar">
          <div class="stage-toolbar-group">
            <div class="pill-switch">
              <button type="button" data-act="sz-plat" data-val="tiktok" class="${state.szPlatform === "tiktok" ? "active" : ""}">TikTok</button>
              <button type="button" data-act="sz-plat" data-val="shorts" class="${state.szPlatform === "shorts" ? "active" : ""}">YouTube Shorts</button>
              <button type="button" data-act="sz-plat" data-val="reels" class="${state.szPlatform === "reels" ? "active" : ""}">IG Reels</button>
            </div>
          </div>
          <div class="stage-toolbar-group">
            <button type="button" class="btn-chip" data-act="toggle-danger">
              ${state.showDanger ? t("stage_danger_off") : t("stage_danger_on")}
            </button>
          </div>
        </div>
        <div class="vertical-stage">
          <div class="phone-frame" id="phone-frame">
            <img class="phone-media" src="${state.userImg9x16}" alt="9:16 frame preview">
            <div class="sz-overlay" style="opacity:${state.showDanger ? state.overlayOpacity : 0}">
              <div class="sz-zone sz-top">TOP UI DANGER (11%) · ${escapeHtml(platMeta.top)}</div>
              <div class="sz-zone sz-right">RIGHT<br>BUTTONS<br>(20%)</div>
              <div class="sz-zone sz-bottom">BOTTOM CAPTION & AUDIO DANGER (22%)</div>
              <div class="sz-safe-outline"><span class="sz-safe-badge">SAFE ZONE · ${escapeHtml(platMeta.label)}</span></div>
            </div>
            <div class="sz-ui-icons">
              <div class="sz-ui-circle">♥</div><span>24.8K</span>
              <div class="sz-ui-circle">💬</div><span>412</span>
              <div class="sz-ui-circle">★</div><span>3.1K</span>
              <div class="sz-ui-circle">↗</div><span>890</span>
            </div>
            <div class="sz-ui-caption">
              <strong>${escapeHtml(platMeta.handle)}</strong>
              <div>${escapeHtml(state.title.slice(0, 74))}</div>
              <div style="opacity:0.85;margin-top:4px;font-size:11px">${escapeHtml(platMeta.audio)}</div>
            </div>
          </div>
          <div class="sz-legend">
            <h3>${t("sz_heading")}</h3>
            <ul>
              <li>${t("sz_tip_1")}</li>
              <li>${t("sz_tip_2")}</li>
              <li>${t("sz_tip_3")}</li>
              <li>${t("sz_tip_4")}</li>
            </ul>
          </div>
        </div>
      `;
    } else {
      const handle = "@" + (state.channel || "creator").toLowerCase().replace(/[^a-z0-9_]/g, "");
      const imgSrc = state.xRatio === "4-5" ? state.userImg9x16 : state.userImg16x9;
      stage.innerHTML = `
        <div class="stage-toolbar">
          <div class="stage-toolbar-group">
            <div class="pill-switch">
              <button type="button" data-act="x-ratio" data-val="16-9" class="${state.xRatio === "16-9" ? "active" : ""}">16:9 Wide</button>
              <button type="button" data-act="x-ratio" data-val="4-5" class="${state.xRatio === "4-5" ? "active" : ""}">4:5 Portrait</button>
            </div>
            <div class="pill-switch">
              <button type="button" data-act="x-theme" data-val="light" class="${state.xTheme === "light" ? "active" : ""}">${t("stage_light")}</button>
              <button type="button" data-act="x-theme" data-val="dark" class="${state.xTheme === "dark" ? "active" : ""}">${t("stage_dark")}</button>
            </div>
          </div>
        </div>
        <div class="x-stage">
          <article class="x-card theme-${state.xTheme}">
            <div class="x-head">
              <div class="yt-avatar" style="background:#ef4444">${escapeHtml((state.channel || "TS").slice(0, 2).toUpperCase())}</div>
              <div>
                <div style="font-weight:800;font-size:14.5px">${escapeHtml(state.channel)}</div>
                <div class="x-handle">${escapeHtml(handle)} · 2m</div>
              </div>
            </div>
            <p class="x-body">${escapeHtml(state.title)}</p>
            <div class="x-media-wrap ratio-${state.xRatio}">
              <img src="${imgSrc}" alt="X timeline preview">
            </div>
            <div class="x-actions">
              <span>💬 42</span>
              <span>↻ 118</span>
              <span>♡ 1.4K</span>
              <span>▤ 39.2K</span>
              <span>↗ Share</span>
            </div>
          </article>
        </div>
      `;
    }

    renderAudit();
  }

  function exportComparisonPng() {
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");

    if (state.mode === "safezone") {
      c.width = 1080;
      c.height = 1920;
      ctx.fillStyle = "#0b0d12";
      ctx.fillRect(0, 0, c.width, c.height);
      if (state.userImgEl9x16) {
        drawCover(ctx, state.userImgEl9x16, 0, 0, c.width, c.height);
      }
      // Danger zones
      ctx.fillStyle = "rgba(239, 68, 68, 0.34)";
      ctx.fillRect(0, 0, c.width, c.height * 0.11);
      ctx.fillRect(c.width * 0.80, c.height * 0.43, c.width * 0.20, c.height * 0.39);
      ctx.fillRect(0, c.height * 0.78, c.width, c.height * 0.22);
      // Green safe outline
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 6;
      ctx.strokeRect(c.width * 0.04, c.height * 0.12, c.width * 0.75, c.height * 0.65);
      // Watermark
      ctx.fillStyle = "rgba(15,23,42,0.84)";
      ctx.fillRect(36, 36, 410, 56);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 26px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("Checked with ThumbSafe.app", 56, 73);
      triggerDownload(c, `thumbsafe-${state.szPlatform}-safezone.png`);
      return;
    }

    // HD Light vs Dark YouTube/X comparison card (1600x920)
    c.width = 1600;
    c.height = 920;
    // Left half Light, Right half Dark
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 800, 920);
    ctx.fillStyle = "#0f0f0f";
    ctx.fillRect(800, 0, 800, 920);

    const drawSide = (offsetX, dark) => {
      const fg = dark ? "#f1f5f9" : "#0f172a";
      const sub = dark ? "#94a3b8" : "#475569";
      ctx.fillStyle = fg;
      ctx.font = "800 28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(dark ? "DARK MODE PREVIEW" : "LIGHT MODE PREVIEW", offsetX + 48, 68);

      const tx = offsetX + 48;
      const ty = 110;
      const tw = 704;
      const th = 396;
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(tx, ty, tw, th);
      if (state.userImgEl16x9) {
        drawCover(ctx, state.userImgEl16x9, tx, ty, tw, th);
      }
      // Duration badge
      ctx.fillStyle = "rgba(0,0,0,0.86)";
      ctx.fillRect(tx + tw - 102, ty + th - 44, 88, 32);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 20px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(state.duration, tx + tw - 88, ty + th - 21);

      // Title & meta
      ctx.fillStyle = fg;
      ctx.font = "700 28px -apple-system, BlinkMacSystemFont, sans-serif";
      wrapCanvasText(ctx, state.title, tx, ty + th + 48, tw, 38, 2);
      ctx.fillStyle = sub;
      ctx.font = "500 22px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(`${state.channel}  ·  ${state.views}`, tx, ty + th + 136);
    };

    drawSide(0, false);
    drawSide(800, true);

    // Subtle footer watermark
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(0, 848, 1600, 72);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("ThumbSafe · 100% Local Browser Preview · Light vs Dark Mode Audit", 48, 892);

    triggerDownload(c, "thumbsafe-light-dark-compare.png");
  }

  function drawCover(ctx, img, x, y, w, h) {
    const scale = Math.max(w / img.width, h / img.height);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (img.width - sw) / 2;
    const sy = (img.height - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText(line + "…", x, y);
          return;
        }
        ctx.fillText(line, x, y);
        line = words[i];
        y += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, y);
  }

  function triggerDownload(canvas, filename) {
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target.result || "");
      loadImgObj(dataUrl, (img) => {
        if (state.mode === "safezone" || img.height > img.width) {
          state.userImg9x16 = dataUrl;
          state.userImgEl9x16 = img;
        } else {
          state.userImg16x9 = dataUrl;
          state.userImgEl16x9 = img;
        }
        renderStage();
      });
    };
    reader.readAsDataURL(file);
  }

  function bindEvents() {
    const langSel = document.getElementById("lang-select");
    if (langSel) {
      langSel.addEventListener("change", () => {
        state.lang = langSel.value;
        applyI18n();
        renderStage();
      });
    }

    const themeBtn = document.getElementById("page-theme-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.pageTheme = state.pageTheme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", state.pageTheme);
        state.ytFeedTheme = state.pageTheme;
        state.xTheme = state.pageTheme;
        themeBtn.textContent = state.pageTheme === "dark" ? "☀ Light" : "☾ Dark";
        renderStage();
      });
    }

    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        renderStage();
      });
    });

    const dropzone = document.getElementById("dropzone");
    const fileInput = document.getElementById("file-input");
    if (dropzone && fileInput) {
      dropzone.addEventListener("click", () => fileInput.click());
      dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      });
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
      });
    }

    const bindInput = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.value = state[key];
      el.addEventListener("input", () => {
        state[key] = el.value;
        renderStage();
      });
    };
    bindInput("inp-title", "title");
    bindInput("inp-channel", "channel");
    bindInput("inp-duration", "duration");
    bindInput("inp-views", "views");

    const opSlider = document.getElementById("inp-opacity");
    if (opSlider) {
      opSlider.addEventListener("input", () => {
        state.overlayOpacity = parseFloat(opSlider.value) || 0.9;
        renderStage();
      });
    }

    const sampleYt = document.getElementById("btn-sample-yt");
    if (sampleYt) {
      sampleYt.addEventListener("click", () => {
        state.mode = "youtube";
        initSamples();
        renderStage();
      });
    }
    const sampleV = document.getElementById("btn-sample-v");
    if (sampleV) {
      sampleV.addEventListener("click", () => {
        state.mode = "safezone";
        initSamples();
        renderStage();
      });
    }

    const exportBtn = document.getElementById("btn-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", exportComparisonPng);
    }

    // Delegated stage toolbar actions
    const stage = document.getElementById("stage-mount");
    if (stage) {
      stage.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-act]");
        if (!btn) return;
        const act = btn.dataset.act;
        const val = btn.dataset.val;
        if (act === "yt-device") state.ytDevice = val;
        else if (act === "yt-theme") state.ytFeedTheme = val;
        else if (act === "sz-plat") state.szPlatform = val;
        else if (act === "x-ratio") state.xRatio = val;
        else if (act === "x-theme") state.xTheme = val;
        else if (act === "toggle-danger") state.showDanger = !state.showDanger;
        renderStage();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("stage-mount")) {
      // Legal/static page: still apply i18n & theme toggle
      const langSel = document.getElementById("lang-select");
      if (langSel) {
        langSel.addEventListener("change", () => { state.lang = langSel.value; applyI18n(); });
      }
      const themeBtn = document.getElementById("page-theme-btn");
      if (themeBtn) {
        themeBtn.addEventListener("click", () => {
          state.pageTheme = state.pageTheme === "light" ? "dark" : "light";
          document.documentElement.setAttribute("data-theme", state.pageTheme);
          themeBtn.textContent = state.pageTheme === "dark" ? "☀ Light" : "☾ Dark";
        });
      }
      applyI18n();
      return;
    }
    initSamples();
    bindEvents();
    applyI18n();
    renderStage();
  });
})();
