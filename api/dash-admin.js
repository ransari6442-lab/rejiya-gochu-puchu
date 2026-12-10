export default async function handler(req, res) {
  const SB_URL = (process.env.SUPABASE_URL || '').trim();
  const SB_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const MASTER_PASSWORDS = [
    process.env.MASTER_ADMIN_PASSWORD,
    process.env.ADMIN_PASSWORD,
    process.env.DASH_PASSWORD
  ].map(v => String(v || '').trim()).filter(Boolean);

  async function sbFetch(path, options = {}) {
    const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
      ...options,
      headers: {
        'apikey': SB_KEY,
        'Authorization': `Bearer ${SB_KEY}`,
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    const text = await r.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    return { ok: r.ok, status: r.status, data };
  }

  function parseTrackingMeta(raw) {
    if (!raw) return { campaign: 'Direct / Unassigned', ad: 'Direct', source: 'Direct' };
    let str = String(raw).trim();
    try {
      str = decodeURIComponent(str.replace(/\+/g, ' '));
    } catch (e) {
      str = str.replace(/\+/g, ' ');
    }

    let source = 'Direct';
    const match = str.match(/\[(Instagram|Facebook)\]/i);
    if (match) {
      source = match[1].toLowerCase() === 'instagram' ? 'Instagram' : 'Facebook';
      str = str.replace(match[0], '');
    } else if (/\b(ig|instagram)\b/i.test(str)) {
      source = 'Instagram';
    } else if (/\b(fb|facebook)\b/i.test(str)) {
      source = 'Facebook';
    }

    str = str.replace(/\s+/g, ' ').trim();
    if (!str || str.toLowerCase() === 'direct') {
      return { campaign: 'Direct / Organic', ad: 'Direct', source };
    }

    if (str.includes('::')) {
      const [campPart, ...adParts] = str.split('::');
      const campaign = campPart.trim() || 'Direct / Organic';
      const ad = adParts.join('::').trim() || 'Default Ad';
      return { campaign, ad, source };
    }

    // Legacy single-tag entries before Campaign::Ad split
    return { campaign: str, ad: str, source };
  }

  function extractClientPass(p) {
    return String(
      p.dashboard_password ||
      p.password ||
      p.dash_password ||
      p.client_password ||
      p.pass ||
      p.pwd ||
      ''
    ).trim();
  }

  if (req.method === 'POST') {
    const { password, slug } = req.body || {};
    const cleanPass = String(password || '').trim();
    if (!cleanPass) {
      return res.status(400).json({ error: 'Password required' });
    }

    const allPagesRes = await sbFetch('saas_pages?select=*');
    if (!allPagesRes.ok || !Array.isArray(allPagesRes.data)) {
      return res.status(500).json({
        error: 'Supabase Error: ' + (allPagesRes.data?.message || allPagesRes.status)
      });
    }

    const allPages = allPagesRes.data;
    const isMaster = MASTER_PASSWORDS.includes(cleanPass);
    let page = null;
    let availablePages = [];

    if (isMaster) {
      availablePages = allPages.map(p => ({
        slug: p.slug,
        channel_title: p.channel_title || p.slug,
        is_active: p.is_active
      }));
      page = slug ? allPages.find(p => p.slug === slug) : allPages[0];
    } else {
      if (slug) {
        page = allPages.find(p => {
          if (p.slug !== slug) return false;
          const rowValues = Object.values(p).map(v => String(v || '').trim());
          return rowValues.includes(cleanPass);
        });
      }
      if (!page) {
        page = allPages.find(p => {
          const rowValues = Object.values(p).map(v => String(v || '').trim());
          return rowValues.includes(cleanPass);
        });
      }
    }

    if (!page) {
      return res.status(401).json({
        error: allPages.length === 0
          ? 'Database empty: saas_pages has 0 rows'
          : 'Wrong password! Checked ' + allPages.length + ' pages.'
      });
    }

    const [reqRes, clkRes] = await Promise.all([
      sbFetch('saas_requests?select=*&limit=5000'),
      sbFetch('saas_clicks?select=*&limit=5000').catch(() => ({ data: [] }))
    ]);

    const allRows = Array.isArray(reqRes.data) ? reqRes.data : [];
    const allClicks = Array.isArray(clkRes.data) ? clkRes.data : [];
    const targetSlug = String(page.slug || '').trim();

    const rows = allRows.filter(r => {
      const rowSlug = String(r.page_slug || r.slug || '').trim();
      return !rowSlug || rowSlug === targetSlug;
    });

    const clicks = allClicks.filter(c => {
      const clkSlug = String(c.page_slug || c.slug || '').trim();
      return !clkSlug || clkSlug === targetSlug;
    });

    const events = rows.map(r => {
      const ts = r.created_at || r.joined_at || r.timestamp || r.inserted_at || new Date().toISOString();
      const rawName = r.user_full_name || r.full_name || r.name || 'Telegram User';
      const isView = rawName === '__VIEW__' || r.user_username === 'PageView';
      const parsed = parseTrackingMeta(r.ad_name || r.utm_content || r.campaign_name);
      return {
        id: r.id,
        type: isView ? 'view' : 'join',
        campaign_name: parsed.campaign,
        ad_name: parsed.ad,
        source: parsed.source,
        user_telegram_id: r.user_telegram_id || r.telegram_id || r.user_id || '',
        user_full_name: rawName,
        user_username: r.user_username || r.username || 'No Username',
        created_at: ts
      };
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const tapEvents = clicks.map(c => {
      const parsed = parseTrackingMeta(c.ad_name);
      return {
        campaign_name: parsed.campaign,
        ad_name: parsed.ad,
        source: parsed.source,
        created_at: c.created_at || c.timestamp || new Date().toISOString()
      };
    });

    return res.status(200).json({
      ok: true,
      isMaster,
      clientPassword: isMaster ? extractClientPass(page) : undefined,
      availablePages,
      page: {
        slug: page.slug,
        channel_title: page.channel_title,
        dp_url: page.dp_url,
        is_active: page.is_active
      },
      events,
      tapEvents
    });
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Ad Stats & Channel Tracking</title>
  <style>
    :root {
      --bg: #eef1f6;
      --card: #ffffff;
      --card-soft: #f6f8fc;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --royal: #17208a;
      --royal-2: #1f2ba8;
      --indigo: #3b38d0;
      --green: #059669;
      --green-bright: #10b981;
      --red: #e11d48;
      --cyan: #0284c7;
      --purple: #7c3aed;
    }
    body.dark {
      --bg: #0b1120;
      --card: #131c31;
      --card-soft: #19243d;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --border: #24324d;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { background: var(--bg); color: var(--text); min-height: 100vh; padding: 14px; transition: background 0.2s, color 0.2s; }
    .wrap { max-width: 540px; margin: 0 auto; padding-bottom: 40px; }

    .login-card { background: var(--card); border: 1px solid var(--border); border-radius: 22px; padding: 32px 22px; margin-top: 60px; box-shadow: 0 10px 30px rgba(15,23,42,0.06); text-align: center; }
    .login-card h2 { font-size: 21px; font-weight: 800; margin-bottom: 6px; }
    .login-card p { font-size: 13px; color: var(--muted); margin-bottom: 20px; }
    .login-input { width: 100%; padding: 14px 16px; border-radius: 14px; border: 1.5px solid var(--border); background: var(--card-soft); color: var(--text); font-size: 15px; margin-bottom: 14px; outline: none; }
    .login-input:focus { border-color: var(--indigo); }
    .btn-primary { width: 100%; padding: 14px; border: none; border-radius: 14px; background: var(--indigo); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; }
    .err { color: var(--red); font-size: 13px; margin-top: 10px; }

    .top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; }
    .brand-title { font-size: 15px; font-weight: 800; display: flex; align-items: center; gap: 8px; }
    .brand-title img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--indigo); }
    .page-switcher { padding: 6px 10px; border-radius: 10px; border: 1px solid var(--border); background: var(--card); color: var(--text); font-size: 12px; font-weight: 700; }
    .admin-key-bar { background: var(--card); border: 1px dashed var(--indigo); border-radius: 12px; padding: 9px 12px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; }
    .clock-box { margin-bottom: 12px; }
    .clock-time { font-size: 24px; font-weight: 800; letter-spacing: 0.5px; font-variant-numeric: tabular-nums; }
    .clock-tz { font-size: 12px; color: var(--muted); display: flex; align-items: center; gap: 6px; margin-top: 2px; }
    .dot-green { width: 8px; height: 8px; border-radius: 50%; background: var(--green-bright); display: inline-block; }

    .pill-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
    .pill-btn { background: var(--card); border: 1px solid var(--border); color: var(--text); padding: 8px 13px; border-radius: 999px; font-size: 12.5px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; box-shadow: 0 2px 6px rgba(0,0,0,0.03); }
    .pill-btn.active-auto { background: #ecfdf5; border-color: #10b981; color: #065f46; }
    body.dark .pill-btn.active-auto { background: #064e3b; border-color: #10b981; color: #a7f3d0; }

    .live-banner { background: linear-gradient(135deg, var(--royal), var(--royal-2)); color: #fff; border-radius: 18px; padding: 14px 16px; margin-bottom: 14px; box-shadow: 0 8px 20px rgba(23,32,138,0.22); }
    .live-top { display: flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 700; flex-wrap: wrap; }
    .live-badge { background: rgba(16,185,129,0.2); color: #34d399; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; }
    .live-sub { font-size: 12px; opacity: 0.78; margin-top: 5px; }

    .range-tabs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 14px; }
    .range-tab { padding: 8px 14px; border-radius: 999px; border: 1px solid transparent; background: transparent; color: var(--muted); font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .range-tab.active { background: var(--indigo); color: #fff; box-shadow: 0 4px 12px rgba(59,56,208,0.28); }

    .hero-card { background: linear-gradient(145deg, #161f85, #222eb3); color: #fff; border-radius: 22px; padding: 22px 20px; margin-bottom: 14px; box-shadow: 0 12px 28px rgba(23,32,138,0.25); }
    .hero-label { font-size: 11.5px; font-weight: 700; letter-spacing: 1px; opacity: 0.82; text-transform: uppercase; }
    .hero-num { font-size: 44px; font-weight: 900; color: #10b981; line-height: 1.1; margin: 6px 0 4px; }
    .hero-sub { font-size: 13px; opacity: 0.85; margin-bottom: 18px; }
    .hero-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; border-top: 1px solid rgba(255,255,255,0.14); padding-top: 14px; }
    .hero-mini-label { font-size: 11.5px; opacity: 0.78; margin-bottom: 3px; }
    .hero-mini-val { font-size: 18px; font-weight: 800; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px; }
    .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 14px; box-shadow: 0 2px 8px rgba(15,23,42,0.03); position: relative; overflow: hidden; }
    .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3.5px; }
    .top-green::before { background: var(--green-bright); }
    .top-indigo::before { background: var(--indigo); }
    .top-cyan::before { background: var(--cyan); }
    .top-red::before { background: var(--red); }
    .stat-title { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 6px; }
    .stat-val { font-size: 24px; font-weight: 800; }
    .val-green { color: var(--green); }
    .val-indigo { color: var(--indigo); }
    .val-cyan { color: var(--cyan); }
    .val-red { color: var(--red); }
    .stat-foot { font-size: 11.5px; color: var(--muted); margin-top: 4px; }

    .direct-card { background: var(--card); border: 1px solid var(--border); border-left: 4px solid var(--purple); border-radius: 16px; padding: 15px 16px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
    .direct-title { font-size: 15px; font-weight: 800; color: var(--indigo); }
    body.dark .direct-title { color: #a5b4fc; }
    .direct-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .direct-nums { display: flex; gap: 16px; text-align: right; }
    .direct-nums div b { font-size: 20px; display: block; }
    .direct-nums div span { font-size: 10px; font-weight: 700; color: var(--muted); }

    .section-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 18px 16px; margin-bottom: 14px; }
    .sec-head { font-size: 16px; font-weight: 800; margin-bottom: 3px; }
    .sec-sub { font-size: 12px; color: var(--muted); margin-bottom: 14px; }

    .ad-table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .ad-table th { text-align: left; font-size: 10.5px; color: var(--muted); text-transform: uppercase; padding-bottom: 8px; border-bottom: 1px solid var(--border); }
    .ad-table th:not(:first-child), .ad-table td:not(:first-child) { text-align: right; }
    .ad-table td { padding: 10px 0; border-bottom: 1px solid var(--border); font-weight: 600; vertical-align: middle; }
    .ad-table tr:last-child td { border-bottom: none; }
    .badge-join { background: #ecfdf5; color: #059669; padding: 3px 9px; border-radius: 999px; font-weight: 800; font-size: 12px; display: inline-block; }
    .badge-camp { background: #eef2ff; color: #4338ca; padding: 3px 9px; border-radius: 999px; font-weight: 800; font-size: 12px; display: inline-block; }
    body.dark .badge-camp { background: rgba(99,102,241,0.2); color: #a5b4fc; }
    .sub-camp-tag { display: block; font-size: 10.5px; color: var(--muted); font-weight: 500; margin-top: 2px; }

    .left-card { background: var(--card-soft); border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; border-left-width: 4px; }
    .left-green { border-left-color: var(--green-bright); }
    .left-indigo { border-left-color: var(--indigo); }
    .left-slate { border-left-color: #64748b; }
    .left-red { border-left-color: var(--red); }

    .search-box { width: 100%; padding: 11px 14px; border-radius: 12px; border: 1px solid var(--border); background: var(--card-soft); color: var(--text); font-size: 13.5px; margin-bottom: 10px; outline: none; }
    .csv-btn { background: var(--card-soft); border: 1px solid var(--border); color: var(--text); padding: 7px 13px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer; margin-bottom: 14px; display: inline-flex; align-items: center; gap: 6px; }

    .member-row { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px solid var(--border); gap: 8px; }
    .member-row:last-child { border-bottom: none; }
    .m-name { font-size: 13.5px; font-weight: 700; display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
    .m-meta { font-size: 11.5px; color: var(--muted); margin-top: 3px; line-height: 1.4; }
    .copy-mini { background: var(--card-soft); border: 1px solid var(--border); color: var(--indigo); padding: 5px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    body.dark .copy-mini { color: #93c5fd; }

    .src-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 800; }
    .src-ig { background: linear-gradient(45deg, #fdf2f8, #fce7f3); color: #db2777; border: 1px solid #fbcfe8; }
    .src-fb { background: #eff6ff; color: #1877f2; border: 1px solid #bfdbfe; }
    .src-dir { background: var(--card-soft); color: var(--muted); border: 1px solid var(--border); }
    body.dark .src-ig { background: rgba(219,39,119,0.18); color: #f472b6; border-color: rgba(244,114,182,0.3); }
    body.dark .src-fb { background: rgba(24,119,242,0.18); color: #60a5fa; border-color: rgba(96,165,250,0.3); }
  </style>
</head>
<body>
  <div class="wrap">
    <div id="loginBox" class="login-card">
      <h2>📊 Channel Ad Stats</h2>
      <p>Enter your dashboard password to view live verified joins</p>
      <input type="password" id="passInput" class="login-input" placeholder="Enter Dashboard Password" onkeydown="if(event.key==='Enter') doLogin()">
      <button class="btn-primary" onclick="doLogin()">Open Dashboard →</button>
      <div id="loginErr" class="err"></div>
    </div>

    <div id="dashBox" style="display:none;">
      <div class="top-bar">
        <div class="brand-title">
          <img id="chanDp" src="" alt="">
          <span id="chanTitle">Channel</span> · <span style="color:var(--muted);font-weight:600;">Ad stats</span>
        </div>
        <select id="pageSelect" class="page-switcher" style="display:none;" onchange="switchSlug(this.value)"></select>
      </div>

      <div id="adminKeyBar" class="admin-key-bar" style="display:none;">
        <div>🔑 Client Pass: <b id="clientPassLabel">—</b></div>
        <button id="copyClientBtn" class="copy-mini" onclick="copyClientCreds()">Copy Link + Pass</button>
      </div>

      <div class="clock-box">
        <div id="liveClock" class="clock-time">00:00:00</div>
        <div class="clock-tz"><span class="dot-green"></span> Asia/Kolkata · Default</div>
      </div>

      <div class="pill-row">
        <a id="chanLinkBtn" href="#" target="_blank" class="pill-btn">✈️ Channel</a>
        <button class="pill-btn" onclick="manualRefresh()">↻ Refresh</button>
        <button id="autoRefreshBtn" class="pill-btn active-auto" onclick="toggleAutoRefresh()">⚡ Auto-Refresh: ON (60s)</button>
        <button class="pill-btn" onclick="toggleTheme()">🌓 Theme</button>
        <button class="pill-btn" onclick="doLogout()">🚪 Log out</button>
      </div>

      <div class="live-banner">
        <div class="live-top">
          <span class="live-badge"><span class="dot-green"></span> LIVE</span>
          <span><b id="liveTodayJoins">0</b> ad joins today</span>
          <span>•</span>
          <span><b id="liveTodayVisits">0</b> ad visits today</span>
        </div>
        <div id="autoStatusText" class="live-sub">auto-refreshing every 60s</div>
      </div>

      <div class="range-tabs">
        <button class="range-tab active" data-range="today" onclick="setRange('today', this)">Today</button>
        <button class="range-tab" data-range="yesterday" onclick="setRange('yesterday', this)">Yesterday</button>
        <button class="range-tab" data-range="7d" onclick="setRange('7d', this)">7 days</button>
        <button class="range-tab" data-range="30d" onclick="setRange('30d', this)">30 days</button>
      </div>

      <div class="hero-card">
        <div class="hero-label">TOTAL AD JOINS</div>
        <div id="heroAdJoins" class="hero-num">0</div>
        <div class="hero-sub">From your ad campaigns</div>
        <div class="hero-grid">
          <div>
            <div class="hero-mini-label">Page visits</div>
            <div id="heroVisits" class="hero-mini-val">0</div>
          </div>
          <div>
            <div class="hero-mini-label">Join rate</div>
            <div id="heroRate" class="hero-mini-val">—</div>
          </div>
          <div>
            <div class="hero-mini-label">Total joins</div>
            <div id="heroTotalJoins" class="hero-mini-val">0</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="stat-card top-green">
          <div class="stat-title">JOIN RATE</div>
          <div id="cardJoinRate" class="stat-val val-green">—</div>
          <div class="stat-foot">Ad joins ÷ visits</div>
        </div>
        <div class="stat-card top-indigo">
          <div class="stat-title">PAGE VISITS</div>
          <div id="cardPageVisits" class="stat-val val-indigo">0</div>
          <div class="stat-foot">Landing page opens</div>
        </div>
        <div class="stat-card top-cyan">
          <div class="stat-title">INVITE LINKS READY</div>
          <div id="cardTappedJoin" class="stat-val val-cyan">0</div>
          <div class="stat-foot">Human-verified preloads</div>
        </div>
        <div class="stat-card top-red">
          <div class="stat-title">VISITED, NOT JOINED</div>
          <div id="cardLeftNoTap" class="stat-val val-red">0</div>
          <div class="stat-foot">Opened page, didn't join</div>
        </div>
      </div>

      <div class="direct-card">
        <div>
          <div class="direct-title">Direct Joins</div>
          <div class="direct-sub">No ad tag · organic or direct link</div>
        </div>
        <div class="direct-nums">
          <div><b id="directJoinsNum">0</b><span>JOINS</span></div>
          <div><b id="directVisitsNum">0</b><span>VISITS</span></div>
        </div>
      </div>

      <!-- NEW: Meta-Style Campaign-Wise Breakdown -->
      <div class="section-card">
        <div class="sec-head">📊 Campaign-Wise Performance</div>
        <div class="sec-sub">Total visits, join rate & verified requests per Meta campaign</div>
        <table class="ad-table">
          <thead>
            <tr>
              <th>Campaign Name</th>
              <th>Visits</th>
              <th>Rate</th>
              <th>Requests</th>
            </tr>
          </thead>
          <tbody id="campaignTableBody"></tbody>
        </table>
      </div>

      <!-- Ad-Wise Breakdown -->
      <div class="section-card">
        <div class="sec-head">📢 Ad-Wise Performance</div>
        <div class="sec-sub">Individual ad creatives inside each campaign</div>
        <table class="ad-table">
          <thead>
            <tr>
              <th>Ad Name</th>
              <th>Visits</th>
              <th>Requests</th>
            </tr>
          </thead>
          <tbody id="adTableBody"></tbody>
        </table>
      </div>

      <div class="section-card">
        <div class="sec-head">Channel tracking <span style="font-size:12px;font-weight:500;color:var(--muted);">people who came from your ads</span></div>
        <div style="margin-top:12px;">
          <input type="text" id="searchInput" class="search-box" placeholder="Search campaign, ad, ID, username, Instagram, Facebook..." oninput="renderMembers()">
          <button class="csv-btn" onclick="downloadCSV()">📥 CSV</button>
        </div>

        <div class="grid-2" style="margin-bottom:14px;">
          <div class="left-card left-green">
            <div class="stat-title">AD JOINS</div>
            <div id="trkAdJoins" class="stat-val val-green" style="font-size:20px;">0</div>
          </div>
          <div class="left-card left-indigo">
            <div class="stat-title">DIRECT JOINS</div>
            <div id="trkDirectJoins" class="stat-val val-indigo" style="font-size:20px;">0</div>
          </div>
          <div class="left-card left-slate">
            <div class="stat-title">PAGE VISITS</div>
            <div id="trkVisits" class="stat-val" style="font-size:20px;">0</div>
          </div>
          <div class="left-card left-red">
            <div class="stat-title">VISITED, NOT JOINED</div>
            <div id="trkNotJoined" class="stat-val val-red" style="font-size:20px;">0</div>
          </div>
        </div>

        <div id="memberList"></div>
      </div>
    </div>
  </div>

  <script>
    let savedPass = sessionStorage.getItem('dash_pass') || '';
    let activeSlug = new URLSearchParams(window.location.search).get('slug') || '';
    let currentClientPass = '';
    let allEvents = [];
    let allTaps = [];
    let currentRange = 'today';
    let autoRefreshOn = true;
    let autoTimer = null;

    function updateClock() {
      const now = new Date();
      const istStr = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false });
      const el = document.getElementById('liveClock');
      if (el) el.textContent = istStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    if (localStorage.getItem('dash_theme') === 'dark') document.body.classList.add('dark');
    function toggleTheme() {
      document.body.classList.toggle('dark');
      localStorage.setItem('dash_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    }

    function startAutoTimer() {
      if (autoTimer) clearInterval(autoTimer);
      if (autoRefreshOn) {
        autoTimer = setInterval(() => {
          if (savedPass) fetchStats(true);
        }, 60000);
      }
    }

    function toggleAutoRefresh() {
      autoRefreshOn = !autoRefreshOn;
      const btn = document.getElementById('autoRefreshBtn');
      const sub = document.getElementById('autoStatusText');
      if (autoRefreshOn) {
        btn.classList.add('active-auto');
        btn.textContent = '⚡ Auto-Refresh: ON (60s)';
        sub.textContent = 'auto-refreshing every 60s';
        startAutoTimer();
      } else {
        btn.classList.remove('active-auto');
        btn.textContent = '⏸ Auto-Refresh: OFF';
        sub.textContent = 'auto-refresh paused';
        if (autoTimer) clearInterval(autoTimer);
      }
    }

    function manualRefresh() {
      if (savedPass) fetchStats(false);
    }

    function switchSlug(newSlug) {
      activeSlug = newSlug;
      fetchStats(false);
    }

    async function doLogin() {
      const pass = document.getElementById('passInput').value.trim();
      if (!pass) return;
      savedPass = pass;
      await fetchStats(false);
    }

    function doLogout() {
      sessionStorage.removeItem('dash_pass');
      savedPass = '';
      if (autoTimer) clearInterval(autoTimer);
      document.getElementById('dashBox').style.display = 'none';
      document.getElementById('loginBox').style.display = 'block';
    }

    function copyClientCreds() {
      const origin = window.location.origin;
      const text = 'Ad Link: ' + origin + '/p/' + activeSlug + '?utm_source={{site_source_name}}&utm_campaign={{campaign.name}}&utm_content={{ad.name}}\\nStats Dashboard: ' + origin + '/dash?slug=' + activeSlug + '\\nPassword: ' + currentClientPass;
      navigator.clipboard.writeText(text);
      const btn = document.getElementById('copyClientBtn');
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy Link + Pass'; }, 1500);
    }

    async function fetchStats(silent) {
      try {
        const res = await fetch('/api/dash-admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: savedPass, slug: activeSlug })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          if (!silent) document.getElementById('loginErr').textContent = data.error || 'Invalid password';
          return;
        }
        sessionStorage.setItem('dash_pass', savedPass);
        activeSlug = data.page.slug;
        document.getElementById('loginErr').textContent = '';
        document.getElementById('loginBox').style.display = 'none';
        document.getElementById('dashBox').style.display = 'block';

        const sel = document.getElementById('pageSelect');
        const keyBar = document.getElementById('adminKeyBar');
        if (data.isMaster) {
          currentClientPass = data.clientPassword || '';
          keyBar.style.display = 'flex';
          document.getElementById('clientPassLabel').textContent = currentClientPass || '(No password set)';
          if (Array.isArray(data.availablePages) && data.availablePages.length > 0) {
            sel.style.display = 'inline-block';
            sel.innerHTML = data.availablePages.map(p =>
              \`<option value="\${escapeHtml(p.slug)}" \${p.slug === activeSlug ? 'selected' : ''}>\${escapeHtml(p.channel_title)}</option>\`
            ).join('');
          }
        } else {
          keyBar.style.display = 'none';
          sel.style.display = 'none';
        }

        document.getElementById('chanTitle').textContent = data.page.channel_title || data.page.slug;
        const dpEl = document.getElementById('chanDp');
        dpEl.src = data.page.dp_url || '';
        dpEl.style.display = data.page.dp_url ? 'inline-block' : 'none';
        dpEl.onerror = () => { dpEl.style.display = 'none'; };
        document.getElementById('chanLinkBtn').href = '/p/' + data.page.slug;

        allEvents = data.events || [];
        allTaps = data.tapEvents || [];
        renderDashboard();
        if (!autoTimer && autoRefreshOn) startAutoTimer();
      } catch (e) {
        if (!silent) document.getElementById('loginErr').textContent = 'Network error';
      }
    }

    function getISTDateKey(isoStr) {
      return new Date(isoStr).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    }

    function filterByRange(items, range) {
      const now = new Date();
      const todayKey = getISTDateKey(now.toISOString());
      const yestKey = getISTDateKey(new Date(now.getTime() - 86400000).toISOString());
      const d7 = now.getTime() - 7 * 86400000;
      const d30 = now.getTime() - 30 * 86400000;

      return items.filter(it => {
        const t = new Date(it.created_at).getTime();
        const k = getISTDateKey(it.created_at);
        if (range === 'today') return k === todayKey;
        if (range === 'yesterday') return k === yestKey;
        if (range === '7d') return t >= d7;
        return t >= d30;
      });
    }

    function setRange(range, btn) {
      currentRange = range;
      document.querySelectorAll('.range-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDashboard();
    }

    function getSourceBadgeHtml(src) {
      if (src === 'Instagram') {
        return '<span class="src-badge src-ig"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg> Instagram</span>';
      }
      if (src === 'Facebook') {
        return '<span class="src-badge src-fb"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg> Facebook</span>';
      }
      return '<span class="src-badge src-dir">Direct</span>';
    }

    function renderDashboard() {
      const todayEv = filterByRange(allEvents, 'today');
      const todayAdJoins = todayEv.filter(e => e.type === 'join' && e.ad_name !== 'Direct').length;
      const todayAdVisits = todayEv.filter(e => e.type === 'view' && e.ad_name !== 'Direct').length;
      document.getElementById('liveTodayJoins').textContent = todayAdJoins;
      document.getElementById('liveTodayVisits').textContent = todayAdVisits;

      const ev = filterByRange(allEvents, currentRange);
      const taps = filterByRange(allTaps, currentRange);

      const joins = ev.filter(e => e.type === 'join');
      const views = ev.filter(e => e.type === 'view');

      const adJoins = joins.filter(e => e.ad_name !== 'Direct');
      const directJoins = joins.filter(e => e.ad_name === 'Direct');
      const adViews = views.filter(e => e.ad_name !== 'Direct');
      const directViews = views.filter(e => e.ad_name === 'Direct');

      const totalVisits = Math.max(views.length, joins.length);
      const preloadedCount = Math.max(taps.length, joins.length);
      const notJoinedCount = Math.max(0, totalVisits - joins.length);
      const joinRate = adViews.length > 0 ? Math.round((adJoins.length / adViews.length) * 100) + '%' : '—';

      document.getElementById('heroAdJoins').textContent = adJoins.length;
      document.getElementById('heroVisits').textContent = Math.max(adViews.length, adJoins.length);
      document.getElementById('heroRate').textContent = joinRate;
      document.getElementById('heroTotalJoins').textContent = joins.length;

      document.getElementById('cardJoinRate').textContent = joinRate;
      document.getElementById('cardPageVisits').textContent = totalVisits;
      document.getElementById('cardTappedJoin').textContent = preloadedCount;
      document.getElementById('cardLeftNoTap').textContent = notJoinedCount;

      document.getElementById('directJoinsNum').textContent = directJoins.length;
      document.getElementById('directVisitsNum').textContent = directViews.length;

      document.getElementById('trkAdJoins').textContent = adJoins.length;
      document.getElementById('trkDirectJoins').textContent = directJoins.length;
      document.getElementById('trkVisits').textContent = totalVisits;
      document.getElementById('trkNotJoined').textContent = notJoinedCount;

      // 1. Build Campaign-Wise Table
      const campMap = {};
      ev.forEach(e => {
        const cKey = e.campaign_name || 'Direct / Organic';
        if (!campMap[cKey]) campMap[cKey] = { views: 0, joins: 0 };
        if (e.type === 'view') campMap[cKey].views++;
        if (e.type === 'join') campMap[cKey].joins++;
      });
      const sortedCamps = Object.entries(campMap).sort((a, b) => b[1].joins - a[1].joins || b[1].views - a[1].views);
      const campBody = document.getElementById('campaignTableBody');
      campBody.innerHTML = sortedCamps.length
        ? sortedCamps.map(([cName, st]) => {
            const vCount = Math.max(st.views, st.joins);
            const rate = vCount > 0 ? Math.round((st.joins / vCount) * 100) + '%' : '—';
            return \`<tr>
              <td><b>\${escapeHtml(cName)}</b></td>
              <td>\${vCount}</td>
              <td style="color:var(--muted);font-size:12px;">\${rate}</td>
              <td><span class="badge-camp">\${st.joins}</span></td>
            </tr>\`;
          }).join('')
        : '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:14px 0;">No campaign activity in this period</td></tr>';

      // 2. Build Ad-Wise Table
      const adMap = {};
      ev.forEach(e => {
        const aKey = e.ad_name || 'Direct';
        const cKey = e.campaign_name || 'Direct / Organic';
        const combo = cKey + '||' + aKey;
        if (!adMap[combo]) adMap[combo] = { ad: aKey, camp: cKey, views: 0, joins: 0 };
        if (e.type === 'view') adMap[combo].views++;
        if (e.type === 'join') adMap[combo].joins++;
      });
      const sortedAds = Object.values(adMap).sort((a, b) => b.joins - a.joins || b.views - a.views);
      const tbody = document.getElementById('adTableBody');
      tbody.innerHTML = sortedAds.length
        ? sortedAds.map(st => \`<tr>
            <td>
              <div>\${escapeHtml(st.ad)}</div>
              \${st.camp !== st.ad ? \`<span class="sub-camp-tag">Campaign: \${escapeHtml(st.camp)}</span>\` : ''}
            </td>
            <td>\${Math.max(st.views, st.joins)}</td>
            <td><span class="badge-join">\${st.joins}</span></td>
          </tr>\`).join('')
        : '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:14px 0;">No ad activity in this period</td></tr>';

      renderMembers();
    }

    function renderMembers() {
      const q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
      const joins = filterByRange(allEvents, currentRange).filter(e => e.type === 'join');
      const filtered = q
        ? joins.filter(j =>
            (j.user_full_name || '').toLowerCase().includes(q) ||
            (j.user_username || '').toLowerCase().includes(q) ||
            String(j.user_telegram_id || '').includes(q) ||
            (j.campaign_name || '').toLowerCase().includes(q) ||
            (j.ad_name || '').toLowerCase().includes(q) ||
            (j.source || '').toLowerCase().includes(q)
          )
        : joins;

      const list = document.getElementById('memberList');
      if (!filtered.length) {
        list.innerHTML = '<div style="text-align:center;color:var(--muted);font-size:13px;padding:18px 0;">No joins in this period.</div>';
        return;
      }

      list.innerHTML = filtered.slice(0, 100).map(m => {
        const timeStr = new Date(m.created_at).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
        const copyVal = m.user_username && m.user_username !== 'No Username' ? m.user_username : String(m.user_telegram_id);
        return \`<div class="member-row">
          <div>
            <div class="m-name">
              <span>\${escapeHtml(m.user_full_name)}</span>
              <span style="font-weight:500;color:var(--muted);font-size:12px;">(\${escapeHtml(m.user_username)})</span>
              \${getSourceBadgeHtml(m.source)}
            </div>
            <div class="m-meta">Campaign: <b>\${escapeHtml(m.campaign_name)}</b> · Ad: <b>\${escapeHtml(m.ad_name)}</b><br>ID: \${m.user_telegram_id} · \${timeStr}</div>
          </div>
          <button class="copy-mini" onclick="copyText('\${escapeHtml(copyVal)}', this)">Copy</button>
        </div>\`;
      }).join('');
    }

    function copyText(txt, btn) {
      navigator.clipboard.writeText(txt);
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1200);
    }

    function downloadCSV() {
      const joins = filterByRange(allEvents, currentRange).filter(e => e.type === 'join');
      const lines = ['Name,Username,Platform,Campaign_Name,Ad_Name,Telegram_ID,Time_IST'];
      joins.forEach(m => {
        const t = new Date(m.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }).replace(/,/g, '');
        lines.push(\`"\${(m.user_full_name || '').replace(/"/g, '')}","\${m.user_username}","\${m.source}","\${m.campaign_name}","\${m.ad_name}","\${m.user_telegram_id}","\${t}"\`);
      });
      const blob = new Blob([lines.join('\\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'campaign_joins_' + currentRange + '.csv';
      a.click();
    }

    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    if (savedPass) fetchStats(false);
  </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html');
  return res.status(200).send(html);
}
