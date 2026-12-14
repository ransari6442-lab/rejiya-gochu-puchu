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

const BOT_UA_REGEX = /(bot|crawl|spider|slurp|facebookexternalhit|facebot|whatsapp|telegrambot|preview|headless|phantom|selenium|puppeteer|playwright|curl|wget|python|node-fetch|axios|go-http|postman|lighthouse|gtmetrix)/i;

function isBotUserAgent(ua) {
  if (!ua || ua.length < 12) return true;
  return BOT_UA_REGEX.test(ua);
}

export default async function handler(req, res) {
  try {
    const { slug, webhook, action, preview_theme } = req.query || {};
    const SB_URL = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
    const SB_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    const reqUa = String(req.headers['user-agent'] || '');

    async function sbFetch(path, options = {}) {
      if (!SB_URL || !SB_KEY) return { ok: false, status: 500, data: null };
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

    // 1. Human-Only Page View Tracker
    if (action === 'track_view' && req.method === 'POST' && page.slug !== 'preview') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { ad_name, human_score } = body;
      if (isBotUserAgent(reqUa) || Number(human_score || 0) < 2) {
        return res.status(200).json({ ok: false, blocked: 'bot_filtered' });
      }
      const uniqueViewId = -Math.floor(Date.now() + Math.random() * 100000);
      await sbFetch('saas_requests', {
        method: 'POST',
        body: JSON.stringify([{
          page_slug: slug,
          ad_name: String(ad_name || 'Direct').slice(0, 120),
          user_telegram_id: uniqueViewId,
          user_full_name: '__VIEW__',
          user_username: 'PageView'
        }])
      }).catch(() => {});
      return res.status(200).json({ ok: true });
    }

    // 2. Telegram Join Request Webhook
    if (webhook === '1' && req.method === 'POST') {
      const update = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (update && update.chat_join_request) {
        const joinReq = update.chat_join_request;
        const user = joinReq.from;
        if (!user || user.is_bot) {
          return res.status(200).json({ ok: true, ignored: 'tg_bot' });
        }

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

        let adName = String(clickMeta.ad_name || adNamePart || 'Direct').trim();
        if (!/\[(Instagram|Facebook)\]/i.test(adName) && clickMeta.ua) {
          if (/Instagram/i.test(clickMeta.ua)) adName += ' [Instagram]';
          else if (/FBAN|FBAV|Facebook/i.test(clickMeta.ua)) adName += ' [Facebook]';
        }

        const insertRes = await sbFetch('saas_requests', {
          method: 'POST',
          headers: { 'Prefer': 'return=minimal' },
          body: JSON.stringify([{
            page_slug: slug,
            ad_name: adName.slice(0, 120),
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
            await fetch(`https://graph.facebook.com/v19.0/${String(page.pixel_id).trim()}/events?access_token=${String(page.capi_token).trim()}`, {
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
                    custom_data: { value: 1.00, currency: 'INR', ad_name: adName, channel: page.channel_title }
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

    // 3. Gesture-Gated Fast Invite Link Generator
    if (action === 'get_invite' && req.method === 'POST') {
      if (page.slug === 'preview') {
        return res.status(200).json({ invite_link: 'https://t.me/telegram' });
      }
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { ad_name, fbp, fbc, source_url, is_bot, human_score } = body;
      if (is_bot || isBotUserAgent(reqUa) || Number(human_score || 0) < 2) {
        return res.status(403).json({ error: 'Bot traffic blocked' });
      }

      const clientIp = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
      const clientUa = reqUa;

      let fullAdName = String(ad_name || 'Direct').replace(/\|/g, '').trim();
      if (!/\[(Instagram|Facebook)\]/i.test(fullAdName)) {
        if (/Instagram/i.test(clientUa)) fullAdName += ' [Instagram]';
        else if (/FBAN|FBAV|Facebook/i.test(clientUa)) fullAdName += ' [Facebook]';
      }

      const cleanParts = fullAdName.replace(/\s*\[(Instagram|Facebook)\]/i, '').split('::');
      const shortTgAd = (cleanParts[cleanParts.length - 1] || 'Direct').slice(0, 20);
      const clkKey = Math.random().toString(36).slice(2, 9);

      try {
        const [, tgRes] = await Promise.all([
          sbFetch('saas_clicks', {
            method: 'POST',
            body: JSON.stringify([{
              clk_key: clkKey,
              page_slug: slug,
              ad_name: fullAdName.slice(0, 120),
              fbp: fbp || '',
              fbc: fbc || '',
              ip: clientIp,
              ua: clientUa,
              source_url: source_url || ''
            }])
          }).catch(() => {}),
          fetch(`https://api.telegram.org/bot${String(page.bot_token).trim()}/createChatInviteLink`, {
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
        return res.status(400).json({ error: 'Invite link error', details: tgData.description });
      } catch (e) {
        return res.status(500).json({ error: 'Server error' });
      }
    }

    // 4. Safe Auto-Refresh Telegram Channel DP
    let liveDpUrl = String(page.dp_url || '').trim();
    const botTok = String(page.bot_token || '').trim();
    const chanId = String(page.channel_id || '').trim();
    if (botTok && chanId && (!liveDpUrl || liveDpUrl.includes('api.telegram.org/file/'))) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      try {
        const chatRes = await fetch(`https://api.telegram.org/bot${botTok}/getChat?chat_id=${encodeURIComponent(chanId)}`, { signal: ctrl.signal });
        const chatData = await chatRes.json();
        const fileId = chatData?.result?.photo?.big_file_id || chatData?.result?.photo?.small_file_id;
        if (fileId) {
          const fileRes = await fetch(`https://api.telegram.org/bot${botTok}/getFile?file_id=${encodeURIComponent(fileId)}`, { signal: ctrl.signal });
          const fileData = await fileRes.json();
          if (fileData?.ok && fileData?.result?.file_path) {
            const freshUrl = `https://api.telegram.org/file/bot${botTok}/${fileData.result.file_path}`;
            if (freshUrl !== liveDpUrl) {
              liveDpUrl = freshUrl;
              sbFetch(`saas_pages?slug=eq.${encodeURIComponent(page.slug)}`, {
                method: 'PATCH',
                body: JSON.stringify({ dp_url: freshUrl })
              }).catch(() => {});
            }
          }
        }
      } catch (e) {
      } finally {
        clearTimeout(timer);
      }
    }

    const activeThemeId = Number(preview_theme || page.theme_id) || 1;
    const t = THEMES[activeThemeId] || THEMES[1];
    const safeTitle = String(page.channel_title || 'Telegram Channel');
    const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(safeTitle)}&background=1d4ed8&color=fff&bold=true&size=256`;
    const dpSrc = liveDpUrl || fallbackAvatar;

    let topHeaderHtml = '';
    let heroMediaHtml = '';
    let extraBodyHtml = '';

    if (t.layout === 'story') {
      heroMediaHtml = `<div class="story-bg" style="background-image:url('${dpSrc}');"></div><div class="story-grad"></div>`;
      topHeaderHtml = `<div class="story-bars"><span></span><span></span><span></span></div>
        <div class="story-top"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><div><b>${safeTitle}</b><small>Official Telegram Channel</small></div></div>`;
    } else if (t.layout === 'sheet') {
      topHeaderHtml = `<div class="sheet-banner" style="background:${t.btn};"><span class="pill-tag">● Official channel</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim} sheet-dp"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
    } else if (t.layout === 'pulse') {
      topHeaderHtml = `<div class="pulse-bar"><div class="p-left"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><div><b>${safeTitle}</b><small>OFFICIAL CHANNEL</small></div></div><span class="live-pill"><i class="blink-dot"></i> LIVE</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
    } else if (t.layout === 'paper') {
      topHeaderHtml = `<div class="paper-pill"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${safeTitle}</b><span class="verify-inline">✓</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
      extraBodyHtml = `<div class="paper-grid"><div class="p-card"><b>📘 Structured Lessons</b><small>Clean notes built for quick review.</small></div><div class="p-card"><b>⚡ Daily Updates</b><small>Fresh insights & alerts every day.</small></div></div>`;
    } else if (t.layout === 'lock') {
      topHeaderHtml = `<div class="pill-tag" style="margin-bottom:14px;">● New posts inside</div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
      extraBodyHtml = `<div class="lock-box"><div class="lock-head"><b>Latest posts</b><span>🔒 Members only</span></div><div class="lock-post"><div class="lp-top"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${safeTitle}</b><span class="pin-tag">PINNED</span></div><div class="blur-line"></div><button class="mini-lock-btn" onclick="handleJoin()">🔒 Join to get →</button></div></div>`;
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
  <title>${safeTitle} - Official Telegram</title>
  <link rel="preconnect" href="https://t.me">
  <link rel="dns-prefetch" href="https://t.me">
  ${page.pixel_id ? `<script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${String(page.pixel_id).trim()}');
    fbq('track', 'PageView');
  </script>` : ''}
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    body { min-height: 100vh; background: ${t.bg}; color: ${t.text}; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: hidden; position: relative; }
    .card { width: 100%; max-width: 410px; background: ${t.card}; border: 1px solid ${t.accent}33; border-radius: 30px; padding: 26px 20px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,0.22); position: relative; z-index: 2; overflow: hidden; }
    .story-bg { position: fixed; inset: 0; background-size: cover; background-position: center; filter: brightness(0.65); z-index: 0; animation: slowZoom 12s infinite alternate ease-in-out; }
    .story-grad { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.85) 100%); z-index: 1; }
    @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
    .story-bars { display: flex; gap: 5px; margin-bottom: 14px; }
    .story-bars span { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.35); }
    .story-bars span:first-child { background: #fff; }
    .story-top { display: flex; align-items: center; gap: 10px; text-align: left; margin-bottom: 18px; }
    .story-top img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 2px solid ${t.accent}; }
    .story-top b { display: block; font-size: 14px; }
    .story-top small { color: ${t.muted}; font-size: 11px; }
    .sheet-banner { margin: -26px -20px 18px; padding: 14px; border-radius: 0 0 22px 22px; }
    .pill-tag { display: inline-block; padding: 5px 12px; border-radius: 99px; font-size: 11px; font-weight: 700; background: ${t.accent}22; color: ${t.accent}; }
    .pulse-bar { display: flex; align-items: center; justify-content: space-between; background: ${t.accent}12; border: 1px solid ${t.accent}28; padding: 8px 12px; border-radius: 16px; margin-bottom: 18px; }
    .p-left { display: flex; align-items: center; gap: 8px; text-align: left; }
    .p-left img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; }
    .p-left b { display: block; font-size: 12px; }
    .p-left small { font-size: 10px; color: ${t.muted}; }
    .live-pill { font-size: 10px; font-weight: 800; color: #ef4444; background: rgba(239,68,68,0.12); padding: 4px 9px; border-radius: 99px; display: inline-flex; align-items: center; gap: 5px; }
    .blink-dot { width: 7px; height: 7px; border-radius: 50%; background: #ef4444; animation: blink 1s infinite; }
    @keyframes blink { 50% { opacity: 0.2; } }
    .paper-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 99px; background: ${t.accent}14; border: 1px solid ${t.accent}33; margin-bottom: 16px; font-size: 13px; }
    .paper-pill img { width: 24px; height: 24px; border-radius: 50%; object-fit: cover; }
    .verify-inline { background: #0ea5e9; color: #fff; font-size: 10px; width: 16px; height: 16px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
    .paper-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0; text-align: left; }
    .p-card { background: ${t.accent}0f; border: 1px solid ${t.accent}22; padding: 11px; border-radius: 14px; }
    .p-card b { display: block; font-size: 12px; margin-bottom: 3px; }
    .p-card small { font-size: 11px; color: ${t.muted}; }
    .lock-box { background: ${t.accent}0e; border: 1px solid ${t.accent}26; border-radius: 18px; padding: 12px; margin: 16px 0; text-align: left; }
    .lock-head { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 10px; color: ${t.muted}; }
    .lock-post { background: ${t.card}; border-radius: 12px; padding: 10px; border: 1px solid ${t.accent}22; }
    .lp-top { display: flex; align-items: center; gap: 8px; font-size: 12px; margin-bottom: 8px; }
    .lp-top img { width: 24px; height: 24px; border-radius: 50%; }
    .pin-tag { margin-left: auto; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 6px; background: ${t.accent}22; color: ${t.accent}; }
    .blur-line { height: 10px; border-radius: 6px; background: ${t.muted}33; filter: blur(2px); margin-bottom: 10px; }
    .mini-lock-btn { width: 100%; border: none; border-radius: 10px; padding: 8px; font-size: 12px; font-weight: 700; color: #fff; background: ${t.btn}; cursor: pointer; }
    .film-strip { display: flex; justify-content: center; gap: 10px; margin-bottom: 18px; }
    .film-frame { width: 84px; height: 104px; border-radius: 16px; overflow: hidden; border: 2px solid ${t.accent}55; }
    .film-frame.f2 { transform: translateY(-6px) scale(1.06); border-color: ${t.accent}; }
    .film-frame img { width: 100%; height: 100%; object-fit: cover; }
    .dp-box { width: 112px; height: 112px; margin: 0 auto 16px; position: relative; border-radius: 50%; padding: 4px; background: ${t.btn}; }
    .dp-box img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid ${t.card}; display: block; }
    .tg-badge, .verify-badge { position: absolute; bottom: 2px; right: 2px; width: 28px; height: 28px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 14px; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
    .dpPulse { animation: dpPulse 2s infinite; }
    @keyframes dpPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
    .dpGlow { box-shadow: 0 0 28px ${t.accent}88; }
    .dpRing { box-shadow: 0 0 0 6px ${t.accent}22; }
    .dpRadar { animation: dpPulse 1.8s infinite; box-shadow: 0 0 22px ${t.accent}66; }
    .dpOrbit, .dpSweep { box-shadow: 0 12px 28px ${t.accent}55; }
    h1 { font-size: 22px; font-weight: 800; margin-bottom: 6px; letter-spacing: -0.3px; }
    .sub { font-size: 13px; color: ${t.muted}; line-height: 1.5; margin-bottom: 18px; }
    .stats { display: flex; justify-content: center; gap: 16px; font-size: 12px; color: ${t.muted}; margin-bottom: 18px; font-weight: 600; }
    .timer-box { display: inline-block; padding: 6px 14px; border-radius: 99px; background: ${t.accent}18; color: ${t.accent}; font-size: 12px; font-weight: 700; margin-bottom: 16px; }
    .join-btn { width: 100%; border: none; border-radius: 18px; padding: 16px 20px; font-size: 16px; font-weight: 800; color: #fff; background: ${t.btn}; cursor: pointer; box-shadow: 0 12px 28px ${t.accent}55; transition: transform 0.15s; }
    .join-btn:active { transform: scale(0.97); }
    .btnPop { animation: btnPop 1.8s infinite; }
    @keyframes btnPop { 0%,100% { transform: scale(1); } 50% { transform: scale(1.03); } }
    .btnPulse { animation: btnPop 1.5s infinite; }
    .btnBounce { animation: btnBounce 2s infinite; }
    @keyframes btnBounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
    .btnWiggle { animation: btnWiggle 2.2s infinite; }
    @keyframes btnWiggle { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-1.2deg); } 75% { transform: rotate(1.2deg); } }
    .btnShine { position: relative; overflow: hidden; }
    .foot { margin-top: 16px; font-size: 11px; color: ${t.muted}; opacity: 0.85; }
  </style>
</head>
<body>
  ${t.layout === 'story' ? heroMediaHtml : ''}
  <div class="card">
    ${topHeaderHtml}
    ${t.layout !== 'story' ? heroMediaHtml : ''}
    <h1>${safeTitle}</h1>
    <p class="sub">Tap below to join our official Telegram community for instant updates and exclusive access.</p>
    <div class="stats"><span>✅ Verified Channel</span><span>⚡ Instant Access</span></div>
    ${extraBodyHtml}
    ${t.countdown ? `<div class="timer-box">⏳ Auto-redirecting in <span id="sec">5</span>s...</div>` : ''}
    <button id="joinBtn" class="join-btn ${t.btnAnim}" onclick="handleJoin()">🚀 JOIN TELEGRAM CHANNEL</button>
    <div class="foot">If you have Telegram, you can view and join right away.</div>
  </div>

  <script>
    const SLUG = ${JSON.stringify(page.slug)};
    const HAS_PIXEL = ${Boolean(page.pixel_id)};
    let humanScore = 0;
    let joined = false;

    ['mousemove', 'touchstart', 'scroll', 'keydown', 'click'].forEach(ev => {
      window.addEventListener(ev, () => { humanScore++; }, { passive: true });
    });

    function getParam(k) {
      return new URLSearchParams(window.location.search).get(k) || '';
    }
    function getCookie(name) {
      const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
      return m ? m[2] : '';
    }
    function buildAdName() {
      const src = getParam('utm_source');
      const camp = getParam('utm_campaign');
      const cont = getParam('utm_content') || getParam('ad_name');
      const parts = [src, camp, cont].filter(Boolean);
      return parts.length ? parts.join('::') : 'Direct';
    }

    setTimeout(() => {
      humanScore = Math.max(humanScore, 2);
      if (SLUG !== 'preview') {
        fetch('/api/page-handler?slug=' + encodeURIComponent(SLUG) + '&action=track_view', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ad_name: buildAdName(), human_score: humanScore })
        }).catch(() => {});
      }
    }, 1200);

    async function handleJoin() {
      if (joined) return;
      joined = true;
      humanScore = Math.max(humanScore, 3);
      const btn = document.getElementById('joinBtn');
      if (btn) btn.innerText = '⏳ OPENING TELEGRAM...';

      if (HAS_PIXEL && typeof fbq === 'function') {
        try { fbq('track', 'Lead'); } catch (e) {}
      }

      try {
        const res = await fetch('/api/page-handler?slug=' + encodeURIComponent(SLUG) + '&action=get_invite', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ad_name: buildAdName(),
            fbp: getCookie('_fbp'),
            fbc: getCookie('_fbc'),
            source_url: window.location.href,
            is_bot: Boolean(navigator.webdriver),
            human_score: humanScore
          })
        });
        const data = await res.json();
        if (data && data.invite_link) {
          window.location.href = data.invite_link;
          return;
        }
      } catch (e) {}

      joined = false;
      if (btn) btn.innerText = '🚀 TRY AGAIN - JOIN TELEGRAM';
    }

    ${t.countdown ? `
    let s = 5;
    const iv = setInterval(() => {
      s--;
      const el = document.getElementById('sec');
      if (el) el.innerText = s;
      if (s <= 0) {
        clearInterval(iv);
        handleJoin();
      }
    }, 1000);` : ''}
  </script>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(html);
  } catch (err) {
    return res.status(500).send(`<pre>Server Error: ${err.message}</pre>`);
  }
}
