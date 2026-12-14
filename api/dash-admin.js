export default async function handler(req, res) {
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
      const parts = str.split('::').map(s => s.trim()).filter(Boolean);
      if (parts.length >= 3) {
        return {
          source: source === 'Direct' ? parts[0] : source,
          campaign: parts[1] || 'Direct / Organic',
          ad: parts.slice(2).join('::') || 'Default Ad'
        };
      }
      const [campPart, ...adParts] = str.split('::');
      const campaign = campPart.trim() || 'Direct / Organic';
      const ad = adParts.join('::').trim() || 'Default Ad';
      return { campaign, ad, source };
    }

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
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { password, slug, action, new_token } = body;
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

    const targetSlug = String(page.slug || '').trim();

    // Action: Update Bot Token & Reset Webhook
    if (action === 'update_token') {
      const cleanNewToken = String(new_token || '').trim().replace(/^bot/i, '');
      if (!cleanNewToken || !cleanNewToken.includes(':')) {
        return res.status(400).json({ error: 'Invalid Bot Token format' });
      }
      const tgCheck = await fetch(`https://api.telegram.org/bot${cleanNewToken}/getChat?chat_id=${encodeURIComponent(page.channel_id)}`);
      const tgData = await tgCheck.json();
      if (!tgData.ok) {
        return res.status(400).json({ error: 'Bot is not admin in this channel or invalid token' });
      }
      const host = req.headers.host;
      await fetch(`https://api.telegram.org/bot${cleanNewToken}/setWebhook?url=${encodeURIComponent(`https://${host}/api/page-handler?slug=${targetSlug}&webhook=1`)}`).catch(() => {});
      await sbFetch(`saas_pages?slug=eq.${encodeURIComponent(targetSlug)}`, {
        method: 'PATCH',
        body: JSON.stringify({ bot_token: cleanNewToken })
      });
      return res.status(200).json({ ok: true, message: 'Bot Token updated successfully!' });
    }

    // Action: Revoke Stored Invite Links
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

    const allRows = Array.isArray(reqRes.data) ? reqRes.data : [];
    const allClicks = Array.isArray(clkRes.data) ? clkRes.data : [];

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
      totalBotLinksCreated: clicks.length,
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
    .badge-camp { background: #eef2ff; color: #4338ca; padding: 3px 8px; border-radius: 8px; font-weight: 800; font-size: 11px; display: inline-flex; align-items: center; gap: 4px; }
    body.dark .badge-camp { background: rgba(99,102,241,0.2); color: #a5b4fc; }
    .sub-camp-tag { display: block; font-size: 11px; color: var(--indigo); font-weight: 700; margin-top: 2px; }
    body.dark .sub-camp-tag { color: #93c5fd; }

    .search-box { width: 100%; padding: 11px 14px; border-radius: 12px; border: 1px solid var(--border); background: var(--card-soft); color: var(--text); font-size: 13.5px; margin-bottom: 10px; outline: none; }
    .csv-btn { background: var(--card-soft); border: 1px solid var(--border); color: var(--text); padding: 7px 13px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer; margin-bottom: 14px; display: inline-flex; align-items: center; gap: 6px; }

    .member-row { display: flex; justify-content: space-between; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid var(--border); gap: 8px; }
    .member-row:last-child { border-bottom: none; }
    .m-name { font-size: 13.5px; font-weight: 700; display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
    .m-camp-line { margin-top: 5px; display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
    .m-meta { font-size: 11.5px; color: var(--muted); margin-top: 4px; line-height: 1.4; }
    .copy-mini { background: var(--card-soft); border: 1px solid var(--border); color: var(--indigo); padding: 5px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    body.dark .copy-mini { color: #93c5fd; }

    .src-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 800; }
    .src-ig { background: linear-gradient(45deg, #fdf2f8, #fce7f3); color: #db2777; border: 1px solid #fbcfe8; }
    .src-fb { background: #eff6ff; color: #1877f2; border: 1px solid #bfdbfe; }
    .src-dir { background: var(--card-soft); color: var(--muted); border: 1px solid var(--border); }
    body.dark .src-ig { background: rgba(219,39,119,0.18); color: #f472b6; border-color: rgba(244,114,182,0.3); }
    body.dark .src-fb { background: rgba(24,119,242,0.18); color: #60a5fa; border-color: rgba(96,165,250,0.3); }

    .bot-tool-row { display: flex; gap: 8px; margin-top: 10px; }
    .bot-tool-row input { flex: 1; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--border); background: var(--card-soft); color: var(--text); font-size: 12.5px; }
    .btn-sm { padding: 10px 14px; border-radius: 10px; border: none; background: var(--indigo); color: #fff; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .btn-danger { background: var(--red); }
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
    </div
