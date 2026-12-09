const THEMES = {
  1:  { name: 'PixelVIP Maroon',    layout: 'vip',    bg: 'linear-gradient(180deg, #fff5f7 0%, #fce7f3 100%)', card: '#ffffff', text: '#2a0813', muted: '#70384b', accent: '#881337', btn: 'linear-gradient(90deg, #881337, #be123c)', btnAnim: 'btnPop',    dpAnim: 'dpSweep',  countdown: true },
  2:  { name: 'PixelStory Blue',    layout: 'story',  bg: '#050814', card: 'rgba(10,15,30,0.72)', text: '#ffffff', muted: '#cbd5e1', accent: '#3b82f6', btn: 'linear-gradient(90deg, #2563eb, #3b82f6)', btnAnim: 'btnPulse',  dpAnim: 'dpGlow',   countdown: false },
  3:  { name: 'PixelSheet Blue',    layout: 'sheet',  bg: '#eff6ff', card: '#ffffff', text: '#0f172a', muted: '#475569', accent: '#2563eb', btn: 'linear-gradient(90deg, #1d4ed8, #3b82f6)', btnAnim: 'btnWiggle', dpAnim: 'dpRing',   countdown: false },
  4:  { name: 'PixelPulse Blue',    layout: 'pulse',  bg: '#f1f5f9', card: '#ffffff', text: '#0f172a', muted: '#475569', accent: '#2563eb', btn: 'linear-gradient(180deg, #60a5fa, #1d4ed8)', btnAnim: 'btnShine',  dpAnim: 'dpRadar',  countdown: false },
  5:  { name: 'PixelPaper Blue',    layout: 'paper',  bg: '#f8fafc', card: '#ffffff', text: '#0f172a', muted: '#64748b', accent: '#1e3a8a', btn: 'linear-gradient(90deg, #1e3a8a, #1d4ed8)', btnAnim: 'btnPop',    dpAnim: 'dpOrbit',  countdown: false },
  6:  { name: 'PixelLock Blue',     layout: 'lock',   bg: '#e0f2fe', card: '#ffffff', text: '#0f172a', muted: '#475569', accent: '#0284c7', btn: 'linear-gradient(90deg, #0284c7, #38bdf8)', btnAnim: 'btnBounce', dpAnim: 'dpPulse',  countdown: true },
  7:  { name: 'PixelFilm Blue',     layout: 'film',   bg: '#07090f', card: '#111625', text: '#ffffff', muted: '#94a3b8', accent: '#3b82f6', btn: 'linear-gradient(90deg, #1d4ed8, #3b82f6)', btnAnim: 'btnShine',  dpAnim: 'dpSweep',  countdown: false },
  8:  { name: 'PixelCoral Glow',    layout: 'vip',    bg: 'linear-gradient(180deg, #fff1f2 0%, #ffe4e6 100%)', card: '#ffffff', text: '#1f2937', muted: '#6b7280', accent: '#f43f5e', btn: 'linear-gradient(90deg, #fb7185, #e11d48)', btnAnim: 'btnPop',    dpAnim: 'dpPulse',  countdown: true },
  9:  { name: 'PixelBlue Pro',      layout: 'pulse',  bg: '#f8fafc', card: '#ffffff', text: '#0f172a', muted: '#64748b', accent: '#2563eb', btn: 'linear-gradient(90deg, #3b82f6, #1d4ed8)', btnAnim: 'btnShine',  dpAnim: 'dpRing',   countdown: true },
  10: { name: 'Royal Gold VIP',     layout: 'vip',    bg: 'radial-gradient(circle at top, #291d05, #090702 85%)', card: 'rgba(28,20,6,0.92)', text: '#fef3c7', muted: '#d6bc8b', accent: '#f59e0b', btn: 'linear-gradient(90deg, #f59e0b, #d97706)', btnAnim: 'btnShine',  dpAnim: 'dpOrbit',  countdown: true },
  11: { name: 'Cyberpunk Neon',     layout: 'film',   bg: 'linear-gradient(135deg, #090418 0%, #1e0b3b 100%)', card: 'rgba(19,9,41,0.9)', text: '#ffffff', muted: '#c4b5fd', accent: '#00f3ff', btn: 'linear-gradient(90deg, #ff007f, #7928ca)', btnAnim: 'btnWiggle', dpAnim: 'dpRadar',  countdown: false },
  12: { name: 'Emerald Matrix',     layout: 'lock',   bg: 'radial-gradient(circle at top, #064e3b, #02140e 85%)', card: 'rgba(5,32,24,0.92)', text: '#ecfdf5', muted: '#6ee7b7', accent: '#10b981', btn: 'linear-gradient(90deg, #10b981, #059669)', btnAnim: 'btnPop',    dpAnim: 'dpPulse',  countdown: true },
  13: { name: 'Sunset Flame',       layout: 'story',  bg: '#1c0703', card: 'rgba(35,10,5,0.78)', text: '#fff7ed', muted: '#fed7aa', accent: '#f97316', btn: 'linear-gradient(90deg, #f97316, #dc2626)', btnAnim: 'btnBounce', dpAnim: 'dpGlow',   countdown: false },
  14: { name: 'Dark Obsidian',      layout: 'paper',  bg: '#09090b', card: '#141418', text: '#fafafa', muted: '#a1a1aa', accent: '#38bdf8', btn: 'linear-gradient(90deg, #0284c7, #2563eb)', btnAnim: 'btnShine',  dpAnim: 'dpSweep',  countdown: false },
  15: { name: 'Mint Fresh Pro',     layout: 'sheet',  bg: '#ecfdf5', card: '#ffffff', text: '#064e3b', muted: '#374151', accent: '#059669', btn: 'linear-gradient(90deg, #10b981, #047857)', btnAnim: 'btnPop',    dpAnim: 'dpRing',   countdown: false },
  16: { name: 'Violet Royal',       layout: 'pulse',  bg: 'linear-gradient(135deg, #2e1065, #0f0524)', card: 'rgba(30,14,66,0.9)', text: '#f5f3ff', muted: '#c4b5fd', accent: '#a855f7', btn: 'linear-gradient(90deg, #9333ea, #6366f1)', btnAnim: 'btnWiggle', dpAnim: 'dpOrbit',  countdown: true },
  17: { name: 'Ruby Red LIVE',      layout: 'pulse',  bg: 'radial-gradient(circle at top, #4c0519, #0f0206 85%)', card: 'rgba(32,5,14,0.92)', text: '#fff1f2', muted: '#fda4af', accent: '#fb7185', btn: 'linear-gradient(90deg, #e11d48, #be123c)', btnAnim: 'btnPop',    dpAnim: 'dpRadar',  countdown: false },
  18: { name: 'Oceanic Glass',      layout: 'lock',   bg: 'linear-gradient(135deg, #0c4a6e, #082f49)', card: 'rgba(12,52,78,0.88)', text: '#f0f9ff', muted: '#bae6fd', accent: '#38bdf8', btn: 'linear-gradient(90deg, #0ea5e9, #0284c7)', btnAnim: 'btnBounce', dpAnim: 'dpSweep',  countdown: true },
  19: { name: 'Crimson Midnight',   layout: 'film',   bg: '#120307', card: '#1f070e', text: '#ffffff', muted: '#fda4af', accent: '#f43f5e', btn: 'linear-gradient(90deg, #f43f5e, #9f1239)', btnAnim: 'btnShine',  dpAnim: 'dpGlow',   countdown: false },
  20: { name: 'Solar Amber Gold',   layout: 'paper',  bg: '#fffbeb', card: '#ffffff', text: '#451a03', muted: '#78350f', accent: '#d97706', btn: 'linear-gradient(90deg, #f59e0b, #b45309)', btnAnim: 'btnPop',    dpAnim: 'dpRing',   countdown: true }
};

export default async function handler(req, res) {
  const { slug, webhook, action, preview_theme } = req.query;
  const SB_URL = (process.env.SUPABASE_URL || '').trim();
  const SB_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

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

  let page = null;
  if (slug) {
    const pageRes = await sbFetch(`saas_pages?slug=eq.${encodeURIComponent(slug)}&select=*`);
    page = Array.isArray(pageRes.data) ? pageRes.data[0] : null;
  }

  if (!page && preview_theme) {
    page = {
      slug: 'preview',
      channel_title: req.query.title || 'KING REJIYA',
      dp_url: req.query.dp || 'https://ui-avatars.com/api/?name=KR&background=1d4ed8&color=fff&size=256&bold=true',
      theme_id: Number(preview_theme) || 1,
      is_active: true,
      pixel_id: ''
    };
  }

  if (!page) {
    return res.status(404).send('<h2 style="font-family:sans-serif;text-align:center;margin-top:50px;">404 - Page Not Found</h2>');
  }

  if (!page.is_active) {
    return res.status(403).send('<h2 style="font-family:sans-serif;text-align:center;margin-top:50px;color:red;">This page has been suspended by Administrator.</h2>');
  }

  // 1. Page View Tracker
  if (action === 'track_view' && req.method === 'POST' && page.slug !== 'preview') {
    const { ad_name } = req.body || {};
    const uniqueViewId = -Math.floor(Date.now() + Math.random() * 100000);
    await sbFetch('saas_requests', {
      method: 'POST',
      body: JSON.stringify([{
        page_slug: slug,
        ad_name: (ad_name || 'Direct').slice(0, 60),
        user_telegram_id: uniqueViewId,
        user_full_name: '__VIEW__',
        user_username: 'PageView'
      }])
    }).catch(() => {});
    return res.status(200).json({ ok: true });
  }

  // 2. Telegram Join Request Webhook (Detects Instagram / Facebook source)
  if (webhook === '1' && req.method === 'POST') {
    const update = req.body;
    if (update && update.chat_join_request) {
      const joinReq = update.chat_join_request;
      const user = joinReq.from;
      const rawName = joinReq.invite_link?.name || 'Direct';

      const cleanRaw = rawName.startsWith('AD:') ? rawName.slice(3) : rawName;
      const [adNamePart, clkKey] = cleanRaw.split('|');

      let clickMeta = {};
      if (clkKey) {
        const clkRes = await sbFetch(`saas_clicks?clk_key=eq.${encodeURIComponent(clkKey)}&select=*&limit=1`).catch(() => ({ data: [] }));
        if (Array.isArray(clkRes.data) && clkRes.data[0]) {
          clickMeta = clkRes.data[0];
        }
      }

      let adName = (clickMeta.ad_name || adNamePart || 'Direct').trim();
      if (!/\[(Instagram|Facebook)\]/i.test(adName) && clickMeta.ua) {
        if (/Instagram/i.test(clickMeta.ua)) adName += ' [Instagram]';
        else if (/FBAN|FBAV|Facebook/i.test(clickMeta.ua)) adName += ' [Facebook]';
      }

      const insertRes = await sbFetch('saas_requests', {
        method: 'POST',
        headers: { 'Prefer': 'return=minimal' },
        body: JSON.stringify([{
          page_slug: slug,
          ad_name: adName,
          user_telegram_id: user.id,
          user_full_name: [user.first_name, user.last_name].filter(Boolean).join(' '),
          user_username: user.username ? `@${user.username}` : 'No Username'
        }])
      });

      if (!insertRes.ok) {
        return res.status(200).json({ ok: true, duplicate: true });
      }

      if (page.pixel_id && page.capi_token) {
        const userData = { external_id: [String(user.id)] };
        if (clickMeta.fbp) userData.fbp = clickMeta.fbp;
        if (clickMeta.fbc) userData.fbc = clickMeta.fbc;
        if (clickMeta.ip) userData.client_ip_address = clickMeta.ip;
        if (clickMeta.ua) userData.client_user_agent = clickMeta.ua;

        const nowSec = Math.floor(Date.now() / 1000);
        const sourceUrl = clickMeta.source_url || `https://${req.headers.host}/p/${slug}`;

        try {
          await fetch(`https://graph.facebook.com/v19.0/${page.pixel_id.trim()}/events?access_token=${page.capi_token.trim()}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              data: [
                {
                  event_name: 'Subscribe',
                  event_time: nowSec,
                  event_id: `sub_${slug}_${user.id}`,
                  action_source: 'website',
                  event_source_url: sourceUrl,
                  user_data: userData,
                  custom_data: { value: 0.00, currency: 'INR', ad_name: adName, channel: page.channel_title }
                },
                {
                  event_name: 'Lead',
                  event_time: nowSec,
                  event_id: `lead_${slug}_${user.id}`,
                  action_source: 'website',
                  event_source_url: sourceUrl,
                  user_data: userData,
                  custom_data: { ad_name: adName, channel: page.channel_title }
                }
              ]
            })
          });
        } catch (e) {}
      }
    }
    return res.status(200).json({ ok: true });
  }

  // 3. Fast Parallel Invite Link Generator
  if (action === 'get_invite' && req.method === 'POST') {
    if (page.slug === 'preview') {
      return res.status(200).json({ invite_link: 'https://t.me/telegram' });
    }
    const { ad_name, fbp, fbc, source_url, is_bot } = req.body || {};
    if (is_bot) return res.status(403).json({ error: 'Bot blocked' });

    const clientIp = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const clientUa = req.headers['user-agent'] || '';

    let fullAdName = String(ad_name || 'Direct').replace(/\|/g, '').trim();
    if (!/\[(Instagram|Facebook)\]/i.test(fullAdName)) {
      if (/Instagram/i.test(clientUa)) fullAdName += ' [Instagram]';
      else if (/FBAN|FBAV|Facebook/i.test(clientUa)) fullAdName += ' [Facebook]';
    }

    const shortTgAd = fullAdName.replace(/\s*\[(Instagram|Facebook)\]/i, '').slice(0, 20) || 'Direct';
    const clkKey = Math.random().toString(36).slice(2, 9);

    try {
      const [, tgRes] = await Promise.all([
        sbFetch('saas_clicks', {
          method: 'POST',
          body: JSON.stringify([{
            clk_key: clkKey,
            page_slug: slug,
            ad_name: fullAdName.slice(0, 60),
            fbp: fbp || '',
            fbc: fbc || '',
            ip: clientIp,
            ua: clientUa,
            source_url: source_url || ''
          }])
        }).catch(() => {}),
        fetch(`https://api.telegram.org/bot${page.bot_token}/createChatInviteLink`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: page.channel_id,
            name: `AD:${shortTgAd}|${clkKey}`.slice(0, 32),
            creates_join_request: true
          })
        })
      ]);

      const tgData = await tgRes.json();
      if (tgData.ok) {
        return res.status(200).json({ invite_link: tgData.result.invite_link });
      }
      return res.status(400).json({ error: 'Invite link error' });
    } catch (e) {
      return res.status(500).json({ error: 'Server error' });
    }
  }

  // 4. Auto-Refresh Telegram Channel DP (Prevents expired Telegram file URLs from breaking)
  let liveDpUrl = page.dp_url || '';
  if (page.bot_token && page.channel_id && (!liveDpUrl || liveDpUrl.includes('api.telegram.org/file/'))) {
    try {
      const chatRes = await fetch(`https://api.telegram.org/bot${page.bot_token}/getChat?chat_id=${encodeURIComponent(page.channel_id)}`);
      const chatData = await chatRes.json();
      const fileId = chatData?.result?.photo?.big_file_id || chatData?.result?.photo?.small_file_id;
      if (fileId) {
        const fileRes = await fetch(`https://api.telegram.org/bot${page.bot_token}/getFile?file_id=${encodeURIComponent(fileId)}`);
        const fileData = await fileRes.json();
        if (fileData?.ok && fileData?.result?.file_path) {
          const freshUrl = `https://api.telegram.org/file/bot${page.bot_token}/${fileData.result.file_path}`;
          if (freshUrl !== liveDpUrl) {
            liveDpUrl = freshUrl;
            sbFetch(`saas_pages?slug=eq.${encodeURIComponent(page.slug)}`, {
              method: 'PATCH',
              body: JSON.stringify({ dp_url: freshUrl })
            }).catch(() => {});
          }
        }
      }
    } catch (e) {}
  }

  const activeThemeId = Number(preview_theme || page.theme_id) || 1;
  const t = THEMES[activeThemeId] || THEMES[1];
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(page.channel_title || 'TG')}&background=1d4ed8&color=fff&bold=true&size=256`;
  const dpSrc = liveDpUrl || fallbackAvatar;

  let topHeaderHtml = '';
  let heroMediaHtml = '';
  let extraBodyHtml = '';

  if (t.layout === 'story') {
    heroMediaHtml = `<div class="story-bg" style="background-image:url('${dpSrc}');"></div><div class="story-grad"></div>`;
    topHeaderHtml = `<div class="story-bars"><span></span><span></span><span></span></div>
      <div class="story-top"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><div><b>${page.channel_title}</b><small>Official Telegram Channel</small></div></div>`;
  } else if (t.layout === 'sheet') {
    topHeaderHtml = `<div class="sheet-banner" style="background:${t.btn};"><span class="pill-tag">● Official channel</span></div>`;
    heroMediaHtml = `<div class="dp-box ${t.dpAnim} sheet-dp"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
  } else if (t.layout === 'pulse') {
    topHeaderHtml = `<div class="pulse-bar"><div class="p-left"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><div><b>${page.channel_title}</b><small>OFFICIAL CHANNEL</small></div></div><span class="live-pill"><i class="blink-dot"></i> LIVE</span></div>`;
    heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
  } else if (t.layout === 'paper') {
    topHeaderHtml = `<div class="paper-pill"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${page.channel_title}</b><span class="verify-inline">✓</span></div>`;
    heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
    extraBodyHtml = `<div class="paper-grid"><div class="p-card"><b>📘 Structured Lessons</b><small>Clean notes built for quick review.</small></div><div class="p-card"><b>⚡ Daily Updates</b><small>Fresh insights & alerts every day.</small></div></div>`;
  } else if (t.layout === 'lock') {
    topHeaderHtml = `<div class="pill-tag" style="margin-bottom:14px;">● New posts inside</div>`;
    heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
    extraBodyHtml = `<div class="lock-box"><div class="lock-head"><b>Latest posts</b><span>🔒 Members only</span></div><div class="lock-post"><div class="lp-top"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${page.channel_title}</b><span class="pin-tag">PINNED</span></div><div class="blur-line"></div><button class="mini-lock-btn" onclick="handleJoin()">🔒 Join to get →</button></div></div>`;
  } else if (t.layout === 'film') {
    heroMediaHtml = `<div class="film-strip"><div class="film-frame f1"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="film-frame f2"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="film-frame f3"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div></div>`;
  } else {
    heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${page.channel_title} - Official Telegram</title>
  <link rel="preconnect" href="https://t.me">
  <link rel="dns-prefetch" href="https://t.me">
  ${page.pixel_id ? `<script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${page.pixel_id}');
    fbq('track', 'PageView');
  </script>` : ''}
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    body { min-height: 100vh; background: ${t.bg}; color: ${t.text}; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: hidden; position: relative; }
    .card { width: 100%; max-width: 410px; background: ${t.card}; border: 1px solid ${t.accent}33; border-radius: 30px; padding: 26px 20px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,0.22); position: relative; z-index: 2; overflow: hidden; }

    .story-bg { position: fixed; inset: 0; background-size: cover; background-position: center; filter: brightness(0.65); z-index: 0; animation: slowZoom 12s infinite alternate ease-in-out; }
    .story-grad { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.92) 85%); z-index: 1; }
    @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
    .story-bars { display: flex; gap: 5px; margin-bottom: 12px; }
    .story-bars span { flex: 1; height: 3px; background: rgba(255,255,255,0.35); border-radius: 4px; overflow: hidden; position: relative; }
    .story-bars span:first-child::after { content: ''; position: absolute; inset: 0; background: #fff; animati
