export default async function handler(req, res) {
  try {
    const SB_URL = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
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
      try { str = decodeURIComponent(str.replace(/\+/g, ' ')); } catch (e) { str = str.replace(/\+/g, ' '); }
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
        const parts = str.split('::').map(s => s.trim()).filter(Boolean);
        if (parts.length >= 3) {
          return {
            source: source === 'Direct' ? parts[0] : source,
            campaign: parts[1] || 'Direct / Organic',
            ad: parts.slice(2).join('::') || 'Default Ad'
          };
        }
        const [campPart, ...adParts] = str.split('::');
        return {
          campaign: campPart.trim() || 'Direct / Organic',
          ad: adParts.join('::').trim() || 'Default Ad',
          source
        };
      }
      return { campaign: str, ad: str, source };
    }

    function extractClientPass(p) {
      return String(p.dashboard_password || p.password || p.dash_password || p.client_password || p.pass || p.pwd || '').trim();
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { password, slug, action, new_token } = body;
      const cleanPass = String(password || '').trim();
      if (!cleanPass) return res.status(400).json({ error: 'Password required' });

      const allPagesRes = await sbFetch('saas_pages?select=*');
      if (!allPagesRes.ok || !Array.isArray(allPagesRes.data)) {
        return res.status(500).json({ error: 'Supabase Error: ' + (allPagesRes.data?.message || allPagesRes.status) });
      }

      const allPages = allPagesRes.data;
      const isMaster = MASTER_PASSWORDS.includes(cleanPass);
      let page = null;
      let availablePages = [];

      if (isMaster) {
        availablePages = allPages.map(p => ({ slug: p.slug, channel_title: p.channel_title || p.slug, is_active: p.is_active }));
        page = slug ? allPages.find(p => p.slug === slug) : allPages[0];
      } else {
        if (slug) {
          page = allPages.find(p => p.slug === slug && Object.values(p).map(v => String(v || '').trim()).includes(cleanPass));
        }
        if (!page) {
          page = allPages.find(p => Object.values(p).map(v => String(v || '').trim()).includes(cleanPass));
        }
      }

      if (!page) return res.status(401).json({ error: 'Wrong password!' });
      const targetSlug = String(page.slug || '').trim();

      if (action === 'update_token') {
        const cleanNewToken = String(new_token || '').trim().replace(/^bot/i, '');
        if (!cleanNewToken || !cleanNewToken.includes(':')) return res.status(400).json({ error: 'Invalid Bot Token' });
        const tgCheck = await fetch(`https://api.telegram.org/bot${cleanNewToken}/getChat?chat_id=${encodeURIComponent(page.channel_id)}`);
        const tgData = await tgCheck.json();
        if (!tgData.ok) return res.status(400).json({ error: 'Bot is not admin in this channel' });
        await fetch(`https://api.telegram.org/bot${cleanNewToken}/setWebhook?url=${encodeURIComponent(`https://${req.headers.host}/api/page-handler?slug=${targetSlug}&webhook=1`)}`).catch(() => {});
        await sbFetch(`saas_pages?slug=eq.${encodeURIComponent(targetSlug)}`, { method: 'PATCH', body: JSON.stringify({ bot_token: cleanNewToken }) });
        return res.status(200).json({ ok: true, message: 'Bot Token updated!' });
      }

      if (action === 'revoke_links') {
        const clkRes = await sbFetch(`saas_clicks?page_slug=eq.${encodeURIComponent(targetSlug)}&select=*&limit=200`);
        const list = Array.isArray(clkRes.data) ? clkRes.data : [];
        const botTok = String(page.bot_token || '').trim();
        let revoked = 0;
        for (const item of list) {
          if (item.invite_link && botTok && page.channel_id) {
            const r = await fetch(`https://api.telegram.org/bot${botTok}/revokeChatInviteLink`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: page.channel_id, invite_link: item.invite_link })
            }).catch(() => null);
            if (r && r.ok) revoked++;
          }
        }
        return res.status(200).json({ ok: true, revoked, totalChecked: list.length });
      }

      const [reqRes, clkRes] = await Promise.all([
        sbFetch('saas_requests?select=*&limit=5000'),
        sbFetch('saas_clicks?select=*&limit=5000').catch(() => ({ data: [] }))
      ]);

      const rows = (Array.isArray(reqRes.data) ? reqRes.data : []).filter(r => {
        const s = String(r.page_slug || r.slug || '').trim();
        return !s || s === targetSlug;
      });
      const clicks = (Array.isArray(clkRes.data) ? clkRes.data : []).filter(c => {
        const s = String(c.page_slug || c.slug || '').trim();
        return !s || s === targetSlug;
      });

      const events = rows.map(r => {
        const ts = r.created_at || r.joined_at || r.timestamp || new Date().toISOString();
        const rawName = r.user_full_name || r.full_name || 'Telegram User';
        const isView = rawName === '__VIEW__' || r.user_username === 'PageView';
        const parsed = parseTrackingMeta(r.ad_name || r.utm_content || r.campaign_name);
        return {
          id: r.id,
          type: isView ? 'view' : 'join',
          campaign_name: parsed.campaign,
          ad_name: parsed.ad,
          source: parsed.source,
          user_telegram_id: r.user_telegram_id || r.telegram_id || '',
          user_full_name: rawName,
          user_username: r.user_username || 'No Username',
          created_at: ts
        };
      }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

      const tapEvents = clicks.map(c => {
        const parsed = parseTrackingMeta(c.ad_name);
        return { campaign_name: parsed.campaign, ad_name: parsed.ad, source: parsed.source, created_at: c.created_at || new Date().toISOString() };
      });

      return res.status(200).json({
        ok: true,
        isMaster,
        clientPassword: isMaster ? extractClientPass(page) : undefined,
        availablePages,
        totalBotLinksCreated: clicks.length,
        page: { slug: page.slug, channel_title: page.channel_title, dp_url: page.dp_url, is_active: page.is_active },
        events,
        tapEvents
      });
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Ad Stats & Channel Tracking</title>
  <style>
    :root { --bg:#eef1f6; --card:#ffffff; --card-soft:#f6f8fc; --text:#0f172a; --muted:#64748b; --border:#e2e8f0; --royal:#17208a; --royal-2:#1f2ba8; --indigo:#3b38d0; --green:#059669; --green-bright:#10b981; --red:#e11d48; --cyan:#0284c7; --purple:#7c3aed; }
    body.dark { --bg:#0b1120; --card:#131c31; --card-soft:#19243d; --text:#f1f5f9; --muted:#94a3b8; --border:#24324d; }
    * { box-sizing:border-box; margin:0; padding:0; font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; }
    body { background:var(--bg); color:var(--text); min-height:100vh; padding:14px; transition:background 0.2s,color 0.2s; }
    .wrap { max-width:540px; margin:0 auto; padding-bottom:40px; }
    .login-card { background:var(--card); border:1px solid var(--border); border-radius:22px; padding:32px 22px; margin-top:60px; box-shadow:0 10px 30px rgba(15,23,42,0.06); text-align:center; }
    .login-card h2 { font-size:21px; font-weight:800; margin-bottom:6px; }
    .login-card p { font-size:13px; color:var(--muted); margin-bottom:20px; }
    .login-input { width:100%; padding:14px 16px; border-radius:14px; border:1.5px solid var(--border); background:var(--card-soft); color:var(--text); font-size:15px; margin-bottom:14px; outline:none; }
    .btn-primary { width:100%; padding:14px; border:none; border-radius:14px; background:var(--indigo); color:#fff; font-size:15px; font-weight:700; cursor:pointer; }
    .err { color:var(--red); font-size:13px; margin-top:10px; }
    .top-bar { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px; flex-wrap:wrap; }
    .brand-title { font-size:15px; font-weight:800; display:flex; align-items:center; gap:8px; }
    .brand-title img { width:28px; height:28px; border-radius:50%; object-fit:cover; border:1.5px solid var(--indigo); }
    .page-switcher { padding:6px 10px; border-radius:10px; border:1px solid var(--border); background:var(--card); color:var(--text); font-size:12px; font-weight:700; }
    .admin-key-bar { background:var(--card); border:1px dashed var(--indigo); border-radius:12px; padding:9px 12px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:12px; }
    .clock-box { margin-bottom:12px; }
    .clock-time { font-size:24px; font-weight:800; letter-spacing:0.5px; }
    .clock-tz { font-size:12px; color:var(--muted); display:flex; align-items:center; gap:6px; margin-top:2px; }
    .dot-green { width:8px; height:8px; border-radius:50%; background:var(--green-bright); display:inline-block; }
    .pill-row { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
    .pill-btn { background:var(--card); border:1px solid var(--border); color:var(--text); padding:8px 13px; border-radius:999px; font-size:12.5px; font-weight:600; cursor:pointer; display:inline-flex; align-items:center; gap:6px; text-decoration:none; }
    .pill-btn.active-auto { background:#ecfdf5; border-color:#10b981; color:#065f46; }
    .live-banner { background:linear-gradient(135deg,var(--royal),var(--royal-2)); color:#fff; border-radius:18px; padding:14px 16px; margin-bottom:14px; }
    .live-top { display:flex; align-items:center; gap:8px; font-size:13.5px; font-weight:700; flex-wrap:wrap; }
    .live-badge { background:rgba(16,185,129,0.2); color:#34d399; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800; }
    .live-sub { font-size:12px; opacity:0.78; margin-top:5px; }
    .range-tabs { display:flex; gap:6px; overflow-x:auto; padding-bottom:4px; margin-bottom:14px; }
    .range-tab { padding:8px 14px; border-radius:999px; border:none; background:transparent; color:var(--muted); font-size:13px; font-weight:700; cursor:pointer; }
    .range-tab.active { background:var(--indigo); color:#fff; }
    .hero-card { background:linear-gradient(145deg,#161f85,#222eb3); color:#fff; border-radius:22px; padding:22px 20px; margin-bottom:14px; }
    .hero-label { font-size:11.5px; font-weight:700; letter-spacing:1px; opacity:0.82; }
    .hero-num { font-size:44px; font-weight:900; color:#10b981; line-height:1.1; margin:6px 0 4px; }
    .hero-sub { font-size:13px; opacity:0.85; margin-bottom:18px; }
    .hero-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; border-top:1px solid rgba(255,255,255,0.14); padding-top:14px; }
    .hero-mini-label { font-size:11.5px; opacity:0.78; margin-bottom:3px; }
    .hero-mini-val { font-size:18px; font-weight:800; }
    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px; }
    .stat-card { background:var(--card); border:1px solid var(--border); border-radius:16px; padding:14px; position:relative; overflow:hidden; }
    .stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3.5px; }
    .top-green::before { background:var(--green-bright); }
    .top-indigo::before { background:var(--indigo); }
    .top-cyan::before { background:var(--cyan); }
    .top-red::before { background:var(--red); }
    .stat-title { font-size:11px; font-weight:700; color:var(--muted); text-transform:uppercase; margin-bottom:6px; }
    .stat-val { font-size:24px; font-weight:800; }
    .val-green { color:var(--green); }
    .val-indigo { color:var(--indigo); }
    .val-cyan { color:var(--cyan); }
    .val-red { color:var(--red); }
    .stat-foot { font-size:11.5px; color:var(--muted); margin-top:4px; }
    .direct-card { background:var(--card); border:1px solid var(--border); border-left:4px solid var(--purple); border-radius:16px; padding:15px 16px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; }
    .direct-title { font-size:15px; font-weight:800; color:var(--indigo); }
    .direct-sub { font-size:12px; color:var(--muted); margin-top:2px; }
    .direct-nums { display:flex; gap:16px; text-align:right; }
    .direct-nums div b { font-size:20px; display:block; }
    .direct-nums div span { font-size:10px; font-weight:700; color:var(--muted); }
    .section-card { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:18px 16px; margin-bottom:14px; }
    .sec-head { font-size:16px; font-weight:800; margin-bottom:3px; }
    .sec-sub { font-size:12px; color:var(--muted); margin-bottom:14px; }
    .ad-table { width:100%; border-collapse:collapse; font-size:13px; }
    .ad-table th { text-align:left; font-size:10.5px; color:var(--muted); text-transform:uppercase; padding-bottom:8px; border-bottom:1px solid var(--border); }
    .ad-table th:not(:first-child), .ad-table td:not(:first-child) { text-align:right; }
    .ad-table td { padding:10px 0; border-bottom:1px solid var(--border); font-weight:600; }
    .badge-join { background:#ecfdf5; color:#059669; padding:3px 9px; border-radius:999px; font-weight:800; font-size:11.5px; display:inline-block; }
    .badge-camp { background:#eef2ff; color:#4338ca; padding:3px 8px; border-radius:8px; font-weight:800; font-size:11px; display:inline-block; }
    .sub-camp-tag { display:block; font-size:11px; color:var(--indigo); font-weight:700; margin-top:2px; }
    .search-box { width:100%; padding:11px 14px; border-radius:12px; border:1px solid var(--border); background:var(--card-soft); color:var(--text); font-size:13.5px; margin-bottom:10px; }
    .csv-btn { background:var(--card-soft); border:1px solid var(--border); color:var(--text); padding:7px 13px; border-radius:10px; font-size:12px; font-weight:700; cursor:pointer; margin-bottom:14px; }
    .member-row { display:flex; justify-content:space-between; align-items:flex-start; padding:12px 0; border-bottom:1px solid var(--border); gap:8px; }
    .m-name { font-size:13.5px; font-weight:700; display:flex; align-items:center; flex-wrap:wrap; gap:5px; }
    .m-camp-line { margin-top:5px; display:flex; flex-wrap:wrap; gap:5px; }
    .m-meta { font-size:11.5px; color:var(--muted); margin-top:4px; }
    .copy-mini { background:var(--card-soft); border:1px solid var(--border); color:var(--indigo); padding:5px 10px; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; }
    .src-badge { padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:800; }
    .src-ig { background:#fce7f3; color:#db2777; }
    .src-fb { background:#eff6ff; color:#1877f2; }
    .src-dir { background:var(--card-soft); color:var(--muted); }
    .bot-tool-row { display:flex; gap:8px; margin-top:10px; }
    .bot-tool-row input { flex:1; padding:10px 12px; border-radius:10px; border:1px solid var(--border); background:var(--card-soft); color:var(--text); }
    .btn-sm { padding:10px 14px; border-radius:10px; border:none; background:var(--indigo); color:#fff; font-size:12px; font-weight:700; cursor:pointer; }
    .btn-danger { background:var(--red); }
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
        <div class="brand-title"><img id="chanDp" src="" alt=""><span id="chanTitle">Channel</span> · <span style="color:var(--muted);font-weight:600;">Ad stats</span></div>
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
        <div class="live-top"><span class="live-badge">● LIVE</span><span><b id="liveTodayJoins">0</b> ad joins today</span><span>•</span><span><b id="liveTodayVisits">0</b> ad visits today</span></div>
        <div id="autoStatusText" class="live-sub">auto-refreshing every 60s</div>
      </div>
      <div class="range-tabs">
        <button class="range-tab active" onclick="setRange('today', this)">Today</button>
        <button class="range-tab" onclick="setRange('yesterday', this)">Yesterday</button>
        <button class="range-tab" onclick="setRange('7d', this)">7 days</button>
        <button class="range-tab" onclick="setRange('30d', this)">30 days</button>
      </div>
      <div class="hero-card">
        <div class="hero-label">TOTAL AD JOINS</div>
        <div id="heroAdJoins" class="hero-num">0</div>
        <div class="hero-sub">From your ad campaigns</div>
        <div class="hero-grid">
          <div><div class="hero-mini-label">Page visits</div><div id="heroVisits" class="hero-mini-val">0</div></div>
          <div><div class="hero-mini-label">Join rate</div><div id="heroRate" class="hero-mini-val">0%</div></div>
          <div><div class="hero-mini-label">Bot Links</div><div id="heroBotLinks" class="hero-mini-val">0</div></div>
        </div>
      </div>
      <div class="grid-2">
        <div class="stat-card top-green"><div class="stat-title">Today Joins</div><div id="statToday" class="stat-val val-green">0</div><div class="stat-foot">Verified requests</div></div>
        <div class="stat-card top-indigo"><div class="stat-title">Yesterday Joins</div><div id="statYesterday" class="stat-val val-indigo">0</div><div class="stat-foot">Previous day</div></div>
        <div class="stat-card top-cyan"><div class="stat-title">7 Days Joins</div><div id="stat7d" class="stat-val val-cyan">0</div><div class="stat-foot">Last 7 days</div></div>
        <div class="stat-card top-red"><div class="stat-title">30 Days Joins</div><div id="stat30d" class="stat-val val-red">0</div><div class="stat-foot">Monthly total</div></div>
      </div>
      <div class="direct-card">
        <div><div class="direct-title">Direct / Organic</div><div class="direct-sub">Without campaign UTM tag</div></div>
        <div class="direct-nums"><div><b id="dirVisits">0</b><span>VISITS</span></div><div><b id="dirJoins" style="color:var(--green);">0</b><span>JOINS</span></div></div>
      </div>
      <div class="section-card">
        <div class="sec-head">📢 Campaign Breakdown</div>
        <div class="sec-sub">Joins grouped by your campaign name</div>
        <table class="ad-table"><thead><tr><th>Campaign Name</th><th>Clicks</th><th>Joins</th></tr></thead><tbody id="campTableBody"></tbody></table>
      </div>
      <div class="section-card">
        <div class="sec-head">🎯 Ad Breakdown</div>
        <div class="sec-sub">Individual ads & parent campaign</div>
        <table class="ad-table"><thead><tr><th>Ad & Campaign</th><th>Clicks</th><th>Joins</th></tr></thead><tbody id="adTableBody"></tbody></table>
      </div>
      <div class="section-card">
        <div class="sec-head">👥 Verified Join Requests</div>
        <div class="sec-sub">Shows exact campaign & ad for every member who joined</div>
        <input type="text" id="searchInput" class="search-box" placeholder="Search member, campaign, or ad name..." oninput="renderAll()">
        <button class="csv-btn" onclick="exportCSV()">⬇ Export CSV with Campaign</button>
        <div id="memberList"></div>
      </div>
      <div class="section-card">
        <div class="sec-head">🤖 Bot Invite Links & Token Control</div>
        <div class="sec-sub">Total links generated by bot: <b id="totalLinksBadge">0</b></div>
        <div class="bot-tool-row"><button class="btn-sm btn-danger" onclick="revokeLinks()">Revoke Old Links</button></div>
        <div class="bot-tool-row"><input type="text" id="newTokenInput" placeholder="Paste new Bot API Token to update..."><button class="btn-sm" onclick="updateBotToken()">Update Token</button></div>
        <div id="botToolMsg" class="stat-foot" style="margin-top:8px;"></div>
      </div>
    </div>
  </div>
  <script>
    var SAVED_PASS = sessionStorage.getItem('dash_pass') || '';
    var pathParts = window.location.pathname.split('/').filter(Boolean);
    var CURRENT_SLUG = new URLSearchParams(window.location.search).get('slug') || (pathParts[0] === 'dash' && pathParts[1] ? pathParts[1] : '');
    var CURRENT_RANGE = 'today';
    var AUTO_REFRESH = true;
    var RAW_EVENTS = [];
    var RAW_TAPS = [];
    var CLIENT_PASS = '';
    var PAGE_SLUG = '';

    setInterval(function() {
      var el = document.getElementById('liveClock');
      if (el) el.innerText = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' });
    }, 1000);

    if (localStorage.getItem('dash_dark') === '1') document.body.classList.add('dark');
    function toggleTheme() { document.body.classList.toggle('dark'); localStorage.setItem('dash_dark', document.body.classList.contains('dark') ? '1' : '0'); }
    function toggleAutoRefresh() {
      AUTO_REFRESH = !AUTO_REFRESH;
      var btn = document.getElementById('autoRefreshBtn'), st = document.getElementById('autoStatusText');
      btn.classList.toggle('active-auto', AUTO_REFRESH);
      btn.innerText = AUTO_REFRESH ? '⚡ Auto-Refresh: ON (60s)' : '⏸ Auto-Refresh: OFF';
      st.innerText = AUTO_REFRESH ? 'auto-refreshing every 60s' : 'auto-refresh paused';
    }
    setInterval(function() { if (AUTO_REFRESH && SAVED_PASS && document.getElementById('dashBox').style.display !== 'none') fetchDashboard(SAVED_PASS, CURRENT_SLUG); }, 60000);
    function doLogin() { var v = document.getElementById('passInput').value.trim(); if (v) fetchDashboard(v, CURRENT_SLUG); }
    function doLogout() { sessionStorage.removeItem('dash_pass'); SAVED_PASS = ''; document.getElementById('dashBox').style.display = 'none'; document.getElementById('loginBox').style.display = 'block'; }
    function switchSlug(s) { CURRENT_SLUG = s; fetchDashboard(SAVED_PASS, s); }
    function manualRefresh() { if (SAVED_PASS) fetchDashboard(SAVED_PASS, CURRENT_SLUG); }
    function setRange(r, btn) { CURRENT_RANGE = r; document.querySelectorAll('.range-tab').forEach(function(b) { b.classList.remove('active'); }); btn.classList.add('active'); renderAll(); }

    function fetchDashboard(pass, slug) {
      var errEl = document.getElementById('loginErr');
      errEl.innerText = '';
      fetch('/api/dash-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass, slug: slug })
      }).then(function(r) { return r.json().then(function(d) { return { ok: r.ok, data: d }; }); })
      .then(function(res) {
        if (!res.ok || !res.data.ok) { errEl.innerText = res.data.error || 'Login failed'; return; }
        var data = res.data;
        SAVED_PASS = pass; sessionStorage.setItem('dash_pass', pass);
        RAW_EVENTS = data.events || []; RAW_TAPS = data.tapEvents || [];
        PAGE_SLUG = data.page.slug; CURRENT_SLUG = data.page.slug;
        document.getElementById('loginBox').style.display = 'none';
        document.getElementById('dashBox').style.display = 'block';
        document.getElementById('chanTitle').innerText = data.page.channel_title || data.page.slug;
        document.getElementById('chanDp').src = data.page.dp_url || 'https://ui-avatars.com/api/?name=TG&background=3b38d0&color=fff';
        document.getElementById('chanLinkBtn').href = '/p/' + encodeURIComponent(data.page.slug);
        document.getElementById('heroBotLinks').innerText = data.totalBotLinksCreated || 0;
        document.getElementById('totalLinksBadge').innerText = data.totalBotLinksCreated || 0;
        if (data.isMaster && Array.isArray(data.availablePages)) {
          var sel = document.getElementById('pageSelect');
          sel.style.display = 'inline-block';
          sel.innerHTML = data.availablePages.map(function(p) {
            return '<option value="' + p.slug + '"' + (p.slug === data.page.slug ? ' selected' : '') + '>' + (p.channel_title || p.slug) + '</option>';
          }).join('');
          if (data.clientPassword) {
            CLIENT_PASS = data.clientPassword;
            document.getElementById('adminKeyBar').style.display = 'flex';
            document.getElementById('clientPassLabel').innerText = data.clientPassword;
          }
        }
        renderAll();
      }).catch(function() { errEl.innerText = 'Network error'; });
    }

    function copyClientCreds() {
      var link = window.location.origin + '/dash/' + encodeURIComponent(PAGE_SLUG);
      navigator.clipboard.writeText('Dashboard: ' + link + '\nPassword: ' + CLIENT_PASS);
      var btn = document.getElementById('copyClientBtn'); btn.innerText = 'Copied ✓';
      setTimeout(function() { btn.innerText = 'Copy Link + Pass'; }, 1800);
    }

    function isInRange(iso, range) {
      var d = new Date(iso), now = new Date(), ist = 5.5 * 3600000;
      var dIst = new Date(d.getTime() + ist), nIst = new Date(now.getTime() + ist);
      var dDay = dIst.toISOString().slice(0, 10), todayStr = nIst.toISOString().slice(0, 10);
      var yestStr = new Date(nIst.getTime() - 86400000).toISOString().slice(0, 10);
      if (range === 'today') return dDay === todayStr;
      if (range === 'yesterday') return dDay === yestStr;
      var diff = (nIst - dIst) / 86400000;
      return range === '7d' ? diff <= 7 : diff <= 30;
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function(m) { return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[m]; });
    }

    function renderAll() {
      var allJoins = RAW_EVENTS.filter(function(e) { return e.type === 'join'; });
      var allViews = RAW_EVENTS.filter(function(e) { return e.type === 'view'; });
      var tJoins = allJoins.filter(function(e) { return isInRange(e.created_at, 'today'); }).length;
      var tViews = allViews.filter(function(e) { return isInRange(e.created_at, 'today'); }).length;
      document.getElementById('liveTodayJoins').innerText = tJoins;
      document.getElementById('liveTodayVisits').innerText = tViews;
      document.getElementById('statToday').innerText = tJoins;
      document.getElementById('statYesterday').innerText = allJoins.filter(function(e) { return isInRange(e.created_at, 'yesterday'); }).length;
      document.getElementById('stat7d').innerText = allJoins.filter(function(e) { return isInRange(e.created_at, '7d'); }).length;
      document.getElementById('stat30d').innerText = allJoins.filter(function(e) { return isInRange(e.created_at, '30d'); }).length;

      var rJoins = allJoins.filter(function(e) { return isInRange(e.created_at, CURRENT_RANGE); });
      var rViews = allViews.filter(function(e) { return isInRange(e.created_at, CURRENT_RANGE); });
      var rTaps = RAW_TAPS.filter(function(t) { return isInRange(t.created_at, CURRENT_RANGE); });

      document.getElementById('heroAdJoins').innerText = rJoins.filter(function(e) { return e.ad_name !== 'Direct'; }).length;
      document.getElementById('heroVisits').innerText = rViews.length;
      document.getElementById('heroRate').innerText = (rViews.length ? Math.round((rJoins.length / rViews.length) * 100) : 0) + '%';
      document.getElementById('dirVisits').innerText = rViews.filter(function(e) { return e.ad_name === 'Direct'; }).length;
      document.getElementById('dirJoins').innerText = rJoins.filter(function(e) { return e.ad_name === 'Direct'; }).length;

      var campMap = {};
      rTaps.forEach(function(t) { var k = t.campaign_name || 'Direct / Organic'; if (!campMap[k]) campMap[k] = { c: 0, j: 0 }; campMap[k].c++; });
      rJoins.forEach(function(j) { var k = j.campaign_name || 'Direct / Organic'; if (!campMap[k]) campMap[k] = { c: 0, j: 0 }; campMap[k].j++; });
      var cKeys = Object.keys(campMap);
      document.getElementById('campTableBody').innerHTML = cKeys.length ? cKeys.map(function(k) {
        return '<tr><td>📢 ' + esc(k) + '</td><td>' + campMap[k].c + '</td><td><span class="badge-join">' + campMap[k].j + '</span></td></tr>';
      }).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:14px;">No campaign data</td></tr>';

      var adMap = {};
      rTaps.forEach(function(t) { var k = t.campaign_name + '||' + t.ad_name; if (!adMap[k]) adMap[k] = { camp: t.campaign_name, ad: t.ad_name, c: 0, j: 0 }; adMap[k].c++; });
      rJoins.forEach(function(j) { var k = j.campaign_name + '||' + j.ad_name; if (!adMap[k]) adMap[k] = { camp: j.campaign_name, ad: j.ad_name, c: 0, j: 0 }; adMap[k].j++; });
      var aVals = Object.values(adMap);
      document.getElementById('adTableBody').innerHTML = aVals.length ? aVals.map(function(st) {
        return '<tr><td>🎯 ' + esc(st.ad) + '<span class="sub-camp-tag">📢 Campaign: ' + esc(st.camp) + '</span></td><td>' + st.c + '</td><td><span class="badge-join">' + st.j + '</span></td></tr>';
      }).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:14px;">No ad data</td></tr>';

      var q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
      var filt = rJoins.filter(function(j) {
        return !q || j.user_full_name.toLowerCase().includes(q) || j.user_username.toLowerCase().includes(q) || j.campaign_name.toLowerCase().includes(q) || j.ad_name.toLowerCase().includes(q);
      });
      document.getElementById('memberList').innerHTML = filt.length ? filt.map(function(j) {
        var sc = j.source === 'Instagram' ? 'src-ig' : (j.source === 'Facebook' ? 'src-fb' : 'src-dir');
        var ts = new Date(j.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        return '<div class="member-row"><div><div class="m-name"><span>' + esc(j.user_full_name) + '</span><span class="src-badge ' + sc + '">' + esc(j.source) + '</span></div>' +
          '<div class="m-camp-line"><span class="badge-camp">📢 Campaign: ' + esc(j.campaign_name) + '</span><span class="badge-join">🎯 Ad: ' + esc(j.ad_name) + '</span></div>' +
          '<div class="m-meta">' + esc(j.user_username) + ' · ID: ' + esc(j.user_telegram_id) + ' · ' + ts + '</div></div>' +
          '<button class="copy-mini" onclick="navigator.clipboard.writeText(\'' + esc(j.user_telegram_id) + '\')">Copy ID</button></div>';
      }).join('') : '<div style="text-align:center;color:var(--muted);padding:18px;font-size:13px;">No verified joins found</div>';
    }

    function exportCSV() {
      var joins = RAW_EVENTS.filter(function(e) { return e.type === 'join'; });
      var lines = ['Name,Username,TelegramID,Campaign,Ad,Source,Time'];
      joins.forEach(function(j) {
        lines.push([j.user_full_name, j.user_username, j.user_telegram_id, j.campaign_name, j.ad_name, j.source, j.created_at].map(function(v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }).join(','));
      });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
      a.download = (PAGE_SLUG || 'channel') + '_joins.csv';
      a.click();
    }

    function revokeLinks() {
      var m = document.getElementById('botToolMsg'); m.innerText = 'Revoking links...';
      fetch('/api/dash-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: SAVED_PASS, slug: PAGE_SLUG, action: 'revoke_links' }) })
        .then(function(r) { return r.json(); }).then(function(d) { m.innerText = d.ok ? '✅ Checked ' + d.totalChecked + ' links, revoked ' + d.revoked + ' links.' : (d.error || 'Error'); });
    }

    function updateBotToken() {
      var tok = document.getElementById('newTokenInput').value.trim(); if (!tok) return;
      var m = document.getElementById('botToolMsg'); m.innerText = 'Updating token...';
      fetch('/api/dash-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: SAVED_PASS, slug: PAGE_SLUG, action: 'update_token', new_token: tok }) })
        .then(function(r) { return r.json(); }).then(function(d) { m.innerText = d.ok ? '✅ ' + d.message : '❌ ' + (d.error || 'Failed'); });
    }

    if (SAVED_PASS) fetchDashboard(SAVED_PASS, CURRENT_SLUG);
  </script>
</body>
</html>`);
  } catch (err) {
    return res.status(500).send(`<pre>Dash Error: ${err.message}</pre>`);
  }
}
