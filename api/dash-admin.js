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

    function parseMeta(raw) {
      if (!raw) return { campaign: 'Direct', ad: 'Direct', source: 'Direct' };
      let str = String(raw).trim();
      try { str = decodeURIComponent(str.replace(/\+/g, ' ')); } catch (e) {}
      let source = 'Direct';
      const m = str.match(/\[(Instagram|Facebook)\]/i);
      if (m) {
        source = m[1].toLowerCase() === 'instagram' ? 'Instagram' : 'Facebook';
        str = str.replace(m[0], '').trim();
      }
      if (!str || str.toLowerCase() === 'direct') return { campaign: 'Direct', ad: 'Direct', source };
      if (str.includes('::')) {
        const p = str.split('::').map(s => s.trim()).filter(Boolean);
        if (p.length >= 3) return { source: source === 'Direct' ? p[0] : source, campaign: p[1], ad: p.slice(2).join('::') };
        return { campaign: p[0] || 'Direct', ad: p[1] || 'Default Ad', source };
      }
      return { campaign: str, ad: str, source };
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const cleanPass = String(body.password || '').trim();
      if (!cleanPass) return res.status(400).json({ error: 'Password required' });

      const allRes = await sbFetch('saas_pages?select=*');
      const allPages = Array.isArray(allRes.data) ? allRes.data : [];
      const isMaster = MASTER_PASSWORDS.includes(cleanPass);

      let page = isMaster
        ? (body.slug ? allPages.find(p => p.slug === body.slug) : allPages[0])
        : allPages.find(p => (!body.slug || p.slug === body.slug) && Object.values(p).map(v => String(v || '').trim()).includes(cleanPass));

      if (!page) return res.status(401).json({ error: 'Wrong password!' });
      const slug = String(page.slug || '').trim();

      if (body.action === 'update_token') {
        const tok = String(body.new_token || '').trim().replace(/^bot/i, '');
        const chk = await (await fetch(`https://api.telegram.org/bot${tok}/getChat?chat_id=${encodeURIComponent(page.channel_id)}`)).json();
        if (!chk.ok) return res.status(400).json({ error: 'Bot is not admin in channel' });
        await fetch(`https://api.telegram.org/bot${tok}/setWebhook?url=${encodeURIComponent(`https://${req.headers.host}/api/page-handler?slug=${slug}&webhook=1`)}`).catch(() => {});
        await sbFetch(`saas_pages?slug=eq.${encodeURIComponent(slug)}`, { method: 'PATCH', body: JSON.stringify({ bot_token: tok }) });
        return res.status(200).json({ ok: true, message: 'Token updated!' });
      }

      if (body.action === 'revoke_links') {
        const cRes = await sbFetch(`saas_clicks?page_slug=eq.${encodeURIComponent(slug)}&select=*&limit=200`);
        const list = Array.isArray(cRes.data) ? cRes.data : [];
        let revoked = 0;
        for (const item of list) {
          if (item.invite_link && page.bot_token) {
            const r = await fetch(`https://api.telegram.org/bot${String(page.bot_token).trim()}/revokeChatInviteLink`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: page.channel_id, invite_link: item.invite_link })
            }).catch(() => null);
            if (r && r.ok) revoked++;
          }
        }
        return res.status(200).json({ ok: true, revoked, totalChecked: list.length });
      }

      const [rRes, cRes] = await Promise.all([
        sbFetch('saas_requests?select=*&limit=3000'),
        sbFetch('saas_clicks?select=*&limit=3000').catch(() => ({ data: [] }))
      ]);

      const rows = (Array.isArray(rRes.data) ? rRes.data : []).filter(r => !r.page_slug || r.page_slug === slug);
      const clicks = (Array.isArray(cRes.data) ? cRes.data : []).filter(c => !c.page_slug || c.page_slug === slug);

      const events = rows.map(r => {
        const meta = parseMeta(r.ad_name || r.utm_content || r.campaign_name);
        return {
          type: (r.user_full_name === '__VIEW__' || r.user_username === 'PageView') ? 'view' : 'join',
          campaign: meta.campaign,
          ad: meta.ad,
          source: meta.source,
          uid: r.user_telegram_id || '',
          name: r.user_full_name || 'User',
          uname: r.user_username || 'No Username',
          ts: r.created_at || new Date().toISOString()
        };
      }).sort((a, b) => new Date(b.ts) - new Date(a.ts));

      return res.status(200).json({
        ok: true,
        isMaster,
        pages: isMaster ? allPages.map(p => ({ slug: p.slug, title: p.channel_title || p.slug })) : [],
        botLinks: clicks.length,
        page: { slug, title: page.channel_title || slug, dp: page.dp_url || '' },
        events,
        clicks: clicks.map(c => ({ ...parseMeta(c.ad_name), ts: c.created_at || new Date().toISOString() }))
      });
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Channel Ad Stats</title>
<style>
*{box-sizing:border-box;margin:0;padding:0;font-family:sans-serif}
body{background:#0b1120;color:#f1f5f9;padding:14px}
.w{max-width:520px;margin:0 auto}
.card{background:#131c31;border:1px solid #24324d;border-radius:16px;padding:16px;margin-bottom:12px}
input,select{width:100%;padding:12px;border-radius:10px;border:1px solid #24324d;background:#19243d;color:#fff;margin-bottom:10px}
button{padding:11px 14px;border:none;border-radius:10px;background:#3b38d0;color:#fff;font-weight:700;cursor:pointer}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.b{display:inline-block;padding:3px 8px;border-radius:6px;font-size:11px;font-weight:700;margin:2px 4px 2px 0}
.bc{background:#312e81;color:#c7d2fe}.ba{background:#064e3b;color:#6ee7b7}
.row{padding:10px 0;border-bottom:1px solid #24324d;font-size:13px}
.tabs{display:flex;gap:6px;margin-bottom:12px}.tabs button{background:#19243d}.tabs button.on{background:#3b38d0}
</style></head><body><div class="w">
<div id="L" class="card" style="margin-top:40px;text-align:center">
<h2 style="margin-bottom:8px">📊 Ad & Campaign Stats</h2>
<input type="password" id="pw" placeholder="Dashboard Password">
<button style="width:100%" onclick="go()">Login</button>
<div id="err" style="color:#fb7185;font-size:13px;margin-top:8px"></div>
</div>
<div id="D" style="display:none">
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center">
<b id="ttl">Channel</b><button onclick="go()">↻ Refresh</button></div>
<select id="sel" style="display:none;margin-top:10px" onchange="slug=this.value;go()"></select>
</div>
<div class="tabs">
<button class="on" onclick="rng='today';setT(this)">Today</button>
<button onclick="rng='yest';setT(this)">Yesterday</button>
<button onclick="rng='7d';setT(this)">7D</button>
<button onclick="rng='30d';setT(this)">30D</button>
</div>
<div class="g2">
<div class="card"><small>AD JOINS</small><h2 id="jCnt" style="color:#10b981">0</h2></div>
<div class="card"><small>BOT LINKS CREATED</small><h2 id="lCnt" style="color:#38bdf8">0</h2></div>
<div class="card"><small>PAGE VISITS</small><h2 id="vCnt">0</h2></div>
<div class="card"><small>TODAY JOINS</small><h2 id="tCnt" style="color:#a78bfa">0</h2></div>
</div>
<div class="card"><h3 style="margin-bottom:8px">📢 Campaign Summary</h3><div id="cList"></div></div>
<div class="card"><h3 style="margin-bottom:8px">👥 Joined Members (with Campaign)</h3>
<input id="q" placeholder="Search name or campaign..." oninput="draw()">
<div id="mList"></div></div>
<div class="card"><h3 style="margin-bottom:8px">🤖 Bot Link & Token</h3>
<button style="background:#e11d48;margin-bottom:8px" onclick="act('revoke_links')">Revoke Old Links</button>
<input id="nt" placeholder="New Bot Token..."><button onclick="act('update_token')">Update Token</button>
<div id="msg" style="font-size:12px;margin-top:6px;color:#6ee7b7"></div>
</div></div></div>
<script>
var pass=sessionStorage.getItem('dp')||'',slug=location.pathname.split('/')[2]||new URLSearchParams(location.search).get('slug')||'',rng='today',EV=[],CL=[];
function setT(b){document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw();}
function go(){
  var p=document.getElementById('pw').value.trim()||pass;if(!p)return;
  fetch('/api/dash-admin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:p,slug:slug})})
  .then(r=>r.json()).then(d=>{
    if(!d.ok){document.getElementById('err').innerText=d.error||'Failed';return;}
    pass=p;sessionStorage.setItem('dp',p);EV=d.events||[];CL=d.clicks||[];slug=d.page.slug;
    document.getElementById('L').style.display='none';document.getElementById('D').style.display='block';
    document.getElementById('ttl').innerText=d.page.title;document.getElementById('lCnt').innerText=d.botLinks||0;
    if(d.isMaster&&d.pages.length){var s=document.getElementById('sel');s.style.display='block';s.innerHTML=d.pages.map(x=>'<option value="'+x.slug+'"'+(x.slug===slug?' selected':'')+'>'+x.title+'</option>').join('');}
    draw();
  });
}
function inR(iso,r){
  var ist=5.5*3600000,d=new Date(new Date(iso).getTime()+ist),n=new Date(Date.now()+ist);
  var ds=d.toISOString().slice(0,10),ts=n.toISOString().slice(0,10),ys=new Date(n-86400000).toISOString().slice(0,10);
  if(r==='today')return ds===ts;if(r==='yest')return ds===ys;
  var df=(n-d)/86400000;return r==='7d'?df<=7:df<=30;
}
function draw(){
  var js=EV.filter(x=>x.type==='join'),vs=EV.filter(x=>x.type==='view');
  document.getElementById('tCnt').innerText=js.filter(x=>inR(x.ts,'today')).length;
  var rj=js.filter(x=>inR(x.ts,rng)),rv=vs.filter(x=>inR(x.ts,rng));
  document.getElementById('jCnt').innerText=rj.length;document.getElementById('vCnt').innerText=rv.length;
  var cm={};rj.forEach(x=>{cm[x.campaign]=(cm[x.campaign]||0)+1;});
  document.getElementById('cList').innerHTML=Object.keys(cm).map(k=>'<div class="row">📢 <b>'+k+'</b>: <span class="b ba">'+cm[k]+' joins</span></div>').join('')||'No data';
  var q=(document.getElementById('q').value||'').toLowerCase();
  document.getElementById('mList').innerHTML=rj.filter(x=>!q||x.name.toLowerCase().includes(q)||x.campaign.toLowerCase().includes(q)||x.ad.toLowerCase().includes(q)).map(x=>'<div class="row"><b>'+x.name+'</b> <span class="b bc">'+x.source+'</span><br><span class="b bc">📢 Campaign: '+x.campaign+'</span><span class="b ba">🎯 Ad: '+x.ad+'</span><br><small style="color:#94a3b8">'+x.uname+' · '+new Date(x.ts).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+'</small></div>').join('')||'No joins';
}
function act(a){
  fetch('/api/dash-admin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pass,slug:slug,action:a,new_token:document.getElementById('nt').value})})
  .then(r=>r.json()).then(d=>{document.getElementById('msg').innerText=d.ok?(d.message||'Revoked: '+d.revoked):d.error;});
}
if(pass)go();
</script></body></html>`);
  } catch (err) {
    return res.status(500).send(`<pre>Error: ${err.message}</pre>`);
  }
}
