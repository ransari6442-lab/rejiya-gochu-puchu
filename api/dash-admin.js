const THE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Ad Stats & Channel Tracking</title>
  <style>
    :root { --bg:#eef1f6; --card:#ffffff; --card-soft:#f6f8fc; --text:#0f172a; --muted:#64748b; --border:#e2e8f0; --royal:#17208a; --indigo:#3b38d0; --green:#059669; --green-bright:#10b981; --red:#e11d48; --cyan:#0284c7; --purple:#7c3aed; }
    body.dark { --bg:#0b1120; --card:#131c31; --card-soft:#19243d; --text:#f1f5f9; --muted:#94a3b8; --border:#24324d; }
    * { box-sizing:border-box; margin:0; padding:0; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; }
    body { background:var(--bg); color:var(--text); min-height:100vh; padding:14px; }
    .wrap { max-width:540px; margin:0 auto; padding-bottom:40px; }
    .login-card { background:var(--card); border:1px solid var(--border); border-radius:22px; padding:32px 22px; margin-top:60px; text-align:center; }
    .login-card h2 { font-size:21px; font-weight:800; margin-bottom:6px; }
    .login-card p { font-size:13px; color:var(--muted); margin-bottom:20px; }
    .login-input { width:100%; padding:14px 16px; border-radius:14px; border:1.5px solid var(--border); background:var(--card-soft); color:var(--text); font-size:15px; margin-bottom:14px; outline:none; }
    .btn-primary { width:100%; padding:14px; border:none; border-radius:14px; background:var(--indigo); color:#fff; font-size:15px; font-weight:700; cursor:pointer; }
    .err { color:var(--red); font-size:13px; margin-top:10px; }
    .top-bar { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px; flex-wrap:wrap; }
    .brand-title { font-size:15px; font-weight:800; display:flex; align-items:center; gap:8px; }
    .brand-title img { width:28px; height:28px; border-radius:50%; object-fit:cover; }
    .page-switcher { padding:6px 10px; border-radius:10px; border:1px solid var(--border); background:var(--card); color:var(--text); font-size:12px; font-weight:700; }
    .admin-key-bar { background:var(--card); border:1px dashed var(--indigo); border-radius:12px; padding:9px 12px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:12px; }
    .clock-box { margin-bottom:12px; }
    .clock-time { font-size:24px; font-weight:800; }
    .clock-tz { font-size:12px; color:var(--muted); display:flex; align-items:center; gap:6px; }
    .dot-green { width:8px; height:8px; border-radius:50%; background:var(--green-bright); display:inline-block; }
    .pill-row { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
    .pill-btn { background:var(--card); border:1px solid var(--border); color:var(--text); padding:8px 13px; border-radius:999px; font-size:12.5px; font-weight:600; cursor:pointer; display:inline-flex; align-items:center; gap:6px; text-decoration:none; }
    .live-banner { background:linear-gradient(135deg,#17208a,#1f2ba8); color:#fff; border-radius:18px; padding:14px 16px; margin-bottom:14px; }
    .live-top { display:flex; align-items:center; gap:8px; font-size:13.5px; font-weight:700; flex-wrap:wrap; }
    .live-badge { background:rgba(16,185,129,0.2); color:#34d399; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800; }
    .range-tabs { display:flex; gap:6px; overflow-x:auto; margin-bottom:14px; }
    .range-tab { padding:8px 14px; border-radius:999px; border:none; background:transparent; color:var(--muted); font-size:13px; font-weight:700; cursor:pointer; }
    .range-tab.active { background:var(--indigo); color:#fff; }
    .hero-card { background:linear-gradient(145deg,#161f85,#222eb3); color:#fff; border-radius:22px; padding:22px 20px; margin-bottom:14px; }
    .hero-num { font-size:44px; font-weight:900; color:#10b981; margin:6px 0; }
    .hero-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; border-top:1px solid rgba(255,255,255,0.14); padding-top:14px; margin-top:14px; }
    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px; }
    .stat-card { background:var(--card); border:1px solid var(--border); border-radius:16px; padding:14px; }
    .stat-title { font-size:11px; font-weight:700; color:var(--muted); text-transform:uppercase; }
    .stat-val { font-size:24px; font-weight:800; margin-top:4px; }
    .section-card { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:18px 16px; margin-bottom:14px; }
    .sec-head { font-size:16px; font-weight:800; margin-bottom:4px; }
    .sec-sub { font-size:12px; color:var(--muted); margin-bottom:12px; }
    .ad-table { width:100%; border-collapse:collapse; font-size:13px; }
    .ad-table th { text-align:left; font-size:10.5px; color:var(--muted); padding-bottom:8px; border-bottom:1px solid var(--border); }
    .ad-table th:not(:first-child), .ad-table td:not(:first-child) { text-align:right; }
    .ad-table td { padding:10px 0; border-bottom:1px solid var(--border); font-weight:600; }
    .badge-join { background:#ecfdf5; color:#059669; padding:3px 9px; border-radius:999px; font-weight:800; font-size:11.5px; display:inline-block; }
    .badge-camp { background:#eef2ff; color:#4338ca; padding:3px 8px; border-radius:8px; font-weight:800; font-size:11px; display:inline-block; }
    .search-box { width:100%; padding:11px 14px; border-radius:12px; border:1px solid var(--border); background:var(--card-soft); color:var(--text); font-size:13.5px; margin-bottom:10px; }
    .member-row { display:flex; justify-content:space-between; align-items:flex-start; padding:12px 0; border-bottom:1px solid var(--border); gap:8px; }
    .m-name { font-size:13.5px; font-weight:700; }
    .m-camp-line { margin-top:5px; display:flex; flex-wrap:wrap; gap:5px; }
    .m-meta { font-size:11.5px; color:var(--muted); margin-top:4px; }
    .copy-mini { background:var(--card-soft); border:1px solid var(--border); color:var(--indigo); padding:5px 10px; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; }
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
        <div class="brand-title"><img id="chanDp" src="" alt=""><span id="chanTitle">Channel</span></div>
        <select id="pageSelect" class="page-switcher" style="display:none;" onchange="switchSlug(this.value)"></select>
      </div>
      <div id="adminKeyBar" class="admin-key-bar" style="display:none;">
        <div>🔑 Client Pass: <b id="clientPassLabel">—</b></div>
        <button id="copyClientBtn" class="copy-mini" onclick="copyClientCreds()">Copy Link + Pass</button>
      </div>
      <div class="clock-box">
        <div id="liveClock" class="clock-time">00:00:00</div>
        <div class="clock-tz"><span class="dot-green"></span> Asia/Kolkata</div>
      </div>
      <div class="pill-row">
        <a id="chanLinkBtn" href="#" target="_blank" class="pill-btn">✈️ Channel</a>
        <button class="pill-btn" onclick="manualRefresh()">↻ Refresh</button>
        <button class="pill-btn" onclick="toggleTheme()">🌓 Theme</button>
        <button class="pill-btn" onclick="doLogout()">🚪 Log out</button>
      </div>
      <div class="live-banner">
        <div class="live-top"><span class="live-badge">LIVE</span><span><b id="liveTodayJoins">0</b> ad joins today</span><span>•</span><span><b id="liveTodayVisits">0</b> visits today</span></div>
      </div>
      <div class="range-tabs">
        <button class="range-tab active" onclick="setRange('today', this)">Today</button>
        <button class="range-tab" onclick="setRange('yesterday', this)">Yesterday</button>
        <button class="range-tab" onclick="setRange('7d', this)">7 days</button>
        <button class="range-tab" onclick="setRange('30d', this)">30 days</button>
      </div>
      <div class="hero-card">
        <div style="font-size:11px;font-weight:700;opacity:0.8;">TOTAL AD JOINS</div>
        <div id="heroAdJoins" class="hero-num">0</div>
        <div class="hero-grid">
          <div><div style="font-size:11px;opacity:0.8;">Visits</div><div id="heroVisits" style="font-size:18px;font-weight:800;">0</div></div>
          <div><div style="font-size:11px;opacity:0.8;">Join Rate</div><div id="heroRate" style="font-size:18px;font-weight:800;">0%</div></div>
          <div><div style="font-size:11px;opacity:0.8;">Bot Links</div><div id="heroBotLinks" style="font-size:18px;font-weight:800;">0</div></div>
        </div>
      </div>
      <div class="grid-2">
        <div class="stat-card"><div class="stat-title">Today Joins</div><div id="statToday" class="stat-val" style="color:var(--green);">0</div></div>
        <div class="stat-card"><div class="stat-title">Yesterday</div><div id="statYesterday" class="stat-val" style="color:var(--indigo);">0</div></div>
        <div class="stat-card"><div class="stat-title">7 Days</div><div id="stat7d" class="stat-val" style="color:var(--cyan);">0</div></div>
        <div class="stat-card"><div class="stat-title">30 Days</div><div id="stat30d" class="stat-val" style="color:var(--red);">0</div></div>
      </div>
      <div class="section-card">
        <div class="sec-head">📢 Campaign Breakdown</div>
        <table class="ad-table"><thead><tr><th>Campaign</th><th>Clicks</th><th>Joins</th></tr></thead><tbody id="campTableBody"></tbody></table>
      </div>
      <div class="section-card">
        <div class="sec-head">🎯 Ad Breakdown</div>
        <table class="ad-table"><thead><tr><th>Ad & Campaign</th><th>Clicks</th><th>Joins</th></tr></thead><tbody id="adTableBody"></tbody></table>
      </div>
      <div class="section-card">
        <div class="sec-head">👥 Verified Join Requests</div>
        <input type="text" id="searchInput" class="search-box" placeholder="Search member, campaign, or ad..." oninput="renderAll()">
        <div id="memberList"></div>
      </div>
      <div class="section-card">
        <div class="sec-head">🤖 Bot Links & Token Control</div>
        <div class="sec-sub">Total links generated by bot: <b id="totalLinksBadge">0</b></div>
        <div class="bot-tool-row"><button class="btn-sm btn-danger" onclick="revokeLinks()">Revoke Old Links</button></div>
        <div class="bot-tool-row"><input type="text" id="newTokenInput" placeholder="New Bot Token..."><button class="btn-sm" onclick="updateBotToken()">Update Token</button></div>
        <div id="botToolMsg" style="font-size:12px;margin-top:8px;color:var(--muted);"></div>
      </div>
    </div>
  </div>
  <script>
    var SAVED_PASS = sessionStorage.getItem('dash_pass') || '';
    var pathParts = window.location.pathname.split('/').filter(Boolean);
    var urlSlug = new URLSearchParams(window.location.search).get('slug') || (pathParts[0] === 'dash' && pathParts[1] ? pathParts[1] : '');
    var CURRENT_SLUG = urlSlug;
    var CURRENT_RANGE = 'today';
    var RAW_EVENTS = [];
    var RAW_TAPS = [];
    var CLIENT_PASS = '';
    var PAGE_SLUG = '';

    setInterval(function() {
      var el = document.getElementById('liveClock');
      if (el) el.innerText = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' });
    }, 1000);

    function toggleTheme() { document.body.classList.toggle('dark'); }
    function doLogin() { var v = document.getElementById('passInput').value.trim(); if (v) fetchDashboard(v, CURRENT_SLUG); }
    function doLogout() { sessionStorage.removeItem('dash_pass'); SAVED_PASS = ''; document.getElementById('dashBox').style.display = 'none'; document.getElementById('loginBox').style.display = 'block'; }
    function switchSlug(s) { CURRENT_SLUG = s; fetchDashboard(SAVED_PASS, s); }
    function manualRefresh() { if (SAVED_PASS) fetchDashboard(SAVED_PASS, CURRENT_SLUG); }
    function setRange(r, btn) { CURRENT_RANGE = r; document.querySelectorAll('.range-tab').forEach(function(b){ b.classList.remove('active'); }); btn.classList.add('active'); renderAll(); }

    function fetchDashboard(pass, slug) {
      var errEl = document.getElementById('loginErr');
      errEl.innerText = '';
      fetch('/api/dash-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass, slug: slug })
      }).then(function(r){ return r.json().then(function(d){ return { ok: r.ok, data: d }; }); })
      .then(function(res) {
        if (!res.ok || !res.data.ok) { errEl.innerText = res.data.error || 'Login failed'; return; }
        var data = res.data;
        SAVED_PASS = pass;
        sessionStorage.setItem('dash_pass', pass);
        RAW_EVENTS = data.events || [];
        RAW_TAPS = data.tapEvents || [];
        PAGE_SLUG = data.page.slug;
        CURRENT_SLUG = data.page.slug;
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
      var btn = document.getElementById('copyClientBtn');
      btn.innerText = 'Copied ✓';
      setTimeout(function(){ btn.innerText = 'Copy Link + Pass'; }, 1800);
    }

    function isInRange(iso, range) {
      var d = new Date(iso);
      var now = new Date();
      var ist = 5.5 * 3600000;
      var dIst = new Date(d.getTime() + ist);
      var nIst = new Date(now.getTime() + ist);
      var dDay = dIst.toISOString().slice(0, 10);
      var todayStr = nIst.toISOString().slice(0, 10);
      var yestStr = new Date(nIst.getTime() - 86400000).toISOString().slice(0, 10);
      if (range === 'today') return dDay === todayStr;
      if (range === 'yesterday') return dDay === yestStr;
      var diff = (nIst - dIst) / 86400000;
      if (range === '7d') return diff <= 7;
      if (range === '30d') return diff <= 30;
      return true;
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; });
    }

    function renderAll() {
      var allJoins = RAW_EVENTS.filter(function(e){ return e.type === 'join'; });
      var allViews = RAW_EVENTS.filter(function(e){ return e.type === 'view'; });
      var tJoins = allJoins.filter(function(e){ return isInRange(e.created_at, 'today'); }).length;
      var tViews = allViews.filter(function(e){ return isInRange(e.created_at, 'today'); }).length;
      document.getElementById('liveTodayJoins').innerText = tJoins;
      document.getElementById('liveTodayVisits').innerText = tViews;
      document.getElementById('statToday').innerText = tJoins;
      document.getElementById('statYesterday').innerText = allJoins.filter(function(e){ return isInRange(e.created_at, 'yesterday'); }).length;
      document.getElementById('stat7d').innerText = allJoins.filter(function(e){ return isInRange(e.created_at, '7d'); }).length;
      document.getElementById('stat30d').innerText = allJoins.filter(function(e){ return isInRange(e.created_at, '30d'); }).length;

      var rJoins = allJoins.filter(function(e){ return isInRange(e.created_at, CURRENT_RANGE); });
      var rViews = allViews.filter(function(e){ return isInRange(e.created_at, CURRENT_RANGE); });
      var rTaps = RAW_TAPS.filter(function(t){ return isInRange(t.created_at, CURRENT_RANGE); });

      document.getElementById('heroAdJoins').innerText = rJoins.filter(function(e){ return e.ad_name !== 'Direct'; }).length;
      document.getElementById('heroVisits').innerText = rViews.length;
      document.getElementById('heroRate').innerText = (rViews.length ? Math.round((rJoins.length / rViews.length) * 100) : 0) + '%';

      var campMap = {};
      rTaps.forEach(function(t){ var k = t.campaign_name || 'Direct'; if (!campMap[k]) campMap[k] = {c:0,j:0}; campMap[k].c++; });
      rJoins.forEach(function(j){ var k = j.campaign_name || 'Direct'; if (!campMap[k]) campMap[k] = {c:0,j:0}; campMap[k].j++; });
      var cKeys = Object.keys(campMap);
      document.getElementById('campTableBody').innerHTML = cKeys.length ? cKeys.map(function(k){
        return '<tr><td>📢 ' + esc(k) + '</td><td>' + campMap[k].c + '</td><td><span class="badge-join">' + campMap[k].j + '</span></td></tr>';
      }).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--muted);">No campaign data</td></tr>';

      var adMap = {};
      rTaps.forEach(function(t){ var k = t.campaign_name + '||' + t.ad_name; if (!adMap[k]) adMap[k] = {camp:t.campaign_name,ad:t.ad_name,c:0,j:0}; adMap[k].c++; });
      rJoins.forEach(function(j){ var k = j.campaign_name + '||' + j.ad_name; if (!adMap[k]) adMap[k] = {camp:j.campaign_name,ad:j.ad_name,c:0,j:0}; adMap[k].j++; });
      var aVals = Object.values(adMap);
      document.getElementById('adTableBody').innerHTML = aVals.length ? aVals.map(function(st){
        return '<tr><td>🎯 ' + esc(st.ad) + '<br><small style="color:var(--indigo);">📢 ' + esc(st.camp) + '</small></td><td>' + st.c + '</td><td><span class="badge-join">' + st.j + '</span></td></tr>';
      }).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--muted);">No ad data</td></tr>';

      var q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
      var filt = rJoins.filter(function(j){
        return !q || j.user_full_name.toLowerCase().includes(q) || j.campaign_name.toLowerCase().includes(q) || j.ad_name.toLowerCase().includes(q);
      });
      document.getElementById('memberList').innerHTML = filt.length ? filt.map(function(j){
        var ts = new Date(j.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        ret
