const COMPANIES = [
  { id: "apple", name: "苹果 Apple", short: "苹果", query: "Apple iPhone OR Vision Pro OR Apple Intelligence", tagline: "封闭生态的终端、服务与空间计算防线", hardware: 72, services: 28, moat: [96, 88, 86, 94, 92], baseHeat: 86, icon: "apple", notes: ["高端用户保有量与服务订阅仍是核心护城河。", "端侧 AI 与跨应用意图执行会重塑 iOS 分发入口。", "监管开放应用商店与支付后，服务利润率存在结构性压力。"] },
  { id: "huawei", name: "华为 Huawei", short: "华为", query: "Huawei HarmonyOS Mate Pura NearLink smart car", tagline: "全场景鸿蒙生态与车手家协同", hardware: 80, services: 20, moat: [88, 76, 82, 91, 78], baseHeat: 82, icon: "flower", notes: ["HarmonyOS NEXT 使底层生态独立性继续增强。", "车手互联正在把终端门店流量转化为出行场景资产。", "海外消费电子业务仍受外部环境制约。"] },
  { id: "google", name: "谷歌 Google", short: "谷歌", query: "Google Android Gemini Pixel XR smart home", tagline: "AI 原生 Android 与开放联盟", hardware: 42, services: 58, moat: [90, 94, 89, 78, 95], baseHeat: 84, icon: "search", notes: ["Gemini 与 Android 的系统级融合是未来主线。", "Pixel 继续承担 AI 功能标杆角色。", "搜索与广告业务需要防御应用内 AI 助手分流。"] },
  { id: "xiaomi", name: "小米 Xiaomi", short: "小米", query: "Xiaomi HyperOS EV SU7 SU8 IoT smartphone", tagline: "人车家全生态闭环与规模效率", hardware: 85, services: 15, moat: [87, 70, 78, 89, 74], baseHeat: 80, icon: "boxes", notes: ["手机、IoT、汽车形成更宽的用户触点。", "HyperOS 的跨端一致性决定高端化叙事能否延续。", "汽车交付节奏会显著影响品牌热度。"] },
  { id: "microsoft", name: "微软 Microsoft", short: "微软", query: "Microsoft Copilot Windows Surface Xbox AI PC", tagline: "Copilot 驱动的生产力与 PC 标准重塑", hardware: 25, services: 75, moat: [76, 96, 91, 80, 88], baseHeat: 78, icon: "panel-top", notes: ["Copilot+ PC 正在重新定义 Windows 阵营硬件门槛。", "Microsoft 365 AI 增值提升订阅 ARPU。", "Xbox 继续从硬件周期转向跨平台内容分发。"] },
  { id: "amazon", name: "亚马逊 Amazon", short: "亚马逊", query: "Amazon Alexa Echo Ring smart home Matter AI", tagline: "家庭入口、Prime 与 Alexa 再智能化", hardware: 45, services: 55, moat: [82, 92, 72, 68, 76], baseHeat: 70, icon: "package", notes: ["智能音箱保有量仍强，但移动端短板明显。", "Alexa 生成式升级决定家庭入口防守质量。", "硬件更像 Prime、电商与广告数据的入口。"] },
  { id: "samsung", name: "三星 Samsung", short: "三星", query: "Samsung Galaxy AI foldable OLED smart ring Android", tagline: "垂直整合硬件与 Galaxy AI", hardware: 95, services: 5, moat: [95, 74, 83, 81, 84], baseHeat: 83, icon: "orbit", notes: ["半导体、屏幕与存储供应链优势仍突出。", "Galaxy AI 主要服务于旗舰硬件溢价。", "折叠屏、戒指与健康穿戴会继续拓展形态边界。"] }
];

const RADAR = [
  { title: "操作系统级 AI Agent", category: "ai", stage: "爆发期", leaders: "苹果、谷歌、小米、微软", insight: "自然语言直接调度系统能力和 App 接口，正在改变应用入口与流量分配。" },
  { title: "全天候轻量 AI 眼镜", category: "hardware", stage: "早期采纳", leaders: "Meta、华为、亚马逊", insight: "摄像头、语音和多模态识别先于沉浸式显示落地，成为手机之外的第一视角入口。" },
  { title: "端侧高能效推理芯片", category: "hardware", stage: "成熟期", leaders: "苹果、高通、三星", insight: "NPU 能效提升让隐私、延迟和推理成本成为终端差异化因素。" },
  { title: "NearLink / 星闪规模商用", category: "connect", stage: "爆发期", leaders: "华为及生态联盟", insight: "低延迟、抗干扰和多设备并发能力强化近场互联体验，尤其适配车机与家居。" },
  { title: "Matter 复杂家居场景", category: "connect", stage: "早期采纳", leaders: "谷歌、亚马逊、苹果", insight: "统一协议进入能源管理和复杂设备控制后，私有体验层会再次成为竞争焦点。" },
  { title: "AI PC 本地记忆层", category: "ai", stage: "试点期", leaders: "微软、联想、惠普", insight: "本地索引、屏幕理解和跨应用上下文会让 PC 从应用容器变成工作流代理。" }
];

const THEME_KEYWORDS = {
  AI: ["ai", "artificial intelligence", "gemini", "copilot", "agent", "model", "alexa", "intelligence"],
  XR: ["xr", "vision pro", "headset", "glasses", "spatial"],
  汽车: ["ev", "car", "vehicle", "automotive", "su7", "su8"],
  家居: ["smart home", "matter", "alexa", "echo", "iot"],
  芯片: ["chip", "semiconductor", "npu", "processor", "silicon"],
  监管: ["regulation", "antitrust", "dma", "privacy", "commission"]
};

const state = {
  selectedCompany: "apple",
  articles: [],
  companyStats: {},
  chartsReady: false,
  activeRadar: "all"
};

document.addEventListener("DOMContentLoaded", async () => {
  bindEvents();
  applyTheme();
  renderStaticShell();
  await updateData(false);
  lucide.createIcons();
});

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
  document.getElementById("refreshBtn").addEventListener("click", () => updateData(true));
  document.getElementById("themeBtn").addEventListener("click", toggleTheme);
  document.getElementById("companySearch").addEventListener("input", renderCompanyList);
  document.getElementById("newsSearch").addEventListener("input", renderNewsFeed);
  document.querySelectorAll("#radarFilters button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeRadar = button.dataset.filter;
      document.querySelectorAll("#radarFilters button").forEach((item) => item.classList.toggle("active", item === button));
      renderRadar();
    });
  });
}

function showView(view) {
  document.querySelectorAll(".nav-btn").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  document.querySelectorAll(".view-panel").forEach((panel) => panel.classList.toggle("active", panel.id === view));
  if (view === "comparison" && !state.chartsReady) {
    requestAnimationFrame(initCharts);
  }
}

async function updateData(force) {
  const status = document.getElementById("dataStatus");
  status.textContent = force ? "正在刷新实时数据" : "正在载入今日数据";
  const cacheKey = `hermes-live-${new Date().toISOString().slice(0, 10)}`;
  const cached = readCache(cacheKey);
  if (cached && !force) {
    hydrate(cached, "已载入今日缓存");
    return;
  }

  try {
    const articles = await fetchLiveArticles();
    const payload = buildPayload(articles);
    localStorage.setItem(cacheKey, JSON.stringify(payload));
    hydrate(payload, "已同步近 24 小时公开资讯");
  } catch (error) {
    const payload = buildPayload(buildFallbackArticles());
    hydrate(payload, "实时接口暂不可用，已使用内置基线");
  }
}

function readCache(cacheKey) {
  try {
    const raw = localStorage.getItem(cacheKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function fetchLiveArticles() {
  const batches = await Promise.all(COMPANIES.map(async (company) => {
    const query = encodeURIComponent(company.query);
    const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${query}&mode=artlist&format=json&maxrecords=8&sort=datedesc&timespan=24h`;
    const data = await getJson(url);
    return (data.articles || []).map((article) => normalizeArticle(article, company));
  }));
  return dedupeArticles(batches.flat());
}

async function getJson(url) {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("live data failed");
    return await response.json();
  } catch {
    return getJsonp(url);
  }
}

function getJsonp(url) {
  return new Promise((resolve, reject) => {
    const callback = `hermesGdelt${Date.now()}${Math.random().toString(16).slice(2)}`;
    const script = document.createElement("script");
    const separator = url.includes("?") ? "&" : "?";
    window[callback] = (payload) => {
      delete window[callback];
      script.remove();
      resolve(payload);
    };
    script.onerror = () => {
      delete window[callback];
      script.remove();
      reject(new Error("jsonp failed"));
    };
    script.src = `${url}${separator}callback=${callback}`;
    document.head.appendChild(script);
  });
}

function normalizeArticle(article, company) {
  const published = parseGdeltDate(article.seendate || article.seendate_dt || article.published || article.date);
  return {
    companyId: company.id,
    company: company.short,
    title: article.title || "未命名资讯",
    url: article.url || "#",
    source: article.sourcecountry || article.sourceCountry || article.domain || "Open web",
    domain: article.domain || "",
    published,
    themes: detectThemes(`${article.title || ""} ${article.seendate || ""} ${article.domain || ""}`),
    tone: Number(article.tone || 0)
  };
}

function parseGdeltDate(value) {
  if (!value) return new Date().toISOString();
  if (typeof value === "string" && /^\d{14}$/.test(value)) {
    const iso = `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}T${value.slice(8, 10)}:${value.slice(10, 12)}:${value.slice(12, 14)}Z`;
    return iso;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

function dedupeArticles(articles) {
  const seen = new Set();
  return articles.filter((article) => {
    const key = `${article.title}|${article.domain}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildFallbackArticles() {
  return COMPANIES.flatMap((company, index) => [
    {
      companyId: company.id,
      company: company.short,
      title: `${company.short} 生态焦点：${company.notes[0]}`,
      url: "#",
      source: "Hermes baseline",
      domain: "local",
      published: new Date(Date.now() - index * 3600_000).toISOString(),
      themes: detectThemes(company.query),
      tone: 0
    }
  ]);
}

function buildPayload(articles) {
  const stats = {};
  COMPANIES.forEach((company) => {
    const related = articles.filter((article) => article.companyId === company.id);
    const themeBoost = related.reduce((score, article) => score + article.themes.length * 1.8, 0);
    const heat = clamp(Math.round(company.baseHeat + related.length * 3.2 + themeBoost), 45, 100);
    const momentum = clamp(Math.round(55 + related.length * 4 + averageTone(related) * 3), 30, 100);
    stats[company.id] = { heat, momentum, count: related.length, themes: related.flatMap((item) => item.themes) };
  });
  return {
    articles,
    companyStats: stats,
    updatedAt: new Date().toISOString(),
    themes: rankThemes(articles)
  };
}

function hydrate(payload, message) {
  state.articles = payload.articles;
  state.companyStats = payload.companyStats;
  document.getElementById("dataStatus").textContent = message;
  document.getElementById("articleCount").textContent = payload.articles.length;
  document.getElementById("updatedAt").textContent = new Date(payload.updatedAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  document.getElementById("topTheme").textContent = payload.themes[0]?.name || "AI";
  document.getElementById("dailyBrief").textContent = makeDailyBrief(payload);
  renderTopicChips(payload.themes);
  renderSummaryCards(payload.themes);
  renderSignals(payload);
  renderHeatList();
  renderCompanyList();
  renderCompanyDetail();
  renderRadar();
  renderNewsFeed();
  if (state.chartsReady) initCharts();
  lucide.createIcons();
}

function renderStaticShell() {
  document.getElementById("companyCount").textContent = COMPANIES.length;
}

function renderTopicChips(themes) {
  document.getElementById("topicChips").innerHTML = themes.slice(0, 6).map((theme) => (
    `<span class="chip">${theme.name}<span>${theme.count}</span></span>`
  )).join("");
}

function renderSummaryCards(themes) {
  const top = themes[0]?.name || "AI";
  const second = themes[1]?.name || "汽车";
  const third = themes[2]?.name || "家居";
  const cards = [
    { icon: "brain-circuit", title: `${top} 成为今日主轴`, text: `近日报文中 “${top}” 相关信号最集中，系统级能力、端侧推理和服务订阅的联动正在加速。`, tag: "高优先级" },
    { icon: "route", title: `${second} 场景外溢`, text: `消费电子竞争继续向出行、家庭和办公场景扩散，单一硬件发布对生态黏性的解释力下降。`, tag: "结构变化" },
    { icon: "waypoints", title: `${third} 协议重构`, text: `连接协议与跨设备体验成为差异化关键，巨头在开放标准之上继续叠加私有体验层。`, tag: "中期观察" }
  ];
  document.getElementById("summaryCards").innerHTML = cards.map((card) => `
    <article class="summary-card">
      <div class="mb-4 flex items-center justify-between">
        <i data-lucide="${card.icon}" class="text-indigo-600"></i>
        <span class="score-badge">${card.tag}</span>
      </div>
      <h3>${card.title}</h3>
      <p class="mt-3">${card.text}</p>
    </article>
  `).join("");
}

function renderSignals(payload) {
  const topCompanies = [...COMPANIES]
    .sort((a, b) => payload.companyStats[b.id].heat - payload.companyStats[a.id].heat)
    .slice(0, 4);
  document.getElementById("dailySignals").innerHTML = topCompanies.map((company) => {
    const stats = payload.companyStats[company.id];
    const themes = [...new Set(stats.themes)].slice(0, 2).join("、") || "生态";
    return `<div class="signal-row">
      <div class="flex items-center justify-between gap-3">
        <strong>${company.short}</strong>
        <span class="text-xs font-bold text-indigo-600">热度 ${stats.heat}</span>
      </div>
      <p class="mt-1 text-sm text-slate-500">${themes} 相关信号增强，建议关注 ${company.notes[1]}</p>
    </div>`;
  }).join("");
}

function renderHeatList() {
  const rows = [...COMPANIES].sort((a, b) => state.companyStats[b.id].heat - state.companyStats[a.id].heat);
  document.getElementById("heatList").innerHTML = rows.map((company) => {
    const stats = state.companyStats[company.id];
    return `<div class="heat-row">
      <div class="mb-2 flex items-center justify-between gap-3">
        <span class="font-bold">${company.name}</span>
        <span class="text-sm font-bold text-slate-500">${stats.heat}/100</span>
      </div>
      <div class="heat-track"><span style="width:${stats.heat}%"></span></div>
    </div>`;
  }).join("");
}

function renderCompanyList() {
  const query = document.getElementById("companySearch").value.trim().toLowerCase();
  const list = COMPANIES.filter((company) => company.name.toLowerCase().includes(query) || company.tagline.toLowerCase().includes(query));
  document.getElementById("companyList").innerHTML = list.map((company) => {
    const stats = state.companyStats[company.id] || { heat: company.baseHeat };
    return `<button class="company-btn ${company.id === state.selectedCompany ? "active" : ""}" data-company="${company.id}" type="button">
      <span>${company.name}<small class="mt-1 block font-normal">${company.tagline}</small></span>
      <strong>${stats.heat}</strong>
    </button>`;
  }).join("");
  document.querySelectorAll(".company-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCompany = button.dataset.company;
      renderCompanyList();
      renderCompanyDetail();
    });
  });
}

function renderCompanyDetail() {
  const company = COMPANIES.find((item) => item.id === state.selectedCompany) || COMPANIES[0];
  const stats = state.companyStats[company.id] || { heat: company.baseHeat, momentum: 60 };
  const articles = state.articles.filter((article) => article.companyId === company.id).slice(0, 4);
  document.getElementById("companyTagline").textContent = company.tagline;
  document.getElementById("companyName").textContent = company.name;
  document.getElementById("companyHeat").textContent = `热度 ${stats.heat}`;
  document.getElementById("companyMomentum").textContent = `动能 ${stats.momentum}`;
  document.getElementById("companyDetails").innerHTML = [
    ["市场格局", company.notes[0], "trending-up"],
    ["技术与产品", company.notes[1], "cpu"],
    ["商业模式", `硬件/授权约 ${company.hardware}%，服务/生态约 ${company.services}%，短期看点在于高毛利服务转化。`, "badge-dollar-sign"],
    ["未来 6-18 月", company.notes[2], "rocket"]
  ].map(([title, text, icon]) => `<div class="detail-card"><h4><i data-lucide="${icon}" class="mr-1 inline h-4 w-4"></i>${title}</h4><p>${text}</p></div>`).join("");
  document.getElementById("companyNews").innerHTML = (articles.length ? articles : buildFallbackArticles().filter((item) => item.companyId === company.id)).map(newsCard).join("");
  lucide.createIcons();
}

function renderRadar() {
  const filtered = RADAR.filter((item) => state.activeRadar === "all" || item.category === state.activeRadar);
  document.getElementById("radarGrid").innerHTML = filtered.map((item) => `
    <article class="radar-card">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h4>${item.title}</h4>
        <span class="score-badge amber">${item.stage}</span>
      </div>
      <p class="mt-2">${item.insight}</p>
      <p class="mt-3 text-xs font-bold text-indigo-600">主导生态：${item.leaders}</p>
    </article>
  `).join("");
}

function renderNewsFeed() {
  const query = document.getElementById("newsSearch").value.trim().toLowerCase();
  const list = state.articles
    .filter((article) => !query || `${article.title} ${article.company} ${article.themes.join(" ")}`.toLowerCase().includes(query))
    .sort((a, b) => new Date(b.published) - new Date(a.published));
  document.getElementById("newsFeed").innerHTML = (list.length ? list : buildFallbackArticles()).slice(0, 40).map(newsCard).join("");
}

function newsCard(article) {
  const date = new Date(article.published);
  const time = Number.isNaN(date.getTime()) ? "今日" : date.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  const themes = article.themes.length ? article.themes.join(" / ") : "生态";
  const href = article.url === "#" ? "#" : article.url;
  return `<article class="news-card">
    <div class="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
      <span>${article.company}</span><span>${themes}</span><span>${time}</span><span>${article.domain || article.source}</span>
    </div>
    <a href="${href}" target="_blank" rel="noopener noreferrer">${article.title}</a>
  </article>`;
}

function initCharts() {
  state.chartsReady = true;
  const textColor = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
  const revenueCtx = document.getElementById("revenueChart");
  const moatCtx = document.getElementById("moatChart");
  if (window.revenueChart) window.revenueChart.destroy();
  if (window.moatChart) window.moatChart.destroy();

  window.revenueChart = new Chart(revenueCtx, {
    type: "bar",
    data: {
      labels: COMPANIES.map((company) => company.short),
      datasets: [
        { label: "硬件销售与授权", data: COMPANIES.map((company) => company.hardware), backgroundColor: "#64748b", borderRadius: 6 },
        { label: "软件服务与生态", data: COMPANIES.map((company) => company.services), backgroundColor: "#4f46e5", borderRadius: 6 }
      ]
    },
    options: chartOptions(true, textColor)
  });

  window.moatChart = new Chart(moatCtx, {
    type: "radar",
    data: {
      labels: ["终端规模", "云服务", "端侧 AI", "跨端协同", "开发者"],
      datasets: COMPANIES.slice(0, 5).map((company, index) => ({
        label: company.short,
        data: company.moat,
        borderColor: ["#4f46e5", "#10b981", "#f59e0b", "#e11d48", "#0891b2"][index],
        backgroundColor: ["rgba(79,70,229,.08)", "rgba(16,185,129,.08)", "rgba(245,158,11,.08)", "rgba(225,29,72,.08)", "rgba(8,145,178,.08)"][index],
        pointRadius: 2
      }))
    },
    options: chartOptions(false, textColor)
  });
}

function chartOptions(stacked, textColor) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    scales: stacked ? {
      x: { stacked: true, ticks: { color: textColor }, grid: { display: false } },
      y: { stacked: true, min: 0, max: 100, ticks: { color: textColor } }
    } : {
      r: { min: 0, max: 100, ticks: { display: false }, pointLabels: { color: textColor } }
    },
    plugins: { legend: { position: "bottom", labels: { color: textColor, boxWidth: 10 } } }
  };
}

function makeDailyBrief(payload) {
  const themes = payload.themes.slice(0, 3).map((theme) => theme.name).join("、") || "AI、汽车、家居";
  const topCompany = [...COMPANIES].sort((a, b) => payload.companyStats[b.id].heat - payload.companyStats[a.id].heat)[0];
  return `今日监测到 ${payload.articles.length} 条近日报文，主题集中在 ${themes}。${topCompany.short} 当前生态热度最高，建议优先观察其产品、服务和跨端协同信号。`;
}

function detectThemes(text) {
  const lower = text.toLowerCase();
  return Object.entries(THEME_KEYWORDS)
    .filter(([, words]) => words.some((word) => lower.includes(word)))
    .map(([name]) => name);
}

function rankThemes(articles) {
  const counts = {};
  articles.forEach((article) => article.themes.forEach((theme) => counts[theme] = (counts[theme] || 0) + 1));
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .concat(Object.keys(THEME_KEYWORDS).filter((name) => !counts[name]).map((name) => ({ name, count: 0 })));
}

function averageTone(articles) {
  if (!articles.length) return 0;
  return articles.reduce((sum, article) => sum + (article.tone || 0), 0) / articles.length;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function applyTheme() {
  const theme = localStorage.getItem("hermes-theme");
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("hermes-theme", isDark ? "dark" : "light");
  if (state.chartsReady) initCharts();
  lucide.createIcons();
}
