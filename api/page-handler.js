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
    const SB_URL = (process.env.SUPABASE_URL || '').trim();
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

    // 1. Human-Only Page View Tracker (Blocks crawlers, headless browsers & automated hits)
    if (action === 'track_view' && req.method === 'POST' && page.slug !== 'preview') {
      const { ad_name, human_score } = req.body || {};
      if (isBotUserAgent(reqUa) || Number(human_score || 0) < 2) {
        return res.status(200).json({ ok: false, blocked: 'bot_filtered' });
      }
      const uniqueViewId = -Math.floor(Date.now() + Math.random() * 100000);
      await sbFetch('saas_requests', {
        method: 'POST',
        body: JSON.stringify([{
          page_slug: slug,
          ad_name: String(ad_name || 'Direct').slice(0, 60),
          user_telegram_id: uniqueViewId,
          user_full_name: '__VIEW__',
          user_username: 'PageView'
        }])
      }).catch(() => {});
      return res.status(200).json({ ok: true });
    }

    // 2. Telegram Join Request Webhook (Verified human join -> Supabase -> Meta CAPI)
    if (webhook === '1' && req.method === 'POST') {
      const update = req.body;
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
            ad_name: adName,
            user_telegram_id: user.id,
            user_full_name: [user.first_name, user.last_name].filter(Boolean).join(' '),
            user_username: user.username ? `@${user.username}` : 'No Username'
          }])
        });

        if (!insertRes.ok) {
          return res.status(200).json({ ok: true, duplicate: true });
        }

        // High-EMQ Meta CAPI Event Dispatch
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

    // 3. Gesture-Gated Fast Invite Link Generator (Blocks bots from generating invite links)
    if (action === 'get_invite' && req.method === 'POST') {
      if (page.slug === 'preview') {
        return res.status(200).json({ invite_link: 'https://t.me/telegram' });
      }
      const { ad_name, fbp, fbc, source_url, is_bot, human_score } = req.body || {};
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
        return res.status(400).json({ error: 'Invite link error' });
      } catch (e) {
        return res.status(500).json({ error: 'Server error' });
      }
    }

    // 4. Safe Auto-Refresh Telegram Channel DP (with 2.5s timeout)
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
    .story-grad { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.92) 85%); z-index: 1; }
    @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
    .story-bars { display: flex; gap: 5px; margin-bottom: 12px; }
    .story-bars span { flex: 1; height: 3px; background: rgba(255,255,255,0.35); border-radius: 4px; overflow: hidden; position: relative; }
    .story-bars span:first-child::after { content: ''; position: absolute; inset: 0; background: #fff; animation: barFill 4s infinite linear; }
    @keyframes barFill { from { width: 0%; } to { width: 100%; } }
    .story-top { display: flex; align-items: center; gap: 10px; text-align: left; margin-bottom: 150px; }
    .story-top img { width: 38px; height: 38px; border-radius: 50%; border: 2px solid #fff; object-fit: cover; }
    .story-top b { display: block; font-size: 14px; }
    .story-top small { font-size: 11px; opacity: 0.8; }

    .sheet-banner { margin: -26px -20px 0; height: 115px; padding-top: 18px; border-radius: 0 0 28px 28px; }
    .sheet-dp { margin-top: -54px !important; }

    .pulse-bar { display: flex; justify-content: space-between; align-items: center; background: rgba(125,125,125,0.08); padding: 8px 12px; border-radius: 16px; margin-bottom: 18px; }
    .p-left { display: flex; align-items: center; gap: 8px; text-align: left; }
    .p-left img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
    .p-left b { display: block; font-size: 12.5px; }
    .p-left small { font-size: 9.5px; opacity: 0.7; letter-spacing: 0.6px; }
    .live-pill { background: #ef4444; color: #fff; font-size: 10.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 0 12px #ef4444aa; }
    .blink-dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: blink 1s infinite; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

    .paper-pill { display: inline-flex; align-items: center; gap: 8px; background: rgba(125,125,125,0.09); padding: 6px 14px 6px 6px; border-radius: 999px; margin-bottom: 16px; font-size: 13px; }
    .paper-pill img { width: 26px; height: 26px; border-radius: 50%; object-fit: cover; }
    .verify-inline { background: #3b82f6; color: #fff; width: 16px; height: 16px; border-radius: 50%; font-size: 10px; display: inline-flex; align-items: center; justify-content: center; }

    .film-strip { display: flex; justify-content: center; gap: 8px; margin: 6px 0 20px; padding: 10px 4px; border-top: 2px dashed ${t.accent}55; border-bottom: 2px dashed ${t.accent}55; }
    .film-frame { width: 96px; height: 96px; border-radius: 12px; overflow: hidden; border: 2px solid ${t.accent}; box-shadow: 0 8px 20px rgba(0,0,0,0.4); }
    .film-frame img { width: 100%; height: 100%; object-fit: cover; }
    .f1 { transform: rotate(-4deg); animation: floatF1 3s infinite alternate ease-in-out; }
    .f2 { transform: translateY(-4px); animation: floatF2 2.8s infinite alternate ease-in-out; }
    .f3 { transform: rotate(4deg); animation: floatF3 3.2s infinite alternate ease-in-out; }
    @keyframes floatF1 { to { transform: rotate(-1deg) translateY(-4px); } }
    @keyframes floatF2 { to { transform: translateY(3px) scale(1.03); } }
    @keyframes floatF3 { to { transform: rotate(1deg) translateY(-4px); } }

    .dp-box { width: 112px; height: 112px; margin: 0 auto 16px; border-radius: 50%; position: relative; padding: 4px; border: 3px solid ${t.accent}; }
    .dp-box img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; }
    .tg-badge, .verify-badge { position: absolute; bottom: 2px; right: 2px; width: 28px; height: 28px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center; border: 2.5px solid #fff; }

    .dpSweep { overflow: hidden; box-shadow: 0 0 24px ${t.accent}66; }
    .dpSweep::after { content: ''; position: absolute; top: -50%; left: -75%; width: 50%; height: 200%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent); transform: rotate(25deg); animation: sweep 2.6s infinite; }
    @keyframes sweep { 0% { left: -75%; } 60%, 100% { left: 140%; } }

    .dpRadar { animation: radarPulse 2s infinite; }
    @keyframes radarPulse { 0% { box-shadow: 0 0 0 0 ${t.accent}88; } 70% { box-shadow: 0 0 0 18px rgba(0,0,0,0); } 100% { box-shadow: 0 0 0 0 rgba(0,0,0,0); } }

    .dpRing { animation: glowBreath 2.4s infinite alternate ease-in-out; }
    @keyframes glowBreath { from { box-shadow: 0 0 10px ${t.accent}55; transform: scale(0.98); } to { box-shadow: 0 0 28px ${t.accent}cc; transform: scale(1.03); } }

    .dpOrbit::before { content: ''; position: absolute; inset: -7px; border-radius: 50%; border: 2px dashed ${t.accent}; animation: spinOrbit 8s linear infinite; }
    @keyframes spinOrbit { to { transform: rotate(360deg); } }

    .pill-tag { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; background: ${t.accent}1a; color: ${t.accent}; margin-bottom: 10px; }
    h1 { font-size: 25px; font-weight: 900; margin-bottom: 8px; letter-spacing: 0.3px; }
    .desc { font-size: 13.5px; color: ${t.muted}; line-height: 1.5; margin-bottom: 16px; }

    .trust-row { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .trust-pill { font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: rgba(125,125,125,0.1); color: ${t.text}; }

    .cta-btn { width: 100%; border: none; border-radius: 20px; padding: 14px 16px; background: ${t.btn}; color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 12px 28px ${t.accent}55; position: relative; overflow: hidden; text-align: left; }
    .cta-left { display: flex; align-items: center; gap: 12px; }
    .cta-icon { width: 38px; height: 38px; border-radius: 12px; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-size: 18px; }
    .cta-title { font-size: 16.5px; font-weight: 800; display: block; }
    .cta-sub { font-size: 11.5px; opacity: 0.9; display: block; margin-top: 1px; }
    .cta-arrow { width: 30px; height: 30px; border-radius: 50%; background: #fff; color: #0f172a; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; }

    .btnPop { animation: popBeat 1.5s infinite ease-in-out; }
    @keyframes popBeat { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.045); } }

    .btnWiggle { animation: wiggleShake 2.2s infinite ease-in-out; }
    @keyframes wiggleShake { 0%, 70%, 100% { transform: rotate(0deg); } 75% { transform: rotate(-1.6deg) scale(1.02); } 82% { transform: rotate(1.6deg) scale(1.02); } 89% { transform: rotate(-1deg); } 95% { transform: rotate(1deg); } }

    .btnBounce { animation: gentleBounce 1.8s infinite ease-in-out; }
    @keyframes gentleBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }

    .btnShine::after { content: ''; position: absolute; top: 0; left: -80%; width: 45%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent); transform: skewX(-20deg); animation: btnLight 2.4s infinite; }
    @keyframes btnLight { 0% { left: -80%; } 55%, 100% { left: 135%; } }

    .btnPulse { animation: btnGlow 1.7s infinite; }
    @keyframes btnGlow { 0% { box-shadow: 0 0 0 0 ${t.accent}99; } 70% { box-shadow: 0 0 0 14px rgba(0,0,0,0); } 100% { box-shadow: 0 0 0 0 rgba(0,0,0,0); } }

    .steps-line { margin-top: 14px; font-size: 12px; color: ${t.muted}; font-weight: 600; }
    .steps-line b { background: ${t.accent}; color: #fff; padding: 1px 6px; border-radius: 999px; font-size: 10.5px; }
    .status-line { margin-top: 8px; font-size: 12px; color: ${t.muted}; }
    .status-line b { color: #10b981; }
    .timer-pill { display: inline-block; margin-top: 10px; padding: 6px 14px; border-radius: 999px; background: rgba(125,125,125,0.1); font-size: 12px; font-weight: 700; }

    .paper-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; text-align: left; }
    .p-card { background: rgba(125,125,125,0.07); padding: 10px; border-radius: 12px; }
    .p-card b { display: block; font-size: 11.5px; margin-bottom: 3px; }
    .p-card small { font-size: 10.5px; color: ${t.muted}; }

    .lock-box { margin-top: 16px; background: rgba(125,125,125,0.06); border-radius: 16px; padding: 12px; text-align: left; }
    .lock-head { display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 8px; color: ${t.muted}; }
    .lock-post { background: ${t.card}; border: 1px solid ${t.accent}22; border-radius: 12px; padding: 10px; text-align: center; }
    .lp-top { display: flex; align-items: center; gap: 6px; font-size: 11.5px; margin-bottom: 8px; }
    .lp-top img { width: 20px; height: 20px; border-radius: 50%; }
    .pin-tag { margin-left: auto; font-size: 9.5px; background: ${t.accent}22; color: ${t.accent}; padding: 2px 6px; border-radius: 6px; font-weight: 800; }
    .blur-line { height: 10px; background: rgba(125,125,125,0.18); border-radius: 6px; filter: blur(2px); margin-bottom: 10px; }
    .mini-lock-btn { background: ${t.btn}; color: #fff; border: none; padding: 7px 14px; border-radius: 999px; font-size: 11.5px; font-weight: 700; cursor: pointer; }

    .disclaimer { margin-top: 16px; font-size: 10.5px; color: ${t.muted}; opacity: 0.75; line-height: 1.4; }
  </style>
</head>
<body>
  ${t.layout === 'story' ? heroMediaHtml : ''}
  <div class="card">
    ${topHeaderHtml}
    ${t.layout !== 'story' ? heroMediaHtml : ''}
    ${t.layout !== 'pulse' && t.layout !== 'paper' && t.layout !== 'lock' ? `<div class="pill-tag">OFFICIAL TELEGRAM CHANNEL</div>` : ''}
    <h1>${safeTitle}</h1>
    <p class="desc">Daily updates, clear explanations and an active community — join free on Telegram.</p>

    <div class="trust-row">
      <span class="trust-pill">✓ 100% Free</span>
      <span class="trust-pill">⚡ Instant Join</span>
      <span class="trust-pill">🛡 No Spam</span>
    </div>

    <button id="joinBtn" class="cta-btn ${t.btnAnim}" onclick="handleJoin()">
      <span class="cta-left">
        <span class="cta-icon">✈</span>
        <span>
          <span class="cta-title">Join Channel Now</span>
          <span class="cta-sub">Free · 1 tap · Opens in Telegram</span>
        </span>
      </span>
      <span class="cta-arrow">→</span>
    </button>

    <div class="steps-line"><b>1</b> Tap Join &nbsp;→&nbsp; <b>2</b> Tap Request to Join</div>
    <div class="status-line">Status: <b>Ready</b> • opens in Telegram</div>
    ${t.countdown ? `<div class="timer-pill">Opening Telegram in <span id="secNum" style="color:${t.accent};">2</span>s...</div>` : ''}
    ${extraBodyHtml}
    <div class="disclaimer">Educational content only — not financial advice. © 2026 ${safeTitle} • Not affiliated with Telegram</div>
  </div>

  <script>
    const params = new URLSearchParams(window.location.search);
    const ua = navigator.userAgent || '';
    const rawSrc = (params.get('utm_source') || params.get('placement') || params.get('src') || '').toLowerCase();
    let socialPlatform = 'Direct';
    if (rawSrc.includes('ig') || rawSrc.includes('insta') || /Instagram/i.test(ua)) {
      socialPlatform = 'Instagram';
    } else if (rawSrc.includes('fb') || rawSrc.includes('face') || /FBAN|FBAV|Facebook/i.test(ua)) {
      socialPlatform = 'Facebook';
    }
    const baseAd = params.get('utm_content') || params.get('ad') || params.get('utm_campaign') || 'Direct';
    const adName = socialPlatform !== 'Direct' ? baseAd + ' [' + socialPlatform + ']' : baseAd;

    const isHeadless = Boolean(navigator.webdriver) || !navigator.languages || navigator.languages.length === 0;
    const isPreview = ${page.slug === 'preview' ? 'true' : 'false'};
    let humanScore = isHeadless ? 0 : 1;
    let viewLogged = false;
    let preloadedLink = null;
    let preloadPromise = null;

    function getCookie(name) {
      const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
      return m ? decodeURIComponent(m[2]) : '';
    }

    function getFbc() {
      const cookieFbc = getCookie('_fbc');
      if (cookieFbc) return cookieFbc;
      const fbclid = params.get('fbclid');
      return fbclid ? 'fb.1.' + Date.now() + '.' + fbclid : '';
    }

    function fetchInviteInBackground() {
      if (isHeadless || isPreview) return Promise.resolve(isPreview ? 'https://t.me/telegram' : null);
      if (preloadPromise) return preloadPromise;
      preloadPromise = fetch('/api/page-handler?slug=${page.slug}&action=get_invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ad_name: adName,
          fbp: getCookie('_fbp'),
          fbc: getFbc(),
          source_url: window.location.href,
          is_bot: isHeadless,
          human_score: Math.max(humanScore, 2)
        })
      })
      .then(r => r.json())
      .then(d => {
        if (d && d.invite_link) preloadedLink = d.invite_link;
        return preloadedLink;
      })
      .catch(() => null);
      return preloadPromise;
    }

    function verifyHumanAndPreload() {
      if (isHeadless) return;
      humanScore = 3;
      if (!viewLogged && !isPreview) {
        viewLogged = true;
        fetch('/api/page-handler?slug=${page.slug}&action=track_view', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ad_name: adName, human_score: humanScore })
        }).catch(() => {});
      }
      fetchInviteInBackground();
    }

    // Trigger preload & view logging on first real human touch/scroll/pointer, or after 900ms real dwell time
    ['touchstart', 'pointerdown', 'scroll', 'mousemove'].forEach(evt => {
      window.addEventListener(evt, verifyHumanAndPreload, { once: true, passive: true });
    });
    if (!isHeadless) {
      setTimeout(verifyHumanAndPreload, 900);
    }

    const secEl = document.getElementById('secNum');
    if (secEl) {
      let s = 2;
      const iv = setInterval(() => {
        s--;
        if (s <= 0) {
          secEl.textContent = '0';
          clearInterval(iv);
        } else {
          secEl.textContent = String(s);
        }
      }, 1000);
    }

    async function handleJoin() {
      if (isPreview) {
        alert('Preview Mode: In live page, Telegram opens instantly!');
        return;
      }
      humanScore = 5;
      if (preloadedLink) {
        window.location.href = preloadedLink;
        return;
      }
      const btn = document.getElementById('joinBtn');
      btn.querySelector('.cta-title').textContent = 'Opening Telegram...';
      btn.disabled = true;
      const link = await fetchInviteInBackground();
      if (link) {
        window.location.href = link;
      } else {
        btn.querySelector('.cta-title').textContent = 'Join Channel Now';
        btn.disabled = false;
      }
    }
  </script>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html');
    return res.status(200).send(html);
  } catch (err) {
    res.setHeader('Content-Type', 'text/html');
    return res.status(200).send(`<h3 style="font-family:sans-serif;text-align:center;margin-top:40px;">Error: ${String(err?.message || err)}</h3>`);
  }
}
