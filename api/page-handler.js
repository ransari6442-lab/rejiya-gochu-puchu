const THEMES = {
  // 1-8: Featured Poster Layouts
  1:  { name: 'Left-DP Crimson Split', layout: 'left-dp',     bg: 'radial-gradient(circle at top left, #4a0b16 0%, #1a050a 50%, #090306 100%)', card: 'rgba(26,10,16,0.92)', text: '#ffffff', muted: '#fda4af', accent: '#f43f5e', btn: 'linear-gradient(90deg, #e11d48, #be123c)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false },
  2:  { name: 'Right-DP Gold VIP',     layout: 'split-right', bg: 'radial-gradient(circle at top right, #3d2806 0%, #140d02 65%, #090702 100%)', card: 'rgba(24,18,8,0.94)', text: '#fef3c7', muted: '#d6bc8b', accent: '#f59e0b', btn: 'linear-gradient(90deg, #f59e0b, #d97706)', btnAnim: 'btnShine',  dpAnim: 'dpOrbit', countdown: false },
  3:  { name: 'Banner Review Card',    layout: 'hero-banner', bg: 'linear-gradient(180deg, #1e293b 0%, #090d16 100%)', card: '#111827', text: '#f8fafc', muted: '#94a3b8', accent: '#f43f5e', btn: 'linear-gradient(90deg, #f43f5e, #e11d48)', btnAnim: 'btnPulse',  dpAnim: 'dpRing',  countdown: false },
  4:  { name: 'Cyber Minimal Purple',  layout: 'cyber-min',   bg: 'linear-gradient(135deg, #12082b 0%, #0b0618 100%)', card: 'rgba(18,12,34,0.92)', text: '#ffffff', muted: '#c4b5fd', accent: '#a855f7', btn: 'linear-gradient(90deg, #8b5cf6, #06b6d4)', btnAnim: 'btnBounce', dpAnim: 'dpRadar', countdown: false },
  5:  { name: 'Photo Hero Coral',      layout: 'photo-hero',  bg: 'linear-gradient(180deg, #2b1116 0%, #0c0a09 100%)', card: '#171412', text: '#fafaf9', muted: '#d6d3d1', accent: '#fb7185', btn: 'linear-gradient(90deg, #fb7185, #e11d48)', btnAnim: 'btnWiggle', dpAnim: 'dpPulse', countdown: false },
  6:  { name: '3-Step Emerald Flow',   layout: 'steps',       bg: 'radial-gradient(circle at top, #064e3b 0%, #052e22 45%, #020c09 100%)', card: 'rgba(6,36,27,0.94)', text: '#ecfdf5', muted: '#6ee7b7', accent: '#10b981', btn: 'linear-gradient(90deg, #10b981, #059669)', btnAnim: 'btnShine',  dpAnim: 'dpSweep', countdown: false },
  7:  { name: 'VIP Stats Gold Grid',   layout: 'stats-grid',  bg: 'radial-gradient(circle at top, #362507 0%, #140d03 60%, #070502 100%)', card: 'rgba(20,15,6,0.95)', text: '#fef9c3', muted: '#fde047', accent: '#eab308', btn: 'linear-gradient(90deg, #eab308, #ca8a04)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false },
  8:  { name: 'Live Social Feed Blue', layout: 'social-feed', bg: 'linear-gradient(180deg, #0b1b3a 0%, #071022 60%, #03060d 100%)', card: 'rgba(13,22,42,0.94)', text: '#f0f9ff', muted: '#93c5fd', accent: '#3b82f6', btn: 'linear-gradient(90deg, #3b82f6, #6366f1)', btnAnim: 'btnPulse',  dpAnim: 'dpRing',  countdown: false },

  // 9-20: Dark Luxury, Neon & Cyberpunk Variants
  9:  { name: 'Obsidian Gold',         layout: 'vip',         bg: 'radial-gradient(circle at top, #382707 0%, #140e02 55%, #090702 100%)', card: 'rgba(22,16,5,0.94)', text: '#fef3c7', muted: '#d6bc8b', accent: '#f59e0b', btn: 'linear-gradient(90deg, #f59e0b, #b45309)', btnAnim: 'btnShine',  dpAnim: 'dpOrbit', countdown: false },
  10: { name: 'Royal Crimson VIP',     layout: 'left-dp',     bg: 'radial-gradient(circle at top, #6b0824 0%, #24030c 60%, #0f0206 100%)', card: 'rgba(32,5,14,0.92)', text: '#fff1f2', muted: '#fda4af', accent: '#fb7185', btn: 'linear-gradient(90deg, #e11d48, #9f1239)', btnAnim: 'btnPop',    dpAnim: 'dpRadar', countdown: false },
  11: { name: 'Carbon Emerald',        layout: 'stats-grid',  bg: 'radial-gradient(circle at top, #065f46 0%, #032118 60%, #02140e 100%)', card: 'rgba(5,32,24,0.92)', text: '#ecfdf5', muted: '#6ee7b7', accent: '#10b981', btn: 'linear-gradient(90deg, #10b981, #047857)', btnAnim: 'btnPulse',  dpAnim: 'dpPulse', countdown: false },
  12: { name: 'Midnight Sapphire',     layout: 'story',       bg: '#050814', card: 'rgba(10,15,30,0.82)', text: '#ffffff', muted: '#cbd5e1', accent: '#3b82f6', btn: 'linear-gradient(90deg, #2563eb, #0ea5e9)', btnAnim: 'btnBounce', dpAnim: 'dpGlow',  countdown: false },
  13: { name: 'Rose Gold Velvet',      layout: 'photo-hero',  bg: 'linear-gradient(135deg, #421926 0%, #1c0a10 55%, #0f0609 100%)', card: 'rgba(38,16,24,0.92)', text: '#ffe4e6', muted: '#fda4af', accent: '#f472b6', btn: 'linear-gradient(90deg, #ec4899, #be185d)', btnAnim: 'btnShine',  dpAnim: 'dpSweep', countdown: false },
  14: { name: 'Smoked Bronze',         layout: 'split-right', bg: 'radial-gradient(circle at top, #4d250f 0%, #1c0d05 60%, #0f0703 100%)', card: 'rgba(34,18,10,0.92)', text: '#ffedd5', muted: '#fdba74', accent: '#f97316', btn: 'linear-gradient(90deg, #f97316, #c2410c)', btnAnim: 'btnPop',    dpAnim: 'dpRing',  countdown: false },
  15: { name: 'Cyan Matrix HUD',       layout: 'cyber-min',   bg: 'linear-gradient(rgba(6,182,212,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.08) 1px, transparent 1px), linear-gradient(135deg, #022026 0%, #040d12 100%)', card: 'rgba(5,26,32,0.92)', text: '#ecfeff', muted: '#67e8f9', accent: '#06b6d4', btn: 'linear-gradient(90deg, #06b6d4, #0284c7)', btnAnim: 'btnWiggle', dpAnim: 'dpRadar', countdown: false },
  16: { name: 'Synthwave Neon',        layout: 'film',        bg: 'linear-gradient(180deg, #240642 0%, #120321 55%, #090212 100%)', card: 'rgba(24,8,44,0.92)', text: '#fdf4ff', muted: '#e879f9', accent: '#d946ef', btn: 'linear-gradient(90deg, #ff007f, #7928ca)', btnAnim: 'btnShine',  dpAnim: 'dpOrbit', countdown: false },
  17: { name: 'Toxic Lime Gaming',     layout: 'steps',       bg: 'radial-gradient(circle at top, #274507 0%, #0e1a03 60%, #060a02 100%)', card: 'rgba(18,30,6,0.94)', text: '#f7fee7', muted: '#bef264', accent: '#84cc16', btn: 'linear-gradient(90deg, #84cc16, #4d7c0f)', btnAnim: 'btnBounce', dpAnim: 'dpPulse', countdown: false },
  18: { name: 'Hot Magenta Arcade',    layout: 'hero-banner', bg: 'linear-gradient(135deg, #520a33 0%, #240416 60%, #12020b 100%)', card: 'rgba(34,7,22,0.92)', text: '#fdf2f8', muted: '#f472b6', accent: '#ec4899', btn: 'linear-gradient(90deg, #ec4899, #db2777)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false },
  19: { name: 'Plasma Glitch Violet',  layout: 'social-feed', bg: 'linear-gradient(135deg, #3b1385 0%, #1c093d 55%, #0f0524 100%)', card: 'rgba(30,14,66,0.92)', text: '#f5f3ff', muted: '#c4b5fd', accent: '#a855f7', btn: 'linear-gradient(90deg, #9333ea, #6366f1)', btnAnim: 'btnWiggle', dpAnim: 'dpSweep', countdown: false },
  20: { name: 'Inferno Lava Orange',   layout: 'pulse',       bg: 'radial-gradient(circle at bottom, #7c2d12 0%, #2e0d05 55%, #0c0401 100%)', card: 'rgba(35,10,5,0.92)', text: '#fff7ed', muted: '#fdba74', accent: '#f97316', btn: 'linear-gradient(90deg, #f97316, #dc2626)', btnAnim: 'btnPulse',  dpAnim: 'dpRadar', countdown: false },

  // 21-30: Glassmorphism, Aurora & Light Clean Themes
  21: { name: 'Arctic Frost Glass',    layout: 'lock',        bg: 'linear-gradient(135deg, #0c4a6e 0%, #072f49 100%)', card: 'rgba(12,52,78,0.88)', text: '#f0f9ff', muted: '#bae6fd', accent: '#38bdf8', btn: 'linear-gradient(90deg, #0ea5e9, #0284c7)', btnAnim: 'btnShine',  dpAnim: 'dpRing',  countdown: false },
  22: { name: 'Ocean Teal Mesh',       layout: 'sheet',       bg: 'linear-gradient(135deg, #115e59 0%, #042f2e 100%)', card: 'rgba(15,62,58,0.90)', text: '#f0fdfa', muted: '#5eead4', accent: '#14b8a6', btn: 'linear-gradient(90deg, #14b8a6, #0d9488)', btnAnim: 'btnPop',    dpAnim: 'dpPulse', countdown: false },
  23: { name: 'Solar Flare Gold',      layout: 'paper',       bg: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)', card: '#ffffff', text: '#451a03', muted: '#78350f', accent: '#d97706', btn: 'linear-gradient(90deg, #f59e0b, #b45309)', btnAnim: 'btnBounce', dpAnim: 'dpOrbit', countdown: false },
  24: { name: 'PixelVIP Maroon',       layout: 'vip',         bg: 'linear-gradient(180deg, #fff5f7 0%, #fce7f3 100%)', card: '#ffffff', text: '#2a0813', muted: '#70384b', accent: '#881337', btn: 'linear-gradient(90deg, #881337, #be123c)', btnAnim: 'btnPop',    dpAnim: 'dpSweep', countdown: false },
  25: { name: 'PixelSheet Clean Blue', layout: 'sheet',       bg: 'linear-gradient(180deg, #dbeafe 0%, #eff6ff 100%)', card: '#ffffff', text: '#0f172a', muted: '#475569', accent: '#2563eb', btn: 'linear-gradient(90deg, #1d4ed8, #3b82f6)', btnAnim: 'btnWiggle', dpAnim: 'dpRing',  countdown: false },
  26: { name: 'Mint Fresh Pro',        layout: 'left-dp',     bg: 'linear-gradient(180deg, #d1fae5 0%, #ecfdf5 100%)', card: '#ffffff', text: '#064e3b', muted: '#374151', accent: '#059669', btn: 'linear-gradient(90deg, #10b981, #047857)', btnAnim: 'btnShine',  dpAnim: 'dpPulse', countdown: false },
  27: { name: 'Lavender Mist',         layout: 'split-right', bg: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)', card: '#ffffff', text: '#3b0764', muted: '#6b21a8', accent: '#9333ea', btn: 'linear-gradient(90deg, #9333ea, #7e22ce)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false },
  28: { name: 'Coral Berry Light',     layout: 'hero-banner', bg: 'linear-gradient(180deg, #ffe4e6 0%, #fff1f2 100%)', card: '#ffffff', text: '#1f2937', muted: '#6b7280', accent: '#f43f5e', btn: 'linear-gradient(90deg, #fb7185, #e11d48)', btnAnim: 'btnPulse',  dpAnim: 'dpOrbit', countdown: false },
  29: { name: 'Nordic Snow Minimal',   layout: 'steps',       bg: 'linear-gradient(180deg, #e2e8f0 0%, #f8fafc 100%)', card: '#ffffff', text: '#0f172a', muted: '#64748b', accent: '#0284c7', btn: 'linear-gradient(90deg, #0284c7, #2563eb)', btnAnim: 'btnBounce', dpAnim: 'dpRing',  countdown: false },
  30: { name: 'Twilight Indigo',       layout: 'lock',        bg: 'linear-gradient(135deg, #312e81 0%, #1e1b4b 55%, #0f172a 100%)', card: 'rgba(30,27,75,0.92)', text: '#eef2ff', muted: '#a5b4fc', accent: '#6366f1', btn: 'linear-gradient(90deg, #6366f1, #4f46e5)', btnAnim: 'btnShine',  dpAnim: 'dpRadar', countdown: false },

  // 31-40: Cosmic, Nature, Artistic & Special FX Themes
  31: { name: 'Deep Nebula Cosmic',    layout: 'story',       bg: 'radial-gradient(circle at 20% 20%, #4338ca 0%, #1e1b4b 45%, #030712 100%)', card: 'rgba(17,24,39,0.86)', text: '#f8fafc', muted: '#c7d2fe', accent: '#818cf8', btn: 'linear-gradient(90deg, #6366f1, #a855f7)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false },
  32: { name: 'Solar Eclipse Amber',   layout: 'stats-grid',  bg: 'radial-gradient(circle at top, #78350f 0%, #2b1002 55%, #090301 100%)', card: 'rgba(28,12,4,0.94)', text: '#fef3c7', muted: '#fcd34d', accent: '#f59e0b', btn: 'linear-gradient(90deg, #f59e0b, #ea580c)', btnAnim: 'btnShine',  dpAnim: 'dpOrbit', countdown: false },
  33: { name: 'Aurora Sky Green',      layout: 'social-feed', bg: 'radial-gradient(circle at 80% 10%, #059669 0%, #064e3b 40%, #0f172a 100%)', card: 'rgba(6,40,34,0.92)', text: '#ecfdf5', muted: '#6ee7b7', accent: '#34d399', btn: 'linear-gradient(90deg, #10b981, #0ea5e9)', btnAnim: 'btnPulse',  dpAnim: 'dpSweep', countdown: false },
  34: { name: 'Forest Moss Dark',      layout: 'photo-hero',  bg: 'linear-gradient(180deg, #1a3a27 0%, #0e2116 55%, #060e0a 100%)', card: 'rgba(16,32,24,0.94)', text: '#ecfdf5', muted: '#86efac', accent: '#22c55e', btn: 'linear-gradient(90deg, #22c55e, #15803d)', btnAnim: 'btnBounce', dpAnim: 'dpRing',  countdown: false },
  35: { name: 'Desert Rose Clay',      layout: 'left-dp',     bg: 'linear-gradient(180deg, #522429 0%, #2b1215 60%, #160a0b 100%)', card: 'rgba(42,20,23,0.94)', text: '#ffe4e6', muted: '#fda4af', accent: '#fb7185', btn: 'linear-gradient(90deg, #e11d48, #be123c)', btnAnim: 'btnWiggle', dpAnim: 'dpPulse', countdown: false },
  36: { name: 'Dark Obsidian Pro',     layout: 'paper',       bg: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', card: '#141418', text: '#fafafa', muted: '#a1a1aa', accent: '#38bdf8', btn: 'linear-gradient(90deg, #0284c7, #2563eb)', btnAnim: 'btnShine',  dpAnim: 'dpSweep', countdown: false },
  37: { name: 'Marble & Gold Leaf',    layout: 'vip',         bg: 'linear-gradient(125deg, rgba(217,119,6,0.16) 0%, transparent 40%, rgba(217,119,6,0.12) 60%, transparent 80%), linear-gradient(135deg, #1f2937 0%, #030712 100%)', card: 'rgba(17,24,39,0.95)', text: '#fef9c3', muted: '#fde68a', accent: '#d97706', btn: 'linear-gradient(90deg, #d97706, #92400e)', btnAnim: 'btnPop',    dpAnim: 'dpOrbit', countdown: false },
  38: { name: 'Crimson Midnight Film', layout: 'film',        bg: 'linear-gradient(180deg, #2b0711 0%, #120307 100%)', card: '#1f070e', text: '#ffffff', muted: '#fda4af', accent: '#f43f5e', btn: 'linear-gradient(90deg, #f43f5e, #9f1239)', btnAnim: 'btnShine',  dpAnim: 'dpGlow',  countdown: false },
  39: { name: 'Quantum Blue Grid',     layout: 'cyber-min',   bg: 'linear-gradient(rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(135deg, #0a192f 0%, #020c1b 100%)', card: 'rgba(10,25,47,0.94)', text: '#e6f1ff', muted: '#64ffda', accent: '#38bdf8', btn: 'linear-gradient(90deg, #0ea5e9, #2563eb)', btnAnim: 'btnPulse',  dpAnim: 'dpRadar', countdown: false },
  40: { name: 'Ultraviolet Prism',     layout: 'split-right', bg: 'radial-gradient(circle at 80% 20%, #6b21a8 0%, #2e0249 45%, #090112 100%)', card: 'rgba(35,6,56,0.94)', text: '#faf5ff', muted: '#d8b4fe', accent: '#c084fc', btn: 'linear-gradient(90deg, #a855f7, #ec4899)', btnAnim: 'btnPop',    dpAnim: 'dpGlow',  countdown: false }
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

    // Parse clean slug (supports both /channel-474 and /channel-474.ad1)
    const rawSlug = String(slug || '').trim();
    const activeSlug = rawSlug.includes('.') ? rawSlug.split('.')[0] : rawSlug;

    let page = null;
    if (activeSlug) {
      const pageRes = await sbFetch(`saas_pages?slug=eq.${encodeURIComponent(activeSlug)}&select=*`);
      page = Array.isArray(pageRes.data) ? pageRes.data[0] : null;
    }

    if (!page && preview_theme) {
      page = {
        slug: 'preview',
        channel_title: req.query.title || 'ZIYA MALIK',
        dp_url: req.query.dp || 'https://ui-avatars.com/api/?name=ZM&background=1d4ed8&color=fff&size=256&bold=true',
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
          page_slug: page.slug,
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
            page_slug: page.slug,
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
          const sourceUrl = clickMeta.source_url || `https://${req.headers.host}/${page.slug}`;

          try {
            await fetch(`https://graph.facebook.com/v19.0/${String(page.pixel_id).trim()}/events?access_token=${String(page.capi_token).trim()}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                data: [
                  {
                    event_name: 'Subscribe',
                    event_time: nowSec,
                    event_id: `sub_${page.slug}_${user.id}`,
                    action_source: 'website',
                    event_source_url: sourceUrl,
                    user_data: userData,
                    custom_data: { value: 1.00, currency: 'INR', ad_name: adName, channel: page.channel_title }
                  },
                  {
                    event_name: 'Lead',
                    event_time: nowSec,
                    event_id: `lead_${page.slug}_${user.id}`,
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
              page_slug: page.slug,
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
    const isGridTheme = activeThemeId === 15 || activeThemeId === 39;

    let topHeaderHtml = '';
    let heroMediaHtml = '';
    let extraBodyHtml = '';
    let customTitleHtml = `<h1>${safeTitle}</h1><p class="sub">Telegram Premium Access • Join for Daily Update</p>`;

    if (t.layout === 'left-dp') {
      topHeaderHtml = `<div class="left-header">
        <div class="dp-box sm ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge sm">✓</span></div>
        <div class="lh-text"><h2>${safeTitle} <span class="v-dot">✓</span></h2><small>Official Community • Active Now</small></div>
      </div>`;
      customTitleHtml = '';
      extraBodyHtml = `<div class="feature-card">
        <div class="fc-title">EXCLUSIVE DAILY UPDATES</div>
        <ul><li>✓ 100% Free Instant Access</li><li>✓ Real-Time Channel Alerts</li><li>✓ 1-Tap Direct Telegram Open</li></ul>
      </div>`;
    } else if (t.layout === 'split-right') {
      topHeaderHtml = `<div class="right-header">
        <div class="rh-text"><span class="pill-tag">● VERIFIED CHANNEL</span><h2>${safeTitle}</h2></div>
        <div class="dp-box sm ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div>
      </div>`;
      customTitleHtml = '';
      extraBodyHtml = `<div class="stack-pills">
        <div class="sp-item">🚀 Live Updates &amp; Daily Insights</div>
        <div class="sp-item">🔒 Safe &amp; Private Telegram Group</div>
        <div class="sp-item">⭐ 4.9 Rated Active Community</div>
      </div>`;
    } else if (t.layout === 'hero-banner') {
      topHeaderHtml = `<div class="banner-box" style="background-image:url('${dpSrc}');"></div>`;
      heroMediaHtml = `<div class="dp-box banner-dp ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
      extraBodyHtml = `<div class="mini-grid"><div>⚡ Instant Alerts</div><div>🆓 Free Entry</div><div>📱 1-Tap Join</div><div>🚪 Leave Anytime</div></div>`;
    } else if (t.layout === 'cyber-min') {
      topHeaderHtml = `<div class="left-header compact"><div class="dp-box xs ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="lh-text"><h2>${safeTitle}</h2><small>Verified Telegram Access</small></div></div>`;
      customTitleHtml = `<div class="cyber-head">YOUR GATEWAY TO DAILY UPDATES</div>`;
      extraBodyHtml = `<div class="cyber-list"><div>[+] Daily Real-time Alerts</div><div>[+] Exclusive Premium Access</div><div>[+] 1-Tap Instant Telegram Join</div></div>`;
    } else if (t.layout === 'photo-hero') {
      topHeaderHtml = `<div class="photo-hero-wrap" style="background-image:url('${dpSrc}');">
        <div class="ph-overlay"></div>
        <div class="dp-box xs corner-dp ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div>
        <div class="ph-cap"><span>TELEGRAM COMMUNITY</span><h2>${safeTitle}</h2></div>
      </div>`;
      customTitleHtml = `<p class="sub" style="margin-top:6px;">Join for daily updates, free insights &amp; instant notifications.</p>`;
    } else if (t.layout === 'steps') {
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
      extraBodyHtml = `<div class="steps-box">
        <div class="step-item"><b>1</b><span>Tap the Join button below</span></div>
        <div class="step-item"><b>2</b><span>Telegram app opens instantly</span></div>
        <div class="step-item"><b>3</b><span>Join channel for daily updates</span></div>
      </div>`;
    } else if (t.layout === 'stats-grid') {
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
      extraBodyHtml = `<div class="stats-grid">
        <div class="sg-card"><b>45K+</b><small>Members</small></div>
        <div class="sg-card"><b>98%</b><small>Active Rate</small></div>
        <div class="sg-card"><b>Daily</b><small>Updates</small></div>
        <div class="sg-card"><b>100%</b><small>Free Entry</small></div>
      </div>`;
    } else if (t.layout === 'social-feed') {
      topHeaderHtml = `<div class="left-header compact"><div class="dp-box xs ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="lh-text"><h2>${safeTitle} <span class="v-dot">✓</span></h2><small>Live Member Activity</small></div></div>`;
      customTitleHtml = '';
      extraBodyHtml = `<div class="feed-box">
        <div class="feed-item"><b>Rahul S.</b> just joined the channel!</div>
        <div class="feed-item"><b>Aman K.</b> "Best daily updates here 🔥"</div>
        <div class="feed-item"><b>Priya M.</b> joined 2 mins ago</div>
      </div>`;
    } else if (t.layout === 'story') {
      heroMediaHtml = `<div class="story-bg" style="background-image:url('${dpSrc}');"></div><div class="story-grad"></div>`;
      topHeaderHtml = `<div class="story-bars"><span></span><span></span><span></span></div>
        <div class="story-top"><div class="dp-box xs ${t.dpAnim}" style="margin:0;"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div><b>${safeTitle}</b><small>Official Telegram Channel</small></div></div>`;
    } else if (t.layout === 'sheet') {
      topHeaderHtml = `<div class="sheet-banner" style="background:${t.btn};"><span class="pill-tag light">● Official Channel</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim} sheet-dp"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
    } else if (t.layout === 'pulse') {
      topHeaderHtml = `<div class="pulse-bar"><div class="p-left"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><div><b>${safeTitle}</b><small>OFFICIAL CHANNEL</small></div></div><span class="live-pill"><i class="blink-dot"></i> LIVE</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
    } else if (t.layout === 'paper') {
      topHeaderHtml = `<div class="paper-pill"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${safeTitle}</b><span class="verify-inline">✓</span></div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
      extraBodyHtml = `<div class="paper-grid"><div class="p-card"><b>⚡ Instant Access</b><small>Open directly in Telegram.</small></div><div class="p-card"><b>🔔 Daily Updates</b><small>Fresh alerts every day.</small></div></div>`;
    } else if (t.layout === 'lock') {
      topHeaderHtml = `<div class="pill-tag" style="margin-bottom:12px;">● New posts inside</div>`;
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="verify-badge">✓</span></div>`;
      extraBodyHtml = `<div class="lock-box"><div class="lock-head"><b>Latest posts</b><span>🔒 Members only</span></div><div class="lock-post"><div class="lp-top"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><b>${safeTitle}</b><span class="pin-tag">PINNED</span></div><div class="blur-line"></div><button class="mini-lock-btn" onclick="handleJoin()">🔒 Join to unlock →</button></div></div>`;
    } else if (t.layout === 'film') {
      heroMediaHtml = `<div class="film-strip"><div class="film-frame f1"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="film-frame f2 ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div><div class="film-frame f3"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"></div></div>`;
    } else {
      heroMediaHtml = `<div class="dp-box ${t.dpAnim}"><img src="${dpSrc}" onerror="this.src='${fallbackAvatar}'"><span class="tg-badge">✈</span></div>`;
    }

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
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
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; -webkit-tap-highlight-color: transparent; }
    html, body {
      width: 100vw;
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
      touch-action: manipulation;
      position: fixed;
      inset: 0;
    }
    body {
      background: ${t.bg};
      ${isGridTheme ? 'background-size: 28px 28px, 28px 28px, cover;' : ''}
      color: ${t.text};
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }
    .card {
      width: 100%;
      max-width: 420px;
      max-height: calc(100dvh - 24px);
      background: ${t.card};
      border: 1.5px solid ${t.accent}44;
      border-radius: 28px;
      padding: 20px 18px 16px;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0,0,0,0.4);
      position: relative;
      z-index: 2;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .story-bg { position: fixed; inset: 0; background-size: cover; background-position: center; filter: brightness(0.6); z-index: 0; animation: slowZoom 12s infinite alternate ease-in-out; }
    .story-grad { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.88) 100%); z-index: 1; }
    @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
    .story-bars { display: flex; gap: 5px; margin-bottom: 12px; }
    .story-bars span { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.35); }
    .story-bars span:first-child { background: #fff; }
    .story-top { display: flex; align-items: center; gap: 10px; text-align: left; margin-bottom: 14px; }
    .story-top b { display: block; font-size: 14px; }
    .story-top small { color: ${t.muted}; font-size: 11px; }

    .left-header, .right-header { display: flex; align-items: center; gap: 12px; text-align: left; margin-bottom: 14px; }
    .right-header { justify-content: space-between; }
    .left-header .dp-box, .right-header .dp-box { margin: 0; flex-shrink: 0; }
    .lh-text h2, .rh-text h2 { font-size: 19px; font-weight: 800; line-height: 1.2; }
    .lh-text small { color: ${t.muted}; font-size: 12px; display: block; margin-top: 2px; }
    .v-dot { display: inline-flex; width: 16px; height: 16px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 10px; align-items: center; justify-content: center; vertical-align: middle; }
    .feature-card { background: ${t.accent}14; border: 1px solid ${t.accent}33; border-radius: 18px; padding: 14px; text-align: left; margin-bottom: 14px; }
    .fc-title { font-size: 11px; font-weight: 800; letter-spacing: 0.6px; color: ${t.accent}; margin-bottom: 8px; }
    .feature-card ul { list-style: none; font-size: 13px; line-height: 1.8; font-weight: 600; }
    .stack-pills { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; text-align: left; }
    .sp-item { background: ${t.accent}12; border: 1px solid ${t.accent}2a; border-radius: 14px; padding: 10px 12px; font-size: 13px; font-weight: 700; }
    .banner-box { margin: -20px -18px 0; height: 92px; background-size: cover; background-position: center; filter: brightness(0.75); }
    .banner-dp { margin: -48px auto 10px !important; }
    .mini-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 14px; font-size: 12px; font-weight: 700; }
    .mini-grid > div { background: ${t.accent}14; border: 1px solid ${t.accent}28; padding: 8px; border-radius: 12px; }
    .cyber-head { font-size: 20px; font-weight: 900; text-align: left; line-height: 1.15; margin-bottom: 10px; letter-spacing: -0.3px; }
    .cyber-list { text-align: left; font-size: 13px; font-weight: 600; line-height: 1.85; color: ${t.muted}; margin-bottom: 14px; background: ${t.accent}10; padding: 10px 12px; border-radius: 14px; border: 1px solid ${t.accent}26; }
    .photo-hero-wrap { margin: -20px -18px 10px; height: 185px; background-size: cover; background-position: center; position: relative; }
    .ph-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.88) 100%); }
    .corner-dp { position: absolute !important; right: 14px; bottom: 12px; margin: 0 !important; z-index: 2; }
    .ph-cap { position: absolute; left: 16px; bottom: 14px; text-align: left; z-index: 2; }
    .ph-cap span { font-size: 10px; font-weight: 800; color: ${t.accent}; letter-spacing: 0.8px; }
    .ph-cap h2 { font-size: 20px; font-weight: 900; color: #fff; }
    .steps-box { display: flex; flex-direction: column; gap: 8px; margin: 10px 0 14px; text-align: left; }
    .step-item { display: flex; align-items: center; gap: 10px; background: ${t.accent}12; border: 1px solid ${t.accent}26; border-radius: 12px; padding: 8px 12px; font-size: 12.5px; font-weight: 600; }
    .step-item b { width: 22px; height: 22px; border-radius: 50%; background: ${t.btn}; color: #fff; font-size: 11px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 14px; }
    .sg-card { background: ${t.accent}12; border: 1px solid ${t.accent}30; border-radius: 14px; padding: 10px; }
    .sg-card b { display: block; font-size: 19px; font-weight: 900; color: ${t.accent}; }
    .sg-card small { font-size: 11px; color: ${t.muted}; }
    .feed-box { display: flex; flex-direction: column; gap: 7px; margin-bottom: 14px; text-align: left; }
    .feed-item { background: ${t.accent}12; border: 1px solid ${t.accent}25; border-radius: 12px; padding: 8px 12px; font-size: 12px; }
    .sheet-banner { margin: -20px -18px 14px; padding: 12px; border-radius: 0 0 22px 22px; }
    .pill-tag { display: inline-block; padding: 4px 12px; border-radius: 99px; font-size: 10.5px; font-weight: 800; background: ${t.accent}22; color: ${t.accent}; margin-bottom: 6px; }
    .pill-tag.light { background: rgba(255,255,255,0.22); color: #fff; margin: 0; }
    .pulse-bar { display: flex; align-items: center; justify-content: space-between; background: ${t.accent}12; border: 1px solid ${t.accent}28; padding: 7px 12px; border-radius: 14px; margin-bottom: 12px; }
    .p-left { display: flex; align-items: center; gap: 8px; text-align: left; }
    .p-left img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
    .p-left b { display: block; font-size: 12px; }
    .p-left small { font-size: 9.5px; color: ${t.muted}; }
    .live-pill { font-size: 10px; font-weight: 800; color: #ef4444; background: rgba(239,68,68,0.14); padding: 4px 9px; border-radius: 99px; display: inline-flex; align-items: center; gap: 5px; }
    .blink-dot { width: 7px; height: 7px; border-radius: 50%; background: #ef4444; animation: blink 1s infinite; }
    @keyframes blink { 50% { opacity: 0.2; } }
    .paper-pill { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 99px; background: ${t.accent}14; border: 1px solid ${t.accent}33; margin: 0 auto 12px; font-size: 12.5px; }
    .paper-pill img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
    .verify-inline { background: #0ea5e9; color: #fff; font-size: 10px; width: 15px; height: 15px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
    .paper-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 14px; text-align: left; }
    .p-card { background: ${t.accent}10; border: 1px solid ${t.accent}24; padding: 10px; border-radius: 14px; }
    .p-card b { display: block; font-size: 12px; margin-bottom: 2px; }
    .p-card small { font-size: 10.5px; color: ${t.muted}; }
    .lock-box { background: ${t.accent}0f; border: 1px solid ${t.accent}28; border-radius: 16px; padding: 10px; margin: 10px 0 14px; text-align: left; }
    .lock-head { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 8px; color: ${t.muted}; }
    .lock-post { background: ${t.card}; border-radius: 12px; padding: 9px; border: 1px solid ${t.accent}22; }
    .lp-top { display: flex; align-items: center; gap: 8px; font-size: 12px; margin-bottom: 6px; }
    .lp-top img { width: 22px; height: 22px; border-radius: 50%; }
    .pin-tag { margin-left: auto; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 6px; background: ${t.accent}22; color: ${t.accent}; }
    .blur-line { height: 8px; border-radius: 6px; background: ${t.muted}33; filter: blur(2px); margin-bottom: 8px; }
    .mini-lock-btn { width: 100%; border: none; border-radius: 10px; padding: 7px; font-size: 11.5px; font-weight: 700; color: #fff; background: ${t.btn}; cursor: pointer; }
    .film-strip { display: flex; justify-content: center; gap: 10px; margin-bottom: 14px; }
    .film-frame { width: 78px; height: 96px; border-radius: 16px; overflow: hidden; border: 2px solid ${t.accent}55; }
    .film-frame.f2 { transform: translateY(-5px) scale(1.06); border-color: ${t.accent}; }
    .film-frame img { width: 100%; height: 100%; object-fit: cover; }

    .dp-box { width: 104px; height: 104px; margin: 0 auto 12px; position: relative; border-radius: 50%; padding: 4px; background: ${t.btn}; flex-shrink: 0; }
    .dp-box.sm { width: 68px; height: 68px; padding: 3px; }
    .dp-box.xs { width: 50px; height: 50px; padding: 2.5px; }
    .dp-box img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 2.5px solid ${t.card}; display: block; }
    .tg-badge, .verify-badge { position: absolute; bottom: 0; right: 0; width: 26px; height: 26px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
    .verify-badge.sm { width: 20px; height: 20px; font-size: 11px; }
    .dpPulse { animation: dpPulse 1.9s infinite ease-in-out; }
    @keyframes dpPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
    .dpGlow { animation: dpGlow 2.2s infinite alternate; }
    @keyframes dpGlow { from { box-shadow: 0 0 12px ${t.accent}55; } to { box-shadow: 0 0 32px ${t.accent}cc; } }
    .dpRing { animation: dpRing 2s infinite; }
    @keyframes dpRing { 0% { box-shadow: 0 0 0 0 ${t.accent}88; } 70% { box-shadow: 0 0 0 12px ${t.accent}00; } 100% { box-shadow: 0 0 0 0 ${t.accent}00; } }
    .dpRadar { animation: dpRing 1.7s infinite; }
    .dpOrbit { animation: dpGlow 2s infinite alternate, dpPulse 2.4s infinite; }
    .dpSweep { animation: dpPulse 2.1s infinite; box-shadow: 0 10px 26px ${t.accent}66; }

    h1 { font-size: 22px; font-weight: 900; margin-bottom: 4px; letter-spacing: -0.3px; }
    .sub { font-size: 12.5px; color: ${t.muted}; line-height: 1.45; margin-bottom: 12px; }
    .trust-row { display: flex; justify-content: center; gap: 14px; font-size: 11.5px; color: ${t.muted}; margin-bottom: 12px; font-weight: 700; }

    .join-btn {
      width: 100%;
      border: 2px solid rgba(255,255,255,0.28);
      border-radius: 20px;
      padding: 20px 22px;
      font-size: 18px;
      font-weight: 900;
      letter-spacing: 0.4px;
      color: #fff;
      background: ${t.btn};
      cursor: pointer;
      box-shadow: 0 14px 36px ${t.accent}77, 0 4px 0 rgba(0,0,0,0.22);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-transform: uppercase;
      transition: transform 0.12s;
    }
    .join-btn::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 55%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255,255,255,0.38), transparent);
      animation: btnShimmer 2.4s infinite;
    }
    @keyframes btnShimmer { 0% { left: -100%; } 60%, 100% { left: 140%; } }
    .join-btn:active { transform: scale(0.96); }
    .btnPop { animation: btnPop 1.6s infinite ease-in-out; }
    @keyframes btnPop { 0%,100% { transform: scale(1); } 50% { transform: scale(1.038); } }
    .btnPulse { animation: btnPop 1.35s infinite ease-in-out; }
    .btnBounce { animation: btnBounce 1.8s infinite; }
    @keyframes btnBounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
    .btnWiggle { animation: btnWiggle 2s infinite; }
    @keyframes btnWiggle { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-1.4deg); } 75% { transform: rotate(1.4deg); } }
    .btnShine { animation: btnPop 1.9s infinite; }

    .foot { margin-top: 12px; font-size: 11px; color: ${t.muted}; opacity: 0.9; font-weight: 600; }
    .brand-credit { margin-top: 8px; font-size: 11.5px; color: ${t.muted}; opacity: 0.9; letter-spacing: 0.3px; font-weight: 700; }
    .brand-credit a { color: inherit; text-decoration: none; border-bottom: 1px dashed currentColor; padding-bottom: 2px; display: inline-flex; align-items: center; gap: 5px; }
  </style>
</head>
<body>
  ${t.layout === 'story' ? heroMediaHtml : ''}
  <div class="card">
    ${topHeaderHtml}
    ${t.layout !== 'story' ? heroMediaHtml : ''}
    ${customTitleHtml}
    ${extraBodyHtml}
    <div class="trust-row"><span>✅ Verified</span><span>⚡ 1-Tap Join</span><span>🆓 Free</span></div>
    <button id="joinBtn" class="join-btn ${t.btnAnim}" onclick="handleJoin()">✈ JOIN TELEGRAM CHANNEL →</button>
    <div class="foot">Status: Ready • Opens directly in Telegram</div>
    <div class="brand-credit">
      <a href="https://t.me/+RHUNhgUJqEw3MWE1" target="_blank" rel="noopener noreferrer">
        <span>AD SETUP ROJIEADS</span>
        <span style="font-size:13px;">✈️</span>
      </a>
    </div>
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
      const ad = getParam('ad') || getParam('utm_content') || getParam('ad_name');
      const parts = [src, camp, ad].filter(Boolean);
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
      if (btn) btn.innerText = '✈ TRY AGAIN - JOIN TELEGRAM →';
    }
  </script>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(html);
  } catch (err) {
    return res.status(500).send(`<pre>Server Error: ${err.message}</pre>`);
  }
}
