// Embassey Distribution OS — PWA. Phase 29 (29 Dec 2026): joyful low-
// friction journey — where-you-are bar on every screen, ONE gold primary
// action per card/screen, whole-card tap, plain labels, secondary in
// More, taps-to-approve / taps-to-receipt measured on-device (target
// <=3), Safe lane front. Powerful system, easy navigation. Phase 28 (29 Dec 2026): max 3 primary
// actions visible per surface/card/row (Harbert: 5-6 packed buttons =
// busy interface). Overflow = "More" disclosure; destructive/publish
// controls stay gated/hidden, never in overflow either. Phase 27 (29 Dec 2026): spacious premium-
// simplicity delivery detail/receipt (Back, big title, ID/date/status,
// Refresh + Copy-all-URLs only — no delete/post-now, gated by approval;
// Success/Failed/Pending stat cards; Deliveries table -> mobile cards)
// from real pipeline_posts + queue_posts siblings (same exact title).
// Phase 26 (29 Dec 2026): UNIFIED content
// strategy across ALL divisions/pages/platforms (Academy, Services, Vibes,
// Energy, Academic Press, DLCD, DLPilot, Vibe Coding, personal profile,
// YouTube, Google Business, Website, TikTok, X, Telegram, WhatsApp): one
// strategy registry inherited by every destination — Winners mechanics
// (original only), neon visual storytelling, image relevance, aspect/format
// per platform, no cut faces/text, AI CHIEF cropped-headshot footer tag,
// Approver Safe/Review/Park, problem->solution copy, platform templates/
// limits from generation. Division-specific topic/audience only. New
// destinations are draft/manual gated; nothing publishes/schedules/sends.
// Phase 25: AI CHIEF Approver
// pre-approval gate — relevance (DLPilot: no certificate/graduation/banner/
// other-logo creative), aspect per destination, focal crop, no cut faces/text,
// park reasons; AI CHIEF cropped-headshot footer tag required on every design; high-level visual storytelling poster/flyer/thumbnail in neon
// Embassey colours representing context/topic/bone of contention; generic or
// mismatched creative parks. DLPilot comeback V2 posters qa95 attached.
// Phase 24: twin checklist score/defects/reasons, Safe/Review/Park lanes, Approve-all-safe
// batch-25 (still Harbert exact-text confirm), shadow-mode accuracy vs Harbert
// decisions, triage duplicates/claims/media. Money/claims/mentor = Harbert gate,
// never Safe. No auto-publish, no timeout approval, auto-send OFF.
// Phase 23 DLPilot curriculum companion. Phase 22: YouTube War Room for
// AI CHIEF PRIEST TV — 1m subs/30 days target math (33,334/day needed), brutal
// honest: no guarantee, no bots/fake engagement. API audit 29 Dec afternoon
// returned 401 (credential refresh issue — flagged, do NOT reconnect here).
// Phase 19d: YouTube OAuth connected,
// verified stats synced (Analytics 28d: 3 views/6 min/2:01 avg/0 gained/0 lost;
// Data API returned 0/0/0 — discrepancy labelled). Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. Phase 18: Facebook thread
// packages (main hook + numbered comments 1/N..N/N, 5-10) approved as ONE
// exact-text item, first-comment CTA capture on every new Facebook package
// (Month 1 no selling; Month 2-3 offers phase-gated), format-mix rotation +
// receipts-only metrics. Phase 26 Create Post destination picker: 8-group accordion
// (Facebook 9 / Google 4 one category / Websites / YouTube / TikTok / X /
// Telegram / WhatsApp), unified pain-story strategy on every destination, platform templates +
// hard character counters. Phase 16 Facebook-faithful preview:
// one identical FB Page preview (Feed In / Approvals / Matrix / Schedule /
// composer), phone-width frame toggle, per-Page schedule tables, live Feed In.
// Phase 15 Facebook-style post preview + icon toolbar + scan tables.
// Phase 14 elite visual dashboard (28 Dec 2026):
// global-best-practice nav — deep links, browser/in-app Back reconciled,
// exact-section links, no self-loops, focus + scroll restoration.
// login without developer friction · batch-25 approvals · no dead ends ·
// navigation parity (Back/Home/breadcrumbs/Forward/History/routing/scroll dock)
// · feedback (skeletons/toasts/offline/update). Gates unchanged:
// exact-text approval, batch 25, auto-send OFF, never re-import.
const $ = s => document.querySelector(s);
const view = $('#view'), trail = $('#trail');
const DOORS = ['today','matrix','inbox','approvals','more'];
const LABEL = {today:'Today',matrix:'Matrix',inbox:'Inbox',approvals:'Approvals',more:'More'};
let current = 'today', stack = [], forwardStack = [];
let renderGeneration = 0;
const state = { mxQ:'', mxFilter:'all', mxShown:25, inboxDoor:'all',
  selected:new Set(), waivers:new Set(), scrolls:{} };
try { Object.assign(state, JSON.parse(localStorage.getItem('edos_state')||sessionStorage.getItem('edos_state')||'{}'),
  {selected:new Set(), waivers:new Set()}); } catch {}
const saveState = () => { try { localStorage.setItem('edos_state', JSON.stringify(
  {mxQ:state.mxQ,mxFilter:state.mxFilter,mxShown:state.mxShown,inboxDoor:state.inboxDoor})); } catch {} };

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* Deterministic creative PREVIEW (navy/gold poster, hook <=6 words).
   Honest label: preview only — never QA-passed media, never Moses >=95. */
/* Harbert visual principle (29 Dec 2026): alignment + template format +
   channel suitability evaluated BEFORE Approvals. The preview itself must
   never cut heads/text: render at the destination aspect (portrait stays
   portrait, landscape stays landscape), hook inside an 8% safe area, and
   CSS uses object-fit:contain — never cover-crop. */
const CREATIVE_ASPECTS={portrait:[480,600],'4:5':[480,600],link:[764,400],'1.91:1':[764,400],
  square:[480,480],'1:1':[480,480],reel:[540,960],'9:16':[540,960],'4:3':[640,480],'16:9':[960,540]};
function creativeSvg(post,bg='#0b1226',aspect='4:5'){
  const [W,H]=CREATIVE_ASPECTS[aspect]||CREATIVE_ASPECTS['4:5'];
  const hook=String(post.title||'Embassey').split(/\s+/).slice(0,6).join(' ');
  const words=hook.split(' '), lines=[];
  for(let i=0;i<words.length;i+=2) lines.push(words.slice(i,i+2).join(' '));
  const safeX=W*0.08, safeW=W-safeX*2, cx=W/2;
  const longest=Math.max(...lines.map(l=>l.length),1);
  const font=Math.max(20,Math.min(W*0.085,safeW/(longest*0.62),(H*0.5)/Math.max(lines.length,1)));
  const lineH=font*1.25, blockH=lineH*lines.length, topY=H/2-blockH/2+font*0.85;
  const text=lines.map((l,i)=>`<text x='${cx}' y='${Math.round(topY+i*lineH)}' font-family='Arial' font-size='${Math.round(font)}' font-weight='bold' fill='#ffffff' text-anchor='middle'>${esc(l)}</text>`).join('');
  const band=Math.max(40,H*0.09), petal=Math.max(10,H*0.022), tagFont=Math.max(15,Math.min(28,W*0.042));
  /* Footer tag required on EVERY design: AI CHIEF cropped-headshot tag,
     footer right, neon ring (template preview shows the cropped-headshot
     placeholder; the QA design carries his real cropped headshot). */
  const fr=band*0.38, fcx=W-safeX-fr, fcy=H-band/2, footFont=Math.max(12,Math.min(20,band*0.34));
  const footerTag=`<text x='${Math.round(fcx-fr-8)}' y='${Math.round(fcy+footFont*0.36)}' font-family='Arial' font-size='${Math.round(footFont)}' font-weight='bold' fill='#0b1226' text-anchor='end'>AI CHIEF</text><circle cx='${Math.round(fcx)}' cy='${Math.round(fcy)}' r='${Math.round(fr)}' fill='#0b1226' stroke='#f97316' stroke-width='${Math.max(3,band*0.07)}'/><circle cx='${Math.round(fcx)}' cy='${Math.round(fcy-fr*0.28)}' r='${Math.round(fr*0.34)}' fill='#f5c99b'/><path d='M ${Math.round(fcx-fr*0.55)} ${Math.round(fcy+fr*0.75)} Q ${Math.round(fcx)} ${Math.round(fcy+fr*0.05)} ${Math.round(fcx+fr*0.55)} ${Math.round(fcy+fr*0.75)} Z' fill='#38bdf8'/>`;
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'><rect width='${W}' height='${H}' fill='${bg}'/><rect width='${W/4}' height='${petal}' fill='#f97316'/><rect x='${W/4}' width='${W/4}' height='${petal}' fill='#38bdf8'/><rect x='${W/2}' width='${W/4}' height='${petal}' fill='#c084fc'/><rect x='${W*3/4}' width='${W/4}' height='${petal}' fill='#4ade80'/><rect x='${safeX}' y='${H*0.08}' width='${safeW}' height='${H*0.84-band}' fill='none' stroke='#c9a227' stroke-opacity='0.35' stroke-dasharray='8 8'/><rect y='${H-band}' width='${W}' height='${band}' fill='#c9a227'/><text x='${cx}' y='${Math.round(H*0.08+tagFont)}' font-family='Arial' font-size='${Math.round(tagFont)}' font-weight='bold' fill='#c9a227' text-anchor='middle'>AI CHIEF PRIEST</text>${text}<text x='${Math.round(safeX)}' y='${Math.round(H-band/2+tagFont*0.36)}' font-family='Arial' font-size='${Math.round(tagFont)}' font-weight='bold' fill='#0b1226'>EMBASSEY</text>${footerTag}</svg>`;
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
function creativeThumb(post){
  return `<span class="post-thumb"><img alt="" loading="lazy" src="${creativeSvg(post)}"><small>${post.media_id?'Media attached ✓':'Creative preview — picture/video not attached yet'}</small></span>`;
}

/* ---------- Phase 15: Facebook-style post preview + icon toolbar ----------
   Preview STANDARD only (Harbert 29 Dec 02:02): no Facebook login, no live
   reactions/comments/shares, no invented counts. Exact text, A4-fit sheet. */
const TOOL_ICONS={
 attach:'<path d="M20 12.5 11.5 21a5.5 5.5 0 0 1-7.8-7.8L12 4.9a3.7 3.7 0 0 1 5.2 5.2l-8.3 8.3a1.85 1.85 0 0 1-2.6-2.6L14 8.2"/>',
 creative:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 5-5 3 3 3-3 3 3"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
 waiver:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
 approve:'<path d="m4.5 12.5 5 5L19.5 7"/>',
 hold:'<path d="M9 5v14M15 5v14"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 like:'<path d="M7 21V10M7 10l4.5-6c1.8 0 2.8 1.2 2.5 3l-.5 3h6a2 2 0 0 1 2 2.4l-1.2 6A2 2 0 0 1 18.3 20H7M3.5 10H7v11H3.5z"/>',
 comment:'<path d="M4 5h16v11H9l-5 4z"/>',
 share:'<path d="M13 5l7 6-7 6v-4C7 13 4.5 15 3 19c0-7 3.5-11 10-11z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>'};
const toolIcon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${TOOL_ICONS[n]||''}</svg>`;
function destinationName(channelId){
  const raw=String(channelId||'Embassey');
  const m=raw.match(/^(fb|facebook|gbp|google|web|website|yt|youtube|ig|instagram|tt|tiktok|x|tg|telegram|wa|whatsapp)[-_](.+)$/i);
  const plat={fb:'Facebook',facebook:'Facebook',gbp:'Google Business',google:'Google Business',
    web:'Website',website:'Website',yt:'YouTube',youtube:'YouTube',ig:'Instagram',instagram:'Instagram',tt:'TikTok',tiktok:'TikTok',
    x:'X',tg:'Telegram',telegram:'Telegram',wa:'WhatsApp',whatsapp:'WhatsApp'};
  const pretty=t=>t.replace(/[-_]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
  return m?`${pretty(m[2])} · ${plat[m[1].toLowerCase()]}`:pretty(raw);
}
function whenLabel(p){
  if(p.target_at) return new Date(p.target_at).toLocaleString('en-NG',
    {timeZone:'Africa/Lagos',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+' WAT';
  return p.status==='live'?'Live':p.status==='scheduled'?'Scheduled — no time recorded':'Not scheduled yet';
}
/* Phase 16: Facebook-faithful Page preview — ONE component, identical on
   every surface (Feed In, Approvals single+batch, Matrix sheet, Schedule
   tap, composer). Known FB arrangement applied without any Facebook login:
   avatar + Page name, timestamp · globe row, exact text (line breaks kept,
   hashtags/links/mentions styled visual-only — never real links), honest
   "See more" truncation that expands in-preview (exact text unchanged),
   media at FB aspect (4:5 portrait / 1.91:1 link / 1:1 thumbnail /
   9:16 reel, object-fit cover), Like/Comment/Share bar + comment box as
   visual standard only — no invented counts, not fake buttons. */
let previewWidth='a4';
try{ previewWidth=localStorage.getItem('edos_preview_width')==='phone'?'phone':'a4'; }catch{}
function previewToggle(){
  return `<p class="preview-toggle" role="group" aria-label="Preview width">
    <span>Preview as audience sees it:</span>
    <button type="button" data-preview-width="a4" aria-pressed="${previewWidth==='a4'}"
      title="Desktop / A4 width preview">Desktop / A4</button>
    <button type="button" data-preview-width="phone" aria-pressed="${previewWidth==='phone'}"
      title="Phone feed width (390px) — judge alignment as the audience sees it">Phone 390px</button></p>`;
}
function fbRichText(text){
  /* Escape first, then style tokens. Visual only: spans, never <a>. */
  return esc(text).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+|#[A-Za-z0-9_]+|@[A-Za-z0-9_.]+)/g,
    '<span class="fb-link">$1</span>');
}
/* One fold number everywhere: preview "See more", composer counter and
   generation guidance all use the same ~477-character Facebook fold. */
const FB_FOLD_CHARS=477;
function fbBody(p){
  const body=String(p.body||p.title||'');
  if(body.length<=FB_FOLD_CHARS) return `<div class="fb-body">${fbRichText(body)}</div>`;
  const cut=body.slice(0,FB_FOLD_CHARS).replace(/\s+\S*$/,'');
  return `<div class="fb-body"><span class="fb-trunc">${fbRichText(cut)}… </span><button type="button" class="fb-see-more" data-see-more aria-expanded="false" title="Expand the exact text in this preview — the words do not change">See more</button><span class="fb-full" hidden>${fbRichText(body)}</span></div>`;
}
function fbMediaAspect(p){
  const f=String(p.format||'post').toLowerCase();
  if(/link|website|web|article|blog/.test(f)) return 'link';
  if(/reel|video|story|9:16/.test(f)) return 'reel';
  if(/thumb|square|1:1/.test(f)) return 'square';
  return 'portrait';
}
function fbPreview(p,bg,extraHTML){
  const aspect=fbMediaAspect(p);
  const media=p.media_id
    ? `<div class="fb-media fb-media-${aspect}"><img alt="Creative preview for ${esc(p.title||'this post')}" loading="lazy" src="${creativeSvg(p,bg,aspect)}">
       <span class="fb-media-tag ok">Accompanying image attached ✓ — approve the exact attached visual; Moses QA ≥95 required to attach, else words-only waiver. Poster shown is the template-rendered preview.</span></div>`
    : `<div class="fb-media fb-media-${aspect}"><img alt="Accompanying image preview for ${esc(p.title||'this post')}" loading="lazy" src="${creativeSvg(p,bg,aspect)}">
       <span class="fb-media-tag">Accompanying image: deterministic template render (zero-budget, honestly labelled — not AI-generated, not QA-passed yet) · image prompt stored in package · hook ≤6 words, real portrait, AI CHIEF PRIEST tag, ${esc(formatLabel(formatTagOf(p)))} · Moses QA ≥95 attaches, below parks</span></div>`;
  return `<div class="fb-frame${previewWidth==='phone'?' is-phone':''}">
  <article class="fb-post" aria-label="Facebook Page post preview for ${esc(destinationName(p.channel_id))}">
    <header class="fb-head">
      <span class="fb-avatar"><img src="public/icons/icon.svg" alt="" width="40" height="40"></span>
      <span class="fb-who"><strong>${esc(destinationName(p.channel_id))}</strong>
      <small>${esc(whenLabel(p))} · ${toolIcon('globe')} Public</small></span>
      <span class="fb-head-icons" aria-hidden="true"><span>•••</span><span>✕</span></span>
    </header>
    ${fbBody(p)}
    ${media}
    <div class="fb-actions" aria-hidden="true">
      <span>${toolIcon('like')}Like</span><span>${toolIcon('comment')}Comment</span><span>${toolIcon('share')}Share</span>
    </div>
    <div class="fb-commentbox" aria-hidden="true">
      <span class="fb-avatar fb-avatar-sm"><img src="public/icons/icon.svg" alt="" width="28" height="28"></span>
      <span class="fb-comment-input">Write a comment…</span>
    </div>
    ${extraHTML||''}
    <p class="fb-note">Preview standard only — Like / Comment / Share and the comment box are visual layout, not live engagement. No counts invented. Approval posts nothing; scheduling is separate. Auto-send OFF.</p>
    <p class="fb-meta"><span class="pill ${p.status==='live'?'ok':p.status==='scheduled'?'navy':''}">${esc(p.status||'awaiting')}</span>
    ${esc(p.channel_id||'')} · ${esc(p.format||'post')} · ${esc(p.originator||'Source not recorded')}${p.media_waiver?' · words-only approved ✓':''}</p>
  </article></div>`;
}
/* Preview width toggle + See more: one delegated handler for every surface. */
document.addEventListener('click',e=>{
  const w=e.target.closest?.('[data-preview-width]');
  if(w){ previewWidth=w.dataset.previewWidth;
    try{ localStorage.setItem('edos_preview_width',previewWidth); }catch{}
    document.querySelectorAll('.fb-frame').forEach(f=>
      f.classList.toggle('is-phone',previewWidth==='phone'));
    document.querySelectorAll('[data-preview-width]').forEach(b=>
      b.setAttribute('aria-pressed',b.dataset.previewWidth===previewWidth));
    return; }
  const sm=e.target.closest?.('[data-see-more]');
  if(sm){ const body=sm.closest('.fb-body'); if(!body) return;
    const open=sm.getAttribute('aria-expanded')==='true';
    body.querySelector('.fb-trunc').hidden=!open;
    body.querySelector('.fb-full').hidden=open;
    sm.setAttribute('aria-expanded',String(!open));
    sm.textContent=open?'See more':'See less'; }
});
/* Phase 28 action budget: max 3 primary actions visible per surface /
   card / row. More than 3 -> 2 primary + one "More" overflow disclosure
   (the More control itself is the 3rd visible action). Destructive and
   publish controls are never rendered here — exact-approval gate only. */
/*PURE28*/
const MAX_PRIMARY_ACTIONS=3;
function splitActions(items, max){
  const cap=max||MAX_PRIMARY_ACTIONS;
  if(items.length<=cap) return {primary:items.slice(), overflow:[]};
  return {primary:items.slice(0,cap-1), overflow:items.slice(cap-1)};
}
/*/PURE28*/
function overflowMenu(items, label){
  if(!items.length) return '';
  return `<details class="overflow"><summary aria-label="More actions">${esc(label||'More')} ▾</summary>
    <span class="overflow-list">${items.join('')}</span></details>`;
}
function actionBar(buttons, opts){
  const o=opts||{};
  const parts=o.primary!=null
    ? {primary:buttons.slice(0,o.primary), overflow:buttons.slice(o.primary)}
    : splitActions(buttons);
  return `<span class="action-bar ${o.cls||''}" role="group" aria-label="${esc(o.label||'Actions')}">`
    + parts.primary.join('') + overflowMenu(parts.overflow, o.moreLabel) + '</span>';
}
/* Phase 29 journey metric: taps from entering a screen to the decision.
   Counted on-device only; shown plainly so friction is visible, not felt. */
let tapsSinceEntry=0;
document.addEventListener('click',e=>{
  if(e.target.closest('button,summary,a[href],input[type=checkbox]')) tapsSinceEntry++;
},true);
function journeyRecord(kind){
  try{ const log=JSON.parse(localStorage.getItem('edos_journey')||'[]');
    log.push({kind,taps:tapsSinceEntry,at:new Date().toISOString()});
    localStorage.setItem('edos_journey',JSON.stringify(log.slice(-50)));
  }catch{}
  return tapsSinceEntry;
}
function journeyLast(kind){
  try{ const log=JSON.parse(localStorage.getItem('edos_journey')||'[]')
    .filter(x=>x.kind===kind); return log.length?log[log.length-1].taps:null;
  }catch{ return null; }
}
const CONTEXT={
  today:['Today','Your one decision first','Tap the gold button'],
  matrix:['All posts','Every post by destination','Tap a post to preview it'],
  inbox:['Inbox','Messages that need you','Tap a conversation'],
  approvals:['Approvals','Safe lane first — you decide','Tap “Approve all safe”'],
  more:['More','Receipts, schedule, tools','Tap Receipts or Schedule']};
function contextBar(door){
  const c=CONTEXT[door]||CONTEXT.today;
  const ta=journeyLast('approve'), tr=journeyLast('receipt');
  const metric=(ta!=null||tr!=null)
    ? `<span class="ctx-metric">${ta!=null?'Last approval: '+ta+' tap(s)':''}${ta!=null&&tr!=null?' · ':''}${tr!=null?'Last receipt: '+tr+' tap(s)':''} · target ≤3</span>`:'';
  return `<p class="context-bar" aria-label="Where you are">
    <span class="ctx-here">You are here: <strong>${esc(c[0])}</strong></span>
    <span>${esc(c[1])}</span><span class="ctx-next">Next: ${esc(c[2])}</span>${metric}</p>`;
}
/* Icon toolbar: every tool is a real 44px button, icon + visible label + title.
   Phase 28: Approve + Copy stay primary (Words-only swaps in when ticked);
   Attach / Creative / Hold live in More. */
function postToolbar(p, context){
  const waived=state.waivers.has(p.id)||p.media_waiver;
  const tools=[
    ['attach','Attach media','Attach a picture/video or hosted link to this post'],
    ['creative','Creative','Jump to the creative / media area'],
    ['copy','Copy exact text','Copy the exact post text, unchanged'],
    ['waiver',waived?'Words-only ✓':'Words only','Approve words only — picture/video must follow before scheduling'],
    ['approve',context==='review'?'Approve batch':'Add to approve batch',
      context==='review'?'Approve every exact text in this batch (posts nothing)'
        :'Select this post for the batch-25 exact-text review in Approvals'],
    ['hold','Hold / back','Hold this post as-is and go back — nothing changes']];
  const byTool={}; tools.forEach(([t,label,title])=>{ byTool[t]=
    `<button type="button" class="tool" data-tool="${t}" data-tool-post="${p.id}" title="${esc(title)}"
      ${t==='waiver'?`aria-pressed="${!!waived}"`:''}>${toolIcon(t)}<span>${label}</span></button>`; });
  const order=waived?['approve','waiver','copy','attach','creative','hold']
                    :['approve','copy','attach','creative','waiver','hold'];
  return `<nav class="tool-bar" aria-label="Post tools">${actionBar(order.map(t=>byTool[t]),
    {label:'Post tools'})}</nav>`;
}
async function copyExact(p,msgEl){
  try{ await navigator.clipboard.writeText(p.body||'');
    if(msgEl) msgEl.textContent='Copied exact text ✓'; toast('Copied exact text ✓');
  }catch{ if(msgEl) msgEl.textContent='Copy blocked by browser — long-press the preview text to copy.'; }
}

/* ---------- Phase 14: brand logos, division glyphs, charts (pure SVG/CSS,
   zero-stack, no chart library, data-light). Logos are recognizable brand
   marks drawn as inline SVG so they work offline and never 404. ---------- */
function brandIcon(id, size=44){
  const s=size;
  if(id==='facebook') return `<svg class="brand-logo" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="Facebook"><rect width="48" height="48" rx="12" fill="#1877F2"/><path fill="#fff" d="M32.5 48V29h6.4l1-7.4h-7.4v-4.7c0-2.1 1-3.6 3.8-3.6h3.6V6.6c-.6-.1-2.8-.3-5.3-.3-5.2 0-8.8 3.2-8.8 9v6.3h-5.9V29h5.9v19z"/></svg>`;
  if(id==='google') return `<svg class="brand-logo" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="Google"><rect width="48" height="48" rx="12" fill="#fff"/><g transform="translate(7 7) scale(.71)"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9z"/></g></svg>`;
  if(id==='website') return `<svg class="brand-logo" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="Website"><rect width="48" height="48" rx="12" fill="#7C3AED"/><g fill="none" stroke="#fff" stroke-width="2.4"><circle cx="24" cy="24" r="13"/><ellipse cx="24" cy="24" rx="6" ry="13"/><path d="M11 24h26M13.5 17h21M13.5 31h21"/></g></svg>`;
  if(id==='youtube') return `<svg class="brand-logo" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="YouTube"><rect width="48" height="48" rx="12" fill="#FF0000"/><rect x="7" y="13" width="34" height="22" rx="6" fill="#fff"/><path fill="#FF0000" d="M21 18.5v11l9.5-5.5z"/></svg>`;
  if(id==='tiktok') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="TikTok"><rect width="48" height="48" rx="12" fill="#010101"/><path fill="#25F4EE" d="M30 10v17.2a6.4 6.4 0 1 1-4.4-6V15a11.8 11.8 0 1 0 9.6 11.6V17c2 1.6 4.4 2.6 7 2.8V14c-2.8 0-5.4-1.2-7-3.2V10z" opacity=".85"/><path fill="#FE2C55" d="M32 8v17.2a6.4 6.4 0 1 1-4.4-6V13a11.8 11.8 0 1 0 9.6 11.6V15c2 1.6 4.4 2.6 7 2.8V12c-2.8 0-5.4-1.2-7-3.2V8z" opacity=".8"/><path fill="#fff" d="M31 9v17.2a6.4 6.4 0 1 1-4.4-6V14a11.8 11.8 0 1 0 9.6 11.6V16c2 1.6 4.4 2.6 7 2.8V13c-2.8 0-5.4-1.2-7-3.2V9z"/></svg>`;
  if(id==='instagram') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="Instagram"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".5" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#igg)"/><g fill="none" stroke="#fff" stroke-width="2.6"><rect x="13" y="13" width="22" height="22" rx="6"/><circle cx="24" cy="24" r="5.5"/></g><circle cx="31.5" cy="16.5" r="1.8" fill="#fff"/></svg>`;
  if(id==='x') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="X"><rect width="48" height="48" rx="12" fill="#000"/><path fill="#fff" d="M27.6 21.5 36.6 11h-2.1l-7.8 9.1L20.5 11h-7.2l9.4 13.7L12.7 36h2.1l8.3-9.6 6.6 9.6h7.2zm-2.9 3.4-.9-1.4-7.6-10.9h3.2l6.1 8.8.9 1.4 8 11.5h-3.2z"/></svg>`;
  if(id==='telegram') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="Telegram"><rect width="48" height="48" rx="12" fill="#229ED9"/><path fill="#fff" d="M38.6 13.2 33 34.6c-.4 1.8-1.5 2.3-3 1.4l-8.3-6.1-4 3.8c-.4.4-.8.8-1.7.8l.6-8.5 15.5-14c.7-.6-.2-.9-1-.3L11.9 23.8l-8.3-2.6c-1.8-.6-1.8-1.8.4-2.7l32.4-12.5c1.5-.6 2.8.4 2.2 7.2z" transform="scale(.92) translate(2 2)"/></svg>`;
  if(id==='whatsapp') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="WhatsApp"><rect width="48" height="48" rx="12" fill="#25D366"/><path fill="#fff" d="M24 10a13.6 13.6 0 0 0-11.6 20.7L10.5 38l7.5-2A13.6 13.6 0 1 0 24 10zm7.2 19.2c-.3.9-1.8 1.7-2.5 1.8-.6.1-1.4.2-4.6-1-3.9-1.6-6.4-5.6-6.6-5.9-.2-.3-1.6-2.1-1.6-4s1-2.8 1.3-3.2c.4-.4.8-.5 1-.5h.8c.2 0 .6-.1.9.7l1.3 3c.1.2.2.5 0 .8l-.6.9c-.2.3-.4.6-.2 1.1.2.5 1 1.7 2.2 2.7 1.5 1.4 2.8 1.8 3.2 2 .4.2.7.2.9-.1l1.2-1.4c.3-.4.6-.3 1-.2l3 1.4c.4.2.7.3.8.5 0 .1 0 .9-.3 1.4z"/></svg>`;
  if(id==='github') return `<svg class="brand-logo sm" width="${s}" height="${s}" viewBox="0 0 48 48" role="img" aria-label="GitHub"><rect width="48" height="48" rx="12" fill="#181717"/><path fill="#fff" d="M24 10a14 14 0 0 0-4.4 27.3c.7.1.9-.3.9-.7v-2.4c-3.6.8-4.4-1.7-4.4-1.7-.6-1.5-1.4-1.9-1.4-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3 1.4 3.8 1.1.1-.9.5-1.4.8-1.8-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.6.1-3.4 0 0 1.1-.3 3.5 1.3a12.2 12.2 0 0 1 6.4 0c2.4-1.6 3.5-1.3 3.5-1.3.7 1.8.2 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .4.2.8 1 .7A14 14 0 0 0 24 10z"/></svg>`;
  return `<svg class="brand-logo" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#0b1226"/><g fill="#d4a017"><circle cx="16" cy="16" r="4"/><circle cx="32" cy="16" r="4"/><circle cx="16" cy="32" r="4"/><circle cx="32" cy="32" r="4"/></g></svg>`;
}
function divisionIcon(meta, size=40){
  const g={cap:'<path d="M24 13 6 21l18 8 14-6.2V34h4V21z"/><path d="M14 26.5V35c0 3 20 3 20 0v-8.5l-10 4.4z"/>',
    code:'<path d="M17 15 8 24l9 9 3-3-6-6 6-6zm14 0-3 3 6 6-6 6 3 3 9-9zM27 11l-6 26h4l6-26z"/>',
    play:'<path d="M17 12v24l20-12z"/>',
    sun:'<circle cx="24" cy="24" r="8"/><path d="M24 5v7M24 36v7M5 24h7M36 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" stroke-width="4" stroke-linecap="round"/>',
    book:'<path d="M12 8h20a4 4 0 0 1 4 4v28H16a4 4 0 0 1-4-4zm4 28h16v-4H16z"/>'}[meta.glyph]||'';
  const stroke = meta.glyph==='sun' ? `fill="${meta.color}" stroke="${meta.color}"` : `fill="${meta.color}"`;
  return `<svg class="div-logo" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="${meta.color}1f"/><g ${stroke}>${g}</g></svg>`;
}
/* Donut: segments [{label,value,color,filter}] — tap legend to act. */
function donutChart(segments, centerTop, centerBottom){
  const total=segments.reduce((a,s)=>a+s.value,0)||1; let acc=0; const R=54, C=2*Math.PI*R;
  const arcs=segments.filter(s=>s.value>0).map(s=>{
    const frac=s.value/total, dash=frac*C, off=-acc*C; acc+=frac;
    return `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${s.color}" stroke-width="20"
      stroke-dasharray="${Math.max(dash-2,0)} ${C-dash+2}" stroke-dashoffset="${off}"
      transform="rotate(-90 70 70)" class="donut-arc"><title>${esc(s.label)}: ${s.value} (${Math.round(frac*100)}%)</title></circle>`;}).join('');
  const legend=segments.map(s=>`<button class="legend" ${s.filter?`data-go="matrix" data-mx-filter="${s.filter}"`:''}
    aria-label="${esc(s.label)} ${s.value}"><span class="dot" style="background:${s.color}"></span>
    <span class="legend-label">${esc(s.label)}</span><strong>${s.value}</strong>
    <small>${Math.round(s.value/total*100)}%</small></button>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 140 140" class="donut" role="img"
    aria-label="${esc(centerBottom)} ${esc(centerTop)}">${arcs}
    <text x="70" y="68" text-anchor="middle" class="donut-top">${esc(centerTop)}</text>
    <text x="70" y="88" text-anchor="middle" class="donut-bottom">${esc(centerBottom)}</text></svg>
    <div class="legend-list">${legend}</div></div>`;
}
function barRows(rows){ /* rows [{label,value,color,icon,go,door}] */
  const max=Math.max(...rows.map(r=>r.value),1);
  return `<div class="bars">${rows.map(r=>`<button class="bar-row" ${r.door?`data-go="inbox" data-inbox-door="${r.door}"`:'data-go="matrix"'}
    aria-label="${esc(r.label)} ${r.value}">${r.icon||''}<span class="bar-label">${esc(r.label)}</span>
    <span class="bar-track"><span class="bar-fill" style="--w:${Math.round(r.value/max*100)}%;background:${r.color}"></span></span>
    <strong>${r.value}</strong></button>`).join('')}</div>`;
}
function countUp(el){ document.querySelectorAll('[data-count]').forEach(n=>{
  const target=+n.dataset.count; if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches){n.textContent=target;return;}
  const t0=performance.now(); const tick=t=>{const p=Math.min((t-t0)/700,1);
    n.textContent=Math.round(target*(1-Math.pow(1-p,3))); if(p<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick); }); }

/* ---------- feedback: toasts, offline, update ---------- */
function toast(msg, kind='ok'){
  let box = $('#toasts');
  if(!box){ box=document.createElement('div'); box.id='toasts'; box.setAttribute('aria-live','polite'); document.body.append(box); }
  const t=document.createElement('div'); t.className='toast '+kind; t.textContent=msg; box.append(t);
  setTimeout(()=>t.remove(), 5200);
}
function netBanner(){
  let b=$('#net-banner');
  if(navigator.onLine){ b?.remove(); return; }
  if(!b){ b=document.createElement('div'); b.id='net-banner'; b.className='banner'; b.setAttribute('role','status');
    b.textContent='Offline — showing the shell. Live data returns when connection returns.'; document.body.prepend(b); }
}
addEventListener('offline',netBanner); addEventListener('online',()=>{netBanner();toast('Back online ✓');});
const skeleton = n => Array.from({length:n||3},()=>'<div class="skeleton" aria-hidden="true"></div>').join('')
  + '<span class="sr" role="status">Loading…</span>';
function errorBox(el,msg,retry){
  el.innerHTML=`<div class="notice" role="alert"><strong>Could not load.</strong> ${esc(msg)}<br>
    <button data-retry>Retry</button></div>`;
  el.querySelector('[data-retry]').onclick=()=>{ el.innerHTML=skeleton(); retry(); };
}

/* ---------- navigation: routing, trail, history, scroll dock ---------- */
function parseRoute(){ const raw=location.hash.replace(/^#\/?/,'');
  const [path,qs]=raw.split('?'); const door=DOORS.includes(path)?path:'today';
  return {door, params:new URLSearchParams(qs||'')}; }
function route(){ return parseRoute().door; }
function hashFor(door,opts={}){ const q=new URLSearchParams();
  if(opts.anchor) q.set('section',opts.anchor.replace(/^#/,''));
  if(door==='matrix'&&state.mxFilter!=='all') q.set('filter',state.mxFilter);
  if(door==='inbox'&&state.inboxDoor!=='all') q.set('door',state.inboxDoor);
  const qs=q.toString(); return '#/'+door+(qs?'?'+qs:''); }
function go(door,opts={}){
  if(opts.mxFilter){ state.mxFilter=opts.mxFilter; state.mxShown=25; }
  if(opts.inboxDoor) state.inboxDoor=opts.inboxDoor;
  saveState(); render(door,opts); }
function render(door, opts={}){
  const generation = ++renderGeneration;
  door = DOORS.includes(door)?door:'today';
  // Tapping the current bottom-nav door = scroll to top (platform convention),
  // never a wasteful re-render that loses place/selection.
  if(door===current && !opts.fromHistory && !opts.anchor && !opts.force){
    window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(!opts.fromHistory && door!==current){
    const prev={door:current,scroll:window.scrollY};
    if(stack[stack.length-1]?.door!==prev.door) stack.push(prev);
    forwardStack=[];
  }
  state.scrolls[current]=window.scrollY;
  current=door; saveState();
  const h=hashFor(door,opts);
  if(location.hash!==h) history[opts.replace?'replaceState':'pushState']({door},'',h);
  document.title=LABEL[door]+' · Embassey Distribution OS';
  document.querySelectorAll('.doors button').forEach(b=>{
    if(b.dataset.door===door) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current'); });
  renderTrail();
  tapsSinceEntry=0;
  view.innerHTML = contextBar(door) + screens[door]();
  bindGo();
  const landed=()=>{ if(opts.anchor){ jumpTo(opts.anchor); }
    else window.scrollTo(0, opts.scroll ?? state.scrolls[door] ?? 0);
    updateDock(); };
  landed();
  // Focus the new screen heading for keyboard/screen-reader users (not on boot).
  if(opts.focus!==false && !opts.anchor){ const h1=view.querySelector('h1');
    if(h1){ h1.tabIndex=-1; h1.focus({preventScroll:true}); } }
  Promise.resolve(hydrateLive(door,generation)).then(()=>{
    if(generation!==renderGeneration || current!==door) return;
    if(opts.anchor) jumpTo(opts.anchor); updateDock();
  }).catch(()=>{});
}
function jumpTo(sel){ const t=document.querySelector(sel); if(!t) return false;
  t.scrollIntoView({behavior:'smooth',block:'start'});
  if(!t.hasAttribute('tabindex')) t.tabIndex=-1;
  t.focus({preventScroll:true}); return true; }
function renderTrail(){
  // Home has NO Back button. Trail only on deeper screens.
  if(current==='today' && !stack.length){ trail.hidden=true; trail.innerHTML=''; return; }
  trail.hidden=false;
  const crumbs=[...stack.map(s=>s.door),current];
  // Long trails collapse (first › … › previous › current); … opens History.
  const shown=crumbs.length>4
    ? [{d:crumbs[0],i:0},{ellipsis:true},{d:crumbs[crumbs.length-2],i:crumbs.length-2},
       {d:current,i:crumbs.length-1}]
    : crumbs.map((d,i)=>({d,i}));
  trail.innerHTML =
    (stack.length?`<button id="nav-back">← Back to ${esc(LABEL[stack[stack.length-1].door])}</button>`:'')
    + `<button id="nav-home">Home</button>`
    + `<nav aria-label="Breadcrumb">${shown.map(x=> x.ellipsis
        ? `<button class="crumb" id="crumb-more" aria-label="Show full history">…</button>`
        : x.i===crumbs.length-1
        ? `<span aria-current="page">${esc(LABEL[x.d])}</span>`
        : `<button class="crumb" data-crumb="${x.i}">${esc(LABEL[x.d])}</button>`).join(' › ')}</nav>`
    + (forwardStack.length?`<button id="nav-fwd">Forward →</button>`:'')
    + `<button id="nav-history">History</button>`;
  const back=$('#nav-back'); if(back) back.onclick=goBack;
  $('#nav-home').onclick=()=>{ stack=[]; forwardStack=[]; state.scrolls={}; render('today',{fromHistory:true,scroll:0}); };
  const fwd=$('#nav-fwd'); if(fwd) fwd.onclick=goForward;
  trail.querySelectorAll('[data-crumb]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.crumb, target=stack[i];
    forwardStack=[...stack.slice(i+1),{door:current,scroll:window.scrollY},...forwardStack];
    stack=stack.slice(0,i); render(target.door,{fromHistory:true,scroll:target.scroll}); });
  $('#nav-history').onclick=openHistory;
  const cm=$('#crumb-more'); if(cm) cm.onclick=openHistory;
}
function goBack(){ const p=stack.pop(); if(!p) return;
  forwardStack.push({door:current,scroll:window.scrollY});
  render(p.door,{fromHistory:true,scroll:p.scroll}); }
function goForward(){ const n=forwardStack.pop(); if(!n) return;
  stack.push({door:current,scroll:window.scrollY});
  render(n.door,{fromHistory:true,scroll:n.scroll}); }
function openHistory(){
  const items=[...forwardStack].reverse().map((s,i)=>({d:s.door,tag:'Forward',act:()=>{for(let k=0;k<=i;k++)goForward();}}))
    .concat([{d:current,tag:'You are here',act:null}])
    .concat([...stack].reverse().map((s,i)=>({d:s.door,tag:'Earlier',act:()=>{for(let k=0;k<=i;k++)goBack();}})));
  openSheetHTML('History', items.map((x,i)=>
    `<button class="row" data-hist="${i}" ${x.act?'':'disabled'}><strong>${esc(LABEL[x.d])}</strong>
     <small>${esc(x.tag)}</small></button>`).join('') || '<div class="empty">No history yet.</div>',
    sh=>sh.querySelectorAll('[data-hist]').forEach(b=>b.onclick=()=>{
      closeSheet(); items[+b.dataset.hist].act?.(); }));
}
addEventListener('popstate',()=>{ const {door:d,params}=parseRoute();
  if(params.get('section') && d===current){ jumpTo('#'+params.get('section')); return; }
  if(d===current) return;
  if(stack.length && stack[stack.length-1].door===d){ // browser Back
    const p=stack.pop(); forwardStack.push({door:current,scroll:window.scrollY});
    render(d,{fromHistory:true,replace:true,scroll:p.scroll}); return; }
  if(forwardStack.length && forwardStack[forwardStack.length-1].door===d){ // browser Forward
    const n=forwardStack.pop(); stack.push({door:current,scroll:window.scrollY});
    render(d,{fromHistory:true,replace:true,scroll:n.scroll}); return; }
  render(d,{fromHistory:true,replace:true,scroll:0}); });
function updateDock(){
  let dock=$('#dock');
  if(!dock){ dock=document.createElement('div'); dock.id='dock'; dock.className='dock';
    dock.innerHTML=`<button id="dock-prev" aria-label="Previous section">↑</button>
      <button id="dock-top" aria-label="Back to top">0%</button>
      <button id="dock-next" aria-label="Next section">↓</button>`;
    document.body.append(dock);
    const heads=()=>[...view.querySelectorAll('h1,h2')];
    $('#dock-next').onclick=()=>{ const h=heads().find(x=>x.getBoundingClientRect().top>90);
      h?h.scrollIntoView({behavior:'smooth'}):window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'}); };
    $('#dock-prev').onclick=()=>{ const hs=heads().filter(x=>x.getBoundingClientRect().top<-10);
      hs.length?hs[hs.length-1].scrollIntoView({behavior:'smooth'}):window.scrollTo({top:0,behavior:'smooth'}); };
    $('#dock-top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
    addEventListener('scroll',()=>{ const max=document.documentElement.scrollHeight-innerHeight;
      const pct=max>0?Math.round(scrollY/max*100):0;
      const t=$('#dock-top'); if(t)t.textContent=pct+'%';
      dock.hidden = document.documentElement.scrollHeight < innerHeight*1.4; },{passive:true});
  }
  dock.hidden = document.documentElement.scrollHeight < innerHeight*1.4;
}
function bindGo(){ view.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>{
  go(el.dataset.go,{anchor:el.dataset.anchor||null,
    mxFilter:el.dataset.mxFilter||null, inboxDoor:el.dataset.inboxDoor||null}); });
  view.querySelectorAll('[data-jump]').forEach(el=>el.onclick=()=>jumpTo(el.dataset.jump));
  view.querySelectorAll('[data-more-target]').forEach(el=>el.onclick=()=>{
    if(!jumpTo(el.dataset.moreTarget)) toast('Section loads after login','warn'); });
  const utm=$('#utm-copy'); if(utm) utm.onclick=async()=>{
    const raw=$('#utm-url').value.trim(), ch=$('#utm-ch').value.trim()||'distribution-os';
    if(!/^https:\/\//.test(raw)){ $('#utm-msg').textContent='Paste an https:// link first.'; return; }
    const u=new URL(raw); u.searchParams.set('utm_source',ch);
    u.searchParams.set('utm_medium','distribution-os'); u.searchParams.set('utm_campaign','embassey');
    await navigator.clipboard.writeText(u.toString());
    $('#utm-msg').textContent='Tracked link copied ✓'; };
  const swc=$('#sw-check'); if(swc) swc.onclick=async()=>{
    const msg=$('#sw-msg'); msg.textContent='Checking…';
    try{ const reg=await navigator.serviceWorker?.getRegistration();
      if(!reg){ msg.textContent='No service worker here — reload the page.'; return; }
      await reg.update();
      msg.textContent=reg.waiting?'Update ready — tap Reload in the update toast.':'You are on the latest version ✓';
    }catch{ msg.textContent='Check failed — reload the page.'; } };
}

/* ---------- screens (no dead ends: every tap opens its thing) ---------- */
const partitionCards = () => `<div class="partition-grid">${EDOS.partitions.map(p=>`
  <button class="card partition" data-go="${p.id==='other'?'more':'inbox'}"
    ${p.id==='other'?'data-anchor="#more-engines"':`data-inbox-door="${p.id}"`}
    style="--brand:${p.color}" aria-label="${esc(p.label)}${p.count?' '+p.count:''}">
    ${brandIcon(p.id,52)}
    <span class="partition-main"><strong>${esc(p.label)}</strong>
    ${p.count?`<span class="partition-count">${p.count}</span>`:''}
    <small>${esc(p.note)}</small></span>
    ${p.id==='other'?`<span class="other-logos">${EDOS.otherPlatforms.map(n=>brandIcon(n.toLowerCase(),28)).join('')}</span>`:''}
    <span class="partition-arrow" aria-hidden="true">→</span></button>`).join('')}</div>`;

const MORE_TARGETS = {'Calendar':'#more-calendar','Feed In':'#more-feed','Agent Mailbox':'#live-mailbox',
 'Creative Studio':'#more-creative','Prompt Library (100 Muse prompts)':'#more-prompts','Drive Library (9 shared folders)':'#live-drive',
 'Latest AI News':'#engine-news','Viral Winners':'#engine-viral','Intelligence SEO/AEO/GEO':'#engine-seo',
 'Funnel & Convert':'#live-gates','Automate':'#engine-automate','Governance':'#live-gates',
 'Launch QA':'#live-gates','Distribution — Rule the Game':'#engine-distribution','Pro Audit':'#live-gates','Export App':'#engine-export'};

/* Phase 18 format-mix: weekly rotation per Facebook Page (Academy first)
   for Matrix/calendar planning + receipts-only metrics board. */
function formatMixPlanHTML(){
  const fb=CREATE_GROUPS[0].destinations;
  return '<div class="table-wrap"><table class="scan-table mix-table"><thead><tr><th scope="col">Facebook Page</th>'
    +MIX_DAYS.map(d=>'<th scope="col">'+d+'</th>').join('')+'</tr></thead><tbody>'
    +fb.map((d,i)=>'<tr><td data-label="Page"><strong>'+esc(d.name)+'</strong><small>keyword '+pageKeyword(d.id)+' · CTA rotation: '
      +[0,1,2,3].map(k=>ctaRotation(d.id,k)).join(' → ')+'</small></td>'
      +mixRotation(i).map(x=>'<td data-label="'+x.day+'">'+esc(formatLabel(x.format))+'</td>').join('')
      +'</tr>').join('')
    +'</tbody></table></div><small>Rotation: thread · long authority · single image hook · carousel · reel \u226420s · question, offset per Page so Pages never clone each other. '
    +'Every generated item carries its format tag + first-comment CTA. Month 1 no selling.</small>';
}
function formatMetricsBoardHTML(rows){
  const metrics=formatMetrics(rows), read=winnersRead(metrics);
  const cell=v=>typeof v==='number'?v:'— not recorded';
  return '<h3>Format mix results — per format, per Page (real receipts only)</h3>'
    +(metrics.length?'<div class="table-wrap"><table class="scan-table mix-table"><thead><tr>'
      +['Page','Format','Posts','Live','Reach','Comments','Shares','Saves','Chats','Leads']
        .map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'
      +metrics.map(m=>'<tr><td data-label="Page">'+esc(destinationName(m.channel))+'</td>'
        +'<td data-label="Format">'+esc(formatLabel(m.format))+'</td>'
        +'<td data-label="Posts">'+m.posts+'</td><td data-label="Live">'+m.live+'</td>'
        +['reach','comments','shares','saves','chats','leads']
          .map(k=>'<td data-label="'+k+'">'+cell(m[k])+'</td>').join('')+'</tr>').join('')
      +'</tbody></table></div>'
      :'<div class="empty">No format receipts yet — honest empty.</div>')
    +'<p><span class="pill '+(read.verdict==='ranked'?'ok':'navy')+'">Winners Engine: '+esc(read.verdict)+'</span> '
    +'<small>'+esc(read.note)+'</small></p>'
    +(read.ranked?'<p><small>Direction so far: '+read.ranked.slice(0,3)
      .map(r=>esc(formatLabel(r.format))+' on '+esc(destinationName(r.channel))
        +' ('+r.engagement+' engagement / '+r.live+' live)').join(' · ')+'</small></p>':'');
}
/* Phase 19d: YouTube channel card — OAuth connected, verified stats synced
   29 Dec 2026; private test upload receipt e83ifr-2aqk (PRIVATE only,
   thumbnail A set, processing at 12:36 WAT readback); public gated. */
function youtubeChannelCardHTML(){
  const c=YT_CHANNEL;
  return `<section class="row yt-channel" aria-label="YouTube channel AI CHIEF PRIEST TV">
  <header class="yt-head">${brandIcon('youtube',44)}<span><strong>${esc(c.name)}</strong>
  <small>${esc(c.handle)} · <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)}</a></small></span>
  <span class="pill ok">OAuth connected · verified 29 Dec 2026</span> <span class="pill ok">Private test uploaded · e83ifr-2aqk · PRIVATE</span> <span class="pill bad">Public gated — separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)</span> <span class="pill bad">API audit 29 Dec afternoon: 401 — credential refresh issue, flagged; do not reconnect from here</span></header>
  <p><small>“${esc(c.tagline)}” · ${esc(c.description)}</small></p>
  <p><span class="pill navy">Analytics latest 28 days (verified 29 Dec 2026): 3 views · 6 estimated minutes watched · 2:01 average view duration · 0 subscribers gained · 0 lost</span>
  <span class="pill">Data API returned: subscriberCount 0 · viewCount 0 · videoCount 0 — returned values only, not verified totals; discrepancy with Analytics views noted</span>
  <span class="pill">Channel ID ${esc(c.channelId)} · OAuth connected via custom.youtube connector</span>
  <span class="pill">Owner-supplied screenshot 29 Dec 2026: Analytics / Edit channel owner view · tabs Videos / Shorts / Playlists / Posts</span>
  <span class="pill">1 visible video: DLPilot by Embassey — SLA… · 2:02 · 3 views · 4 days ago · 0 likes · 0 comments (owner-supplied screenshot)</span></p>
  <p><small>Edit-channel confirms (owner-supplied): Name AI CHIEF PRIEST TV · Handle @AIChiefPriestTV ·
  Channel URL https://www.youtube.com/@AIChiefPriestTV · My community OFF · Privacy: subscriptions private ON.
  No channel edits without Harbert exact approval. Recommendations only: banner safe-area fix
  (mobile crop truncates banner, “PRIEST” cropped — keep tagline/name inside the mobile safe area),
  description completion, and community posts when he approves turning My community on.</small></p>
  <p><small><strong>Private upload receipt:</strong> Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.
  This system otherwise prepares draft/packages only — nothing else is uploaded, published or scheduled to YouTube from here,
  and nothing is spent. Approvals: exact-text + exact-visual, batch 25, auto-send OFF. Month 1 no selling.</small></p>
  <p><button type="button" class="tool tool-approve btn-primary" data-compose title="Create post — pick YouTube for a long-video or Shorts package; output lands in Approvals, uploads nothing">${toolIcon('creative')}<span>Create YouTube package</span></button></p></section>`;
}
/* Phase 22: YouTube War Room — plan only. Nothing publishes, changes or
   spends from here; every package needs exact-text + exact-visual approval. */
function youtubeWarRoomHTML(){
  const w=YT_WAR_ROOM, m=warRoomMath(w.targetSubs,w.days);
  const li=a=>a.map(x=>`<li>${esc(x)}</li>`).join('');
  return `<section class="row yt-war-room" aria-label="YouTube War Room AI CHIEF PRIEST TV">
  <header class="yt-head">${brandIcon('youtube',44)}<span><strong>YouTube War Room — AI CHIEF PRIEST TV</strong>
  <small>@AIChiefPriestTV · 30-day sprint plan · draft-only · exact approval gates</small></span>
  <span class="pill bad">No guarantee · no bots · no fake engagement</span>
  <span class="pill bad">API audit gate: 401 on 29 Dec afternoon — credential refresh issue flagged, do not reconnect here</span></header>
  <p><strong>Brutal honest math.</strong> Target: ${m.target.toLocaleString('en-NG')} subscribers in ${m.days} days =
  <strong>${m.perDay.toLocaleString('en-NG')} net new subscribers every day</strong> (~${m.perHour.toLocaleString('en-NG')}/hour, every hour, for 30 days).
  Baseline today: Analytics 28d = 3 views · 6 min watched · 2:01 avg · 0 gained/lost; Data API returned 0/0/0 (discrepant, returned values only).
  Private test e83ifr-2aqk stays PRIVATE. From this baseline, 1m in one month is not a forecast and nobody honest can guarantee it —
  it would need multiple viral breakouts. We chase it with volume + quality + distribution, and judge by receipts:
  views, watch time, CTR, retention, subscribers gained per video. No bots, no sub-for-sub, no bought views — ever (channel-killing, policy breach).</p>
  <p><span class="pill navy">At 1% view→subscriber conversion: ~${m.viewsPerDayAt1Pct.toLocaleString('en-NG')} views/day needed</span>
  <span class="pill navy">At 5%: ~${m.viewsPerDayAt5Pct.toLocaleString('en-NG')} views/day</span>
  <span class="pill">Ladder we can verify: first 100 → 1,000 → 10,000 → 100,000 → 1,000,000. Each rung unlocks the next push; no rung is promised.</span></p>
  <h3>Content pillars (rotate, never clone)</h3><ul>${li(w.pillars)}</ul>
  <h3>Cadence</h3><ul>${li(w.cadence)}</ul>
  <h3>First 7 packages (draft list — each needs exact approval before anything uploads)</h3>
  <ol>${w.first7.map(f=>`<li><strong>${esc(f.title)}</strong> — ${esc(f.format)} · ${esc(f.pillar)}<br><small>Hook: ${esc(f.hook)} · Thumbnail: ${esc(f.thumbnail)} · CTA: ${esc(f.cta)}</small></li>`).join('')}</ol>
  <h3>30-day calendar</h3><ul>${li(w.calendar)}</ul><h3>Channel alignment pack (exact-approval gated)</h3><ul>${li(w.alignment)}</ul><h3>Analytics kill/scale</h3><ul>${li(w.killScale)}</ul><h3>Hooks + thumbnail rules</h3><ul>${li(w.hookRules)}</ul>
  <h3>Cross-post (bank every viewer)</h3><ul>${li(w.crossPost)}</ul>
  <h3>Analytics experiments (one variable at a time, receipts only)</h3><ul>${li(w.experiments)}</ul>
  <h3>Compliance + AI disclosure</h3><ul>${li(w.compliance)}</ul>
  <h3>YouTube Compliance Gate — Moses park rules (block approval/schedule)</h3><ul>${li(w.complianceGate)}</ul><h3>Approval gates — nothing moves without Harbert</h3><ul>${li(w.gates)}</ul>
  <p><small>${esc(w.receipt)}</small></p><p><small>War Room is a plan board only: no publish, no schedule, no privacy change, no channel edit, no spend, no reconnect of the 401 credential from here.</small></p>
  </section>`;
}
const screens = {
  today: () => `
    <section class="hero"><div><div class="kick"><span class="live-dot" aria-hidden="true"></span>EMBASSEY GROUP · OSHODI, LAGOS · LIVE</div>
      <h1>Good day, AI CHIEF PRIEST</h1>
      <p>Agents create. You approve exact text. System distributes. Receipts prove it.</p>
      <p><span class="pill">Auto-send OFF</span> <span class="pill">Batch ${EDOS.batchSize}</span>
      <span class="pill">Exact-text gate</span></p>
      <p><button data-go="approvals">Review approvals →</button>
      <button data-go="matrix">Post Directory →</button></p></div></section>
    <section class="row start-here" aria-label="Start here"><strong>Start here — 3 taps</strong>
      <ol><li><button data-go="approvals">1 · Review posts</button></li>
      <li><button data-go="approvals">2 · Approve exact words (+ picture, or words-only)</button></li>
      <li><button data-go="matrix" data-mx-filter="scheduled">3 · Schedule &amp; receipts</button></li></ol>
      <small>Nothing posts without your yes. Auto-send is OFF.</small></section>
    <div id="live-viz">${skeleton(2)}</div>
    <div id="live-decisions">${skeleton(2)}</div>
    <div id="live-counts">${skeleton(2)}</div>
    <section class="row install-help"><strong>Install on your devices</strong>
      <ul><li><strong>Windows / Android:</strong> tap Install app when it appears, or browser menu → Install app.</li>
      <li><strong>iPhone:</strong> Safari → Share → Add to Home Screen.</li></ul>
      <small>Same live system everywhere. Owner login still required for live records.</small></section>
    <h2>Channels</h2>${partitionCards()}${youtubeChannelCardHTML()}${youtubeWarRoomHTML()}
    <h2>Five divisions</h2>
    <div class="division-grid">${EDOS.divisions.map((d,i)=>{const m=EDOS.divisionMeta[i];
      return `<button class="card division" data-go="matrix" style="--brand:${m.color}" aria-label="${esc(d)}">
      ${divisionIcon(m,44)}<strong>${esc(m.short)}</strong><small>${esc(d)}</small>
      <span class="partition-arrow" aria-hidden="true">→</span></button>`;}).join('')}</div>`,
  matrix: () => `<h1>Post Directory &amp; Schedule</h1>
    <p>Posts first, grouped by destination. Tap a row for the Facebook-style preview. Showing in pages of ${EDOS.batchSize}.</p>
    <p><button type="button" class="tool tool-approve btn-primary" data-compose title="Create post — pick Facebook, Google, Website or YouTube; output lands in Approvals, posts/uploads nothing">${toolIcon('creative')}<span>Create post</span></button></p>
    <details class="row" id="mx-youtube"><summary><strong>YouTube — AI CHIEF PRIEST TV @AIChiefPriestTV</strong> (OAuth connected · stats verified 29 Dec 2026 · PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only))</summary>
    ${youtubeChannelCardHTML()}${youtubeWarRoomHTML()}<small>YouTube packages appear in this directory grouped under their channel like every destination; approval is exact-text + exact-visual in batches of 25. The one private test above is already uploaded PRIVATE; nothing public uploads, publishes or schedules from here.</small></details>
    <details class="row" id="mx-mix"><summary><strong>Format mix rotation — per Page, per week</strong> (thread · long authority · single image hook · carousel · reel ≤20s · question)</summary>
    ${formatMixPlanHTML()}</details>
    <p class="saved-note">Search and filter are saved on this device. <button id="mx-clear">Reset search</button></p>
    <div class="toolbar"><label class="sr" for="mx-q">Search posts</label>
    <input id="mx-q" type="search" placeholder="Search title, Page, originator" value="${esc(state.mxQ)}"></div>
    <p class="toolbar">${actionBar(['all','awaiting','scheduled','live'].map(f=>
      `<button data-mx-filter="${f}" aria-pressed="${state.mxFilter===f}">${f}</button>`),
      {label:'Matrix filter',moreLabel:['scheduled','live'].includes(state.mxFilter)
        ?'More · '+state.mxFilter:'More'})}</p>
    <div id="live-matrix">${skeleton()}</div>
    <p><button id="mx-more" hidden>Show more</button></p>`,
  inbox: () => `<h1>Inbox — four doors</h1>
    <p class="toolbar">${actionBar([['all','All doors'],...EDOS.inboxDoors.map(d=>[d.id,d.label])].map(([id,label])=>
      `<button data-door-filter="${id}" aria-pressed="${state.inboxDoor===id}">${esc(label)}</button>`),
      {label:'Inbox door filter',moreLabel:state.inboxDoor!=='all'
        ?'More · '+(EDOS.inboxDoors.find(d=>d.id===state.inboxDoor)?.label||state.inboxDoor):'More'})}</p>
    ${EDOS.inboxDoors.map(d=>`<button class="row door-row" data-door-open="${d.id}">${brandIcon(d.id,40)}<span><strong>${esc(d.label)}</strong>
      <small>${esc(d.note)} · AI drafts · exact-text send · auto-send OFF · tap to filter</small></span></button>`).join('')}
    <div id="live-inbox">${skeleton()}</div>
    <div class="notice" role="note"><strong>YouTube inbox notice:</strong> AI CHIEF PRIEST TV
    (@AIChiefPriestTV) OAuth is connected and stats verified 29 Dec 2026 (Analytics 28d: 3 views · 6 min watched · 2:01 avg · 0 gained/lost). Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. Comment sync is not implemented and
    My community is OFF (owner-supplied). No YouTube threads are invented here; replies stay draft-only,
    exact-text, auto-send OFF until comment sync is built with Harbert approval.</div>
    <p><small>Other platforms sit behind their own notice — never mixed into Website or YouTube.</small></p>`,
  approvals: () => `<h1>AI CHIEF Approver — batches of ${EDOS.batchSize}</h1>
    <p>Safe / Review / Park lanes, twin checklist score + defects + reasons on one-screen cards, shadow-mode accuracy. No auto-publish, no timeout approval — your exact-text confirm is the only approval.</p>
    <p>Select up to ${EDOS.batchSize}, review every full exact text + exact visual in one sheet,
    then one confirm. Approval unlocks scheduling; it posts nothing. Duplicates held out;
    never re-import what is imported or scheduled. A Facebook thread package (main + pinned
    first-comment CTA + numbered comments) approves as ONE exact-text item and counts as one. A YouTube package (title + description + tags + chapters + pinned comment + thumbnail prompt + AI-use disclosure) also approves as ONE exact-text + exact-visual item — PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only); approval itself uploads/publishes/schedules nothing.</p>
    <p><button type="button" class="tool tool-approve btn-primary" data-compose title="Create post — pick any destination (Facebook, Google, Website, YouTube, TikTok, X, Telegram, WhatsApp); unified pain-story strategy; output lands here for exact-text review">${toolIcon('creative')}<span>Create post</span></button></p>
    <div id="live-approvals">${skeleton()}</div>
    <div id="batch-bar" class="batchbar" hidden>
      <strong id="batch-count"></strong>
      <button id="batch-clear">Clear</button>
      <button id="batch-review">Review &amp; approve</button></div>`,
  more: () => `<h1>More engines</h1>
    <p class="toolbar jump">${actionBar([['#more-receipts','Receipts'],['#more-calendar','Schedule'],['#more-login','Login'],['#more-prompts','Prompts'],['#more-feed','Feed In'],['#live-media','Media'],['#live-drive','Drive'],['#live-gates','Gates'],['#more-engines','Engines']].map(([t,l])=>`<button data-jump="${t}">${l}</button>`),
      {label:'Jump to section'})}</p>
    <section class="row" id="more-receipts"><strong>Receipt loop — post → permalink → lead → cash</strong><br>
    <div id="live-receipts">${skeleton(1)}</div>
    <label>Tracking link (UTM) for a post <input id="utm-url" type="url" placeholder="https://your-page-or-offer-link"></label>
    <label>Channel <input id="utm-ch" placeholder="fb-academy"></label>
    <button id="utm-copy">Copy tracked link</button> <span id="utm-msg" aria-live="polite"></span><br>
    <small>Leads and Bachs cash show only from real receipts — honest zero until then. No invented loop.</small></section>
    <section class="row" id="more-onboard"><strong>Add a second person (invite-only)</strong><br>
    <small>Public signup stays disabled. Owner invites by email in Supabase Auth; new person signs in with magic link or Google (same email), lands as operator, and still cannot post without exact-text approval. Never share passwords, OTPs or keys.</small></section>
    <section class="row"><strong>App version</strong><br>
    <small>Phase 26 · Unified pain-storytelling strategy + pain banks across all divisions/pages/platforms (incl. Academic Press, personal profile, TikTok, X, Telegram, WhatsApp — manual/draft gated; Approver parks generic/no-pain/no-story) · Phase 25 · AI CHIEF Approver pre-approval relevance/focal gate + DLPilot V2 posters qa95 · Phase 24 AI CHIEF Approver (Safe/Review/Park, twin score, shadow mode, no auto-publish/timeout) + Phase 22 YouTube War Room (1m/30d math, no guarantee/no bots, API 401 flagged) + private test uploaded PRIVATE (e83ifr-2aqk, thumbnail A set, processing at readback 29 Dec 2026 12:36 WAT; public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)) + OAuth/stats synced + thread/CTA/mix · Distribution OS. If the screen looks old, check for an update — live data is never cached.</small><br>
    <button id="sw-check">Check for update</button> <span id="sw-msg" aria-live="polite"></span></section>
    <section class="row" id="more-login"><strong>Owner login</strong><br>
    <small>Continue with Google using your owner email. Signup stays disabled;
    magic link / password remain as fallback — no keys to paste.</small>
    <div id="auth-box">${skeleton(1)}</div></section>
    <div id="live-media"></div><div id="live-connectors"></div><div id="live-mailbox"></div><div id="live-drive"></div><div id="live-gates"></div>
    <section class="row" id="more-prompts"><strong>Prompt Library — 100 Muse prompts</strong><br>
    <small>Plan · Design · Spark conversations · Turn followers into buyers. Month 1: parts 1–3 lead, no selling; part 4 offers Month 2–3. Tap a prompt: copy it, or send it as an agent brief — output lands in Approvals, exact-text gate, auto-send OFF.</small><br>
    <label>Division <select id="prompt-div">${EDOS.divisions.map(d=>`<option>${esc(d)}</option>`).join('')}</select></label>
    <label>Format tag <select id="prompt-format">${FORMAT_TAGS.map(f=>`<option value="${f.id}">${esc(f.label)}</option>`).join('')}</select></label>
    <label>Destination first — template rules travel with the brief <select id="prompt-dest">${CREATE_GROUPS.map(g=>`<optgroup label="${esc(g.label)}">${g.destinations.map(d=>`<option value="${d.id}">${esc(g.label)} · ${esc(d.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <div class="toolbar"><label class="sr" for="prompt-q">Search prompts</label>
    <input id="prompt-q" type="search" placeholder="Search 100 prompts"></div>
    <p class="toolbar" id="prompt-parts">${actionBar(['All','Plan your content','Design your visuals','Spark conversations','Turn followers into buyers'].map((f,i)=>
      `<button data-prompt-part="${esc(f)}" aria-pressed="${i===0}">${esc(f)}</button>`),
      {label:'Prompt part filter'})}</p>
    <div id="prompt-list" aria-live="polite"></div></section>
    <section class="row" id="more-feed"><strong>Feed In — bring content in</strong><br>
    <small>Paste posts separated by ---POST--- or upload .txt/.md/.json. Live Facebook preview of each parsed post appears before you confirm import; duplicates / already imported-or-scheduled are warned inline and held out — never re-imported. Lands awaiting exact approval; posts nothing.</small><br>
    <label>Source <input id="feed-src" placeholder="ChatGPT / Claude / Gemini / Harbert"></label>
    <label>Destination channel (required before generation/import) <input id="feed-ch" list="feed-dests" placeholder="fb-academy"></label>
    <label>Format tag <select id="feed-format"><option value="auto">Auto (thread if ---COMMENT--- separators, else single post)</option>${FORMAT_TAGS.map(f=>`<option value="${f.id}">${esc(f.label)}</option>`).join('')}</select></label>
    <small>YouTube imports (destination yt-aichiefpriesttv) become packages: title (first line, ≤100) + description (≤5,000) + tags/chapters/pinned comment/thumbnail prompt/AI-use disclosure — draft/package only for new items; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only). Facebook imports become packages: main post + pinned first-comment CTA (Month 1 rotation, no selling) attached before import and shown in preview; thread items separate comments with ---COMMENT--- (5–10, auto-numbered 1/N..N/N). Whole package = one Approvals item.</small>
    <datalist id="feed-dests">${CREATE_GROUPS.flatMap(g=>g.destinations.map(d=>`<option value="${d.id}">${esc(g.label)} · ${esc(d.name)}</option>`)).join('')}</datalist><br>
    <small>Template gate: over-limit or needs-destination items park for trim with a plain reason — never silently truncated, exact text preserved.</small><br>
    <label class="sr" for="feed-text">Posts to import</label>
    <textarea id="feed-text" rows="6" style="width:100%" placeholder="First line = title&#10;Body…&#10;---POST---&#10;Next title&#10;Body…"></textarea><br>
    <label>Upload file <input id="feed-file" type="file" accept=".txt,.md,.json"></label>
    <button id="feed-preview">Preview duplicates</button> <button id="feed-import" disabled>Import clean posts</button>
    <div id="feed-toggle"></div>
    <div id="feed-out" aria-live="polite"></div></section>
    <section class="row" id="more-calendar"><strong>Schedule — drops across each Page + YouTube packages</strong><br>
    <small>Reviewed/approved before schedule. Table per Page: date/time WAT, destination, status, preview thumbnail. Tap a row for the exact destination preview. Per-Page 14-day cover below.
    YouTube notice: approved YouTube packages can be planned here as internal targets only. Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. A planned date is never a YouTube schedule claim.</small>
    <div id="live-calendar">${skeleton(1)}</div>
    <details class="row" id="cal-mix"><summary><strong>Format mix rotation — calendar planning</strong></summary>
    ${formatMixPlanHTML()}</details>
    <div id="live-mix-metrics">${skeleton(1)}</div></section>
    <section class="row" id="more-creative"><strong>Creative pipeline — accompanying image with EVERY item</strong><br>
    <small>Evidence: most tested posts had no image and did not get desired attention. Now every generated package = destination template + format + first-comment CTA + accompanying media. Creative director (Agent IDAN/Cleo lead) + graphic designer (Cleo/Theo/Nina by format) produce the stored image prompt together; while the post ships to Approvals/schedule, the image is generated and ships alongside for exact-visual approval, then schedule. FB poster 4:5 · Google photo 4:3 · website hero 16:9 · reel cover 9:16 · carousel slides · YouTube thumbnail 16:9 · Shorts/TikTok cover 9:16 · X/Telegram image 16:9 · WhatsApp poster 4:5 — neon visual storytelling, image relevant to topic/pain, no cut faces/text, AI CHIEF cropped-headshot footer tag every design. Hook ≤6 words, footer AI CHIEF cropped-headshot tag required on every design (footer right, neon ring; missing hard-parks), topic-connected emotional visual, division colour, emblem badge-seated (never bare/raw), alt text, AI-label default ON. Zero-budget: deterministic template render and/or free generation where available, honestly labelled template-rendered vs AI-generated, never fake. Moses QA ≥95 attaches, below parks with reason. No approval-ready without QA-passed image except Harbert explicit words-only waiver. Existing queue backfill: Approvals shows the live needs-media count per batch page and queues image-prompt jobs in batches — exact text untouched, never re-imported, nothing claimed attached without QA receipt.</small><br>
    <small>Every post: hook ≤6 words, real portrait, AI CHIEF PRIEST tag, platform format (Facebook 4:5, thumbnail 1:1, reel cover 9:16). Moses QA ≥95 attaches; below parks. Moses checklist includes unified pain-story gate + platform-format compliance (Facebook 63,206/~477 fold, thread 5–10, first-comment CTA; Google 1,500; Website SEO/AEO/GEO; YouTube title ≤100/description ≤5,000; TikTok caption ≤2,200 9:16; X ≤280 16:9; Telegram ≤4,096; WhatsApp ~1,024 guide 4:5; AI disclosure, originality, no income guarantee). Carousel = multi-card creative; reel cover 9:16, reel ≤20s. Attach media in the full-post sheet.</small><br>
    <button data-go="matrix">Open Matrix to attach →</button></section>
    <section class="row" id="more-youtube"><strong>YouTube — AI CHIEF PRIEST TV</strong><br>
    ${youtubeChannelCardHTML()}${youtubeWarRoomHTML()}
    <small>Generation briefs produce a YouTube package alongside Facebook/Google/Website packages (long video or Shorts) so every campaign banks traffic on the channel too — pinned-comment CTA banks viewers to subscribe + WhatsApp Channel / AI Insights, Month 1 no selling. OAuth consent done and stats verified 29 Dec 2026. Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. New packages stay draft/package only until separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only), then exact-text + exact-visual approval per package.</small></section>
    <section class="row"><strong>Pilot readiness — honest gates</strong><br>
    <small>Paid pilot opens only when launch gates close with receipts. Internal GO ≠ sellable. No fake testimonial, no invented cash loop.</small></section>
    <h2 id="more-engines">Engines</h2>
    <details class="engines"><summary>All engines (${EDOS.more.length}) — tap to open</summary>
    ${EDOS.more.map(m=>`<button class="row" data-more-target="${esc(MORE_TARGETS[m]||'#more-engines')}">
      <strong>${esc(m)}</strong><small>Open section ↓</small></button>`).join('')}</details>
    ${[['engine-news','Latest AI News','Unified pain-story strategy: story hook -> pain (division bank) -> need -> solution -> proof -> CTA, generic/no-pain/no-story parks. Destination first: each draft names its Facebook/Google/Website/YouTube/TikTok/X/Telegram/WhatsApp destination, and briefs produce a YouTube package alongside the others (title ≤100, description ≤5,000, tags, chapters, pinned comment, thumbnail 16:9 / Shorts 9:16 ≤3min, AI-use disclosure), format tag (thread/long authority/single image hook/carousel/reel ≤20s/question) + template rules before generation; Facebook drafts are packages — main hook + pinned first-comment CTA (Month 1 rotation, no selling) + numbered thread comments where thread format; research latest AI/tech/agents, develop in AI CHIEF PRIEST voice; validation gate parks over-limit/package faults for trim; exact-text approval before any push.','more-prompts','Open Prompt Library'],
       ['engine-viral','Viral Winners','Unified pain-story strategy + Winners mechanics (original only): story hook -> pain -> need -> solution -> proof -> CTA. Destination first with platform template rules + format tag, YouTube package alongside (originality/inauthentic-content gate, no income guarantee); reverse-engineer viral mechanics only — never copy words, visuals or claims. Reads format-mix results (reach/comments/shares/saves/chats/leads per format per Page, receipts only, 388-followers caution: direction not law) and biases the rotation toward proven formats. Thread packages + first-comment CTA on every Facebook original. Originals pass the template gate, then land in Approvals.','more-prompts','Open Prompt Library'],
       ['engine-seo','Intelligence SEO/AEO/GEO','Keyword clusters → destination-first agent briefs (template rules attached) → drafts → template validation → Moses QA → approval → Matrix → permalink/UTM receipts.','more-feed','Open Feed In'],
       ['engine-automate','Automate','Mailbox rhythms seed destination-first briefs, draft inside template limits, validate, review and pack gates. Auto-send stays OFF; exact-text approval always.','live-mailbox','Open Agent Mailbox'],
       ['engine-distribution','Distribution — Rule the Game','Approval throughput, capture-every-post and the receipt loop: post → permalink → lead → Bachs cash.','more-receipts','Open Receipt loop'],
       ['engine-export','Export App','Install this PWA on Windows/Android/iPhone, or ship the zero-stack package (GitHub → Supabase → Cloudflare → Tauri).','more-onboard','Open install & invite notes']]
      .map(([id,t,d,target,cta])=>`<section class="row engine-detail" id="${id}"><strong>${t}</strong><br>
      <small>${d}</small><br><button data-jump="#${target}">${cta} ↓</button>
      <button data-go="approvals">Approvals →</button></section>`).join('')}`,
};

/* ---------- Supabase live binding ---------- */
const SB_URL = (window.EDOS_CONFIG||{}).supabaseUrl || ''; // fail closed: never fall back to another environment
const sbKey = () => (window.EDOS_CONFIG||{}).publishableKey || localStorage.getItem('edos_publishable_key') || '';
const session = () => { try { return JSON.parse(localStorage.getItem('edos_session')||'null'); } catch { return null; } };
const sbToken = () => session()?.access_token || '';
async function sbFetch(path, opts={}){
  if(!SB_URL) throw new Error('Supabase config missing — fail closed, no environment fallback.');
  const r = await fetch(SB_URL+path, {...opts, headers:{ apikey:sbKey(),
    Authorization:'Bearer '+(sbToken()||sbKey()), 'Content-Type':'application/json', ...(opts.headers||{}) }});
  if(r.status===401 && session()?.refresh_token){ if(await refreshSession()) return sbFetch(path,opts); }
  if(!r.ok) throw new Error('Supabase '+r.status+': '+(await r.text()).slice(0,200));
  return r.status===204?null:r.json();
}
async function refreshSession(){
  try{ const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',
    headers:{apikey:sbKey(),'Content-Type':'application/json'},
    body:JSON.stringify({refresh_token:session().refresh_token})});
    if(!r.ok) return false; const j=await r.json();
    localStorage.setItem('edos_session',JSON.stringify(j)); return true;
  }catch{ return false; }
}
function renderAuth(){
  const box=$('#auth-box'); if(!box) return;
  const s=session();
  if(s?.user){ const prov=s.user.app_metadata?.provider||s.provider||'email';
    box.innerHTML=`<p><span class="pill ok">Logged in${prov==='google'?' with Google':''}</span> <strong>${esc(s.user.email||'owner')}</strong></p>
    <button id="sb-logout">Log out</button> <button id="sb-reload">Reload live data</button>`;
    $('#sb-logout').onclick=async()=>{ try{await sbFetch('/auth/v1/logout',{method:'POST'});}catch{}
      localStorage.removeItem('edos_session'); toast('Logged out'); render(current,{fromHistory:true,replace:true}); };
    $('#sb-reload').onclick=()=>render(current,{fromHistory:true,replace:true});
    return; }
  const authErr=sessionStorage.getItem('edos_auth_error'); sessionStorage.removeItem('edos_auth_error');
  box.innerHTML=`
    <p><button id="sb-google" class="google-btn" type="button">
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
      Continue with Google</button></p>
    <p class="auth-or"><span>or use email fallback</span></p>
    <label>Email <input id="sb-email" type="email" autocomplete="username" placeholder="you@example.com" value="eekonsult@gmail.com"></label>
    <label>Password <input id="sb-pass" type="password" autocomplete="current-password"></label>
    <p><button id="sb-login">Login</button> <button id="sb-magic">Email me a magic link</button></p>
    <p id="sb-msg" aria-live="polite">${authErr?`<span class="pill bad">${esc(authErr)}</span>`:''}</p>`;
  $('#sb-google').onclick=async()=>{ const msg=$('#sb-msg'); msg.textContent='Checking Google sign-in…';
    // Guard: if the Supabase Google provider is not enabled yet, never send
    // the owner to a raw JSON error page — explain and point to magic link.
    try{ const r=await fetch(SB_URL+'/auth/v1/settings',{headers:{apikey:sbKey()}});
      const j=await r.json().catch(()=>({}));
      if(r.ok && j.external && j.external.google===false){
        msg.innerHTML='<span class="pill bad">Google sign-in setup pending</span> '
          +'Use “Email me a magic link” below for now. Owner: enable Google in '
          +'Supabase → Authentication → Providers (one-time).'; return; }
    }catch{ /* settings unreachable: fall through to authorize */ }
    msg.textContent='Opening Google sign-in…';
    // Supabase Auth brokers Google OAuth; the Google client secret lives only
    // in Supabase Auth provider settings, never in this app.
    const redirectTo=location.origin+location.pathname;
    location.assign(SB_URL+'/auth/v1/authorize?provider=google'
      +'&redirect_to='+encodeURIComponent(redirectTo)
      +'&prompt=select_account'); };
  $('#sb-login').onclick=async()=>{ const msg=$('#sb-msg'); msg.textContent='Logging in…';
    try{ const r=await fetch(SB_URL+'/auth/v1/token?grant_type=password',{method:'POST',
      headers:{apikey:sbKey(),'Content-Type':'application/json'},
      body:JSON.stringify({email:$('#sb-email').value.trim(),password:$('#sb-pass').value})});
      const j=await r.json(); if(!r.ok) throw new Error(j.error_description||j.msg||'Login failed');
      localStorage.setItem('edos_session',JSON.stringify(j)); toast('Logged in ✓');
      render(current,{fromHistory:true,replace:true});
    }catch(e){ msg.innerHTML=`<span class="pill bad">${esc(e.message)}</span>`; } };
  $('#sb-magic').onclick=async(ev)=>{ const msg=$('#sb-msg'); const btn=ev.currentTarget;
    const email=$('#sb-email').value.trim().toLowerCase();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msg.textContent='Enter a valid email first.'; return; }
    // Supabase free email rate limit is 2/hour: never double-send.
    const last=+localStorage.getItem('edos_magic_at')||0;
    if(Date.now()-last<60000){ msg.innerHTML='<span class="pill bad">Wait 1 minute before requesting another link (email limit).</span>'; return; }
    btn.disabled=true; msg.textContent='Sending magic link…';
    try{ const r=await fetch(SB_URL+'/auth/v1/otp',{method:'POST',
      headers:{apikey:sbKey(),'Content-Type':'application/json'},
      body:JSON.stringify({email,create_user:false,
        options:{email_redirect_to:location.origin+location.pathname}})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok){
        const raw=(j.msg||j.error_description||'').toLowerCase();
        // Root cause when no owner user exists yet + signup disabled:
        // magic links only work for an invited/created owner account.
        if(raw.includes('signups not allowed')||raw.includes('user not found')||r.status===422)
          throw new Error('Owner account not created yet — magic link cannot arrive. One-time fix: Supabase → Authentication → Users → Invite eekonsult@gmail.com, then tap this again.');
        if(r.status===429) throw new Error('Email limit reached (2/hour on free plan). Wait, then try once.');
        throw new Error(j.msg||j.error_description||'Could not send link'); }
      localStorage.setItem('edos_magic_at',String(Date.now()));
      msg.innerHTML='<span class="pill ok">Magic link sent — check inbox + spam, tap once.</span>';
    }catch(e){ msg.innerHTML=`<span class="pill bad">${esc(e.message)}</span>`; }
    finally{ btn.disabled=false; } };
}
// OAuth (Google) / magic-link return: tokens or errors arrive in the hash.
(function authReturn(){
  const raw=location.hash.replace(/^#\/?/,'');
  const p=new URLSearchParams(raw.includes('=')?raw.replace(/^[^?]*\?/,''):'');
  const q=new URLSearchParams(location.search);
  const err=p.get('error_description')||p.get('error')||q.get('error_description')||q.get('error');
  const at=p.get('access_token');
  if(!at && !err) return;
  // Clear tokens/errors from the address bar before anything renders.
  history.replaceState(null,'',location.pathname+'#/more');
  if(err){ sessionStorage.setItem('edos_auth_error',
      'Sign-in did not complete: '+err.replace(/\+/g,' '));
    return; }
  fetch(SB_URL+'/auth/v1/user',{headers:{apikey:sbKey(),Authorization:'Bearer '+at}})
    .then(r=>{ if(!r.ok) throw new Error('user check '+r.status); return r.json(); })
    .then(user=>{
      const provider=user.app_metadata?.provider||'email';
      localStorage.setItem('edos_session',JSON.stringify(
        {access_token:at,refresh_token:p.get('refresh_token'),provider,user}));
      toast(provider==='google'?'Logged in with Google ✓':'Logged in ✓');
      render('more',{fromHistory:true,replace:true});
    }).catch(()=>{ sessionStorage.setItem('edos_auth_error','Sign-in failed — please try again.');
      render('more',{fromHistory:true,replace:true}); });
})();

async function hydrateLive(door,generation=renderGeneration){
  const isCurrent=()=>generation===renderGeneration && current===door;
  if(!isCurrent()) return;
  renderAuth();
  if(door==='more') bindPrompts();
  view.querySelectorAll('[data-more-target]').forEach(b=>b.onclick=()=>{
    const t=document.querySelector(b.dataset.moreTarget);
    t?t.scrollIntoView({behavior:'smooth'}):toast('Section loads after login','warn'); });
  if(!sbToken()){
    // Shell navigation stays alive logged out: filters/doors respond and
    // point to login instead of silently doing nothing.
    view.querySelectorAll('[data-mx-filter]').forEach(b=>b.onclick=()=>{
      state.mxFilter=b.dataset.mxFilter; saveState();
      view.querySelectorAll('[data-mx-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      toast('Filter saved — login to load live posts','warn'); });
    const mxc=$('#mx-clear'); if(mxc) mxc.onclick=()=>{ state.mxQ=''; state.mxFilter='all'; state.mxShown=25;
      saveState(); render('matrix',{fromHistory:true,replace:true,force:true}); };
    view.querySelectorAll('[data-door-filter],[data-door-open]').forEach(b=>b.onclick=()=>{
      state.inboxDoor=b.dataset.doorFilter||b.dataset.doorOpen; saveState();
      view.querySelectorAll('[data-door-filter]').forEach(x=>
        x.setAttribute('aria-pressed',x.dataset.doorFilter===state.inboxDoor));
      toast('Door selected — login to load live threads','warn'); });
    const note='<div class="notice">Login (More → Owner login) to load live data. Shell and gates work offline. <button data-go="more" data-anchor="#more-login">Go to Owner login →</button></div>';
    ['live-viz','live-decisions','live-counts','live-matrix','live-inbox','live-approvals','live-calendar','live-receipts']
      .forEach(id=>{ const el=document.getElementById(id); if(el) el.innerHTML=note; });
    bindGo(); return;
  }
  try{
    if(door==='today' && $('#live-counts')){
      const [c]=await sbFetch('/rest/v1/v_live_counts?select=*');
      if(!isCurrent()) return;
      $('#live-counts').innerHTML=`<h2>Live brief</h2><div class="grid">
        ${[['Awaiting approval',c.awaiting],['Pipeline',c.pipeline],['Drive assets',c.drive_assets],
           ['Connectors live',c.connectors_live+'/'+c.connectors_total],['Channels',c.channels],
           ['Gates closed',c.gates_closed+'/'+c.gates_total]]
          .map(([k,v])=>`<div class="card stat"><strong>${esc(v)}</strong><small>${esc(k)}</small></div>`).join('')}
        </div><small>Live from the PWA Supabase store (this app only): awaiting ${esc(c.awaiting)} of pipeline ${esc(c.pipeline)} · Drive index ${esc(c.drive_assets)}. Command Centre Space counts are a separate store/scope and will differ — never force them equal or re-import to reconcile. Auto-send OFF · exact-text gate.</small>`;
      const b=$('#appr-count'); if(b)b.textContent='('+c.awaiting+')';
      const [pipeRows,inboxRows]=await Promise.all([
        sbFetch('/rest/v1/pipeline_posts?select=status,channel_id&limit=400').catch(()=>[]),
        sbFetch('/rest/v1/inbox_threads?select=door,needs_reply&limit=100').catch(()=>[])]);
      if(!isCurrent()) return;
      if($('#live-viz')){
        const byStatus={}, byChannel={};
        pipeRows.forEach(r=>{byStatus[r.status]=(byStatus[r.status]||0)+1;
          byChannel[r.channel_id]=(byChannel[r.channel_id]||0)+1;});
        const topChannels=Object.entries(byChannel).sort((a,b)=>b[1]-a[1]).slice(0,6)
          .map(([label,value],i)=>({label,value,color:['#1877F2','#F97316','#9333EA','#16A34A','#D4A017','#EA4335'][i%6]}));
        const doorMeta={facebook:['Facebook','#1877F2'],google:['Google','#EA4335'],website:['Website','#7C3AED'],youtube:['YouTube','#FF0000']};
        const doorRows=Object.keys(doorMeta).map(d=>({label:doorMeta[d][0],color:doorMeta[d][1],door:d,
          icon:brandIcon(d,30),value:inboxRows.filter(r=>r.door===d).length}));
        $('#live-viz').innerHTML=`<h2>At a glance</h2><div class="viz-grid">
          <section class="card viz" aria-label="Pipeline by status"><h3>Pipeline</h3>
          ${donutChart([
            {label:'Awaiting your yes',value:byStatus.awaiting||0,color:'#F59E0B',filter:'awaiting'},
            {label:'Scheduled',value:byStatus.scheduled||0,color:'#1877F2',filter:'scheduled'},
            {label:'Live',value:byStatus.live||byStatus.delivered||0,color:'#16A34A',filter:'live'},
          ], c.pipeline, 'posts')}
          <small>PWA Supabase store breakdown: ${byStatus.awaiting||0} awaiting + ${byStatus.scheduled||0} scheduled + ${(byStatus.live||0)+(byStatus.delivered||0)} live = ${pipeRows.length} pipeline rows loaded (pipeline total ${esc(c.pipeline)}). Space queue is a separate scope.</small></section>
          <section class="card viz" aria-label="Posts by destination"><h3>Where posts go</h3>
          ${topChannels.length?barRows(topChannels):'<div class="empty">No pipeline rows yet.</div>'}</section>
          <section class="card viz" aria-label="Inbox by door"><h3>Inbox doors</h3>
          ${barRows(doorRows)}
          <small>${inboxRows.filter(r=>r.needs_reply).length} need reply · auto-send OFF</small></section>
          <section class="card viz" aria-label="System health"><h3>System</h3>
          <div class="kpi-row">
            <button class="kpi" data-go="more" data-anchor="#live-drive"><strong data-count="${c.drive_assets}">0</strong><small>Drive assets</small></button>
            <button class="kpi" data-go="more" data-anchor="#live-connectors"><strong>${esc(c.connectors_live)}/${esc(c.connectors_total)}</strong><small>Connectors live</small></button>
            <button class="kpi" data-go="more" data-anchor="#live-gates"><strong>${esc(c.gates_closed)}/${esc(c.gates_total)}</strong><small>Gates closed</small></button>
            <button class="kpi" data-go="matrix"><strong data-count="${c.channels}">0</strong><small>Channels</small></button>
          </div><small>Tap any chart, bar or number — it opens its screen.</small></section>
        </div>`;
        countUp(); bindGo();
      }
      const [nextDrops,needs,delivered]=await Promise.all([
        sbFetch('/rest/v1/pipeline_posts?status=eq.scheduled&select=channel_id,title,target_at&order=target_at.asc&limit=3'),
        sbFetch('/rest/v1/inbox_threads?needs_reply=eq.true&select=id,door,channel_id&limit=50'),
        sbFetch('/rest/v1/queue_posts?status=eq.delivered&select=id,channel_id,title,scheduled_at,permalink,created_at,status&order=scheduled_at.desc&limit=3')]);
      if(!isCurrent()) return;
      const fmt=t=>t?new Date(t).toLocaleString('en-NG',{timeZone:'Africa/Lagos',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+' WAT':'No date';
      if($('#live-decisions')) $('#live-decisions').innerHTML=`<h2>Your 3 decisions</h2><div class="decisions">
        <button class="card decision" data-go="approvals"><span class="big">${esc(c.awaiting)}</span><strong>Approve exact text</strong><small>Review in batches of 25. Approval posts nothing.</small></button>
        <button class="card decision" data-go="inbox"><span class="big">${needs.length}</span><strong>Reply where needed</strong><small>Facebook / Google / Website / YouTube doors. Auto-send OFF.</small></button>
        <button class="card decision" data-go="more" data-anchor="#live-gates"><span class="big">${esc(c.gates_closed)}/${esc(c.gates_total)}</span><strong>Close launch gates</strong><small>Receipts only — paid loop, clean week, testimonial.</small></button></div>
        <h2>Next 3 drops</h2>${nextDrops.length?nextDrops.map(x=>`<button class="row nextdrop" data-go="matrix" data-mx-filter="scheduled"><time>${esc(fmt(x.target_at))}</time><span><strong>${esc(x.title)}</strong><small>${esc(x.channel_id)} · scheduled</small></span></button>`).join(''):'<div class="empty">No scheduled drops yet.</div>'}
        <h2>Latest receipts</h2>${delivered.length?delivered.map((x,i)=>`<div class="row"><strong>${esc(x.title||x.channel_id)}</strong><small>${esc(x.channel_id)} · delivered · ${esc(fmt(x.scheduled_at))}</small>${x.permalink?`<br><a href="${esc(x.permalink)}" target="_blank" rel="noopener">Open permalink receipt</a>`:''} <button type="button" data-delivered-receipt="${i}">Delivery receipt</button></div>`).join(''):'<div class="empty">No delivered receipts yet — honest empty.</div>'}`;
        view.querySelectorAll('[data-delivered-receipt]').forEach(b=>b.onclick=()=>openReceipt(delivered[+b.dataset.deliveredReceipt],'queue'));
      bindGo();
    }
    if(door==='approvals' && $('#live-approvals')) await loadApprovals();
    if(!isCurrent()) return;
    if(door==='matrix' && $('#live-matrix')) await loadMatrix();
    if(!isCurrent()) return;
    if(door==='inbox' && $('#live-inbox')) await loadInbox();
    if(!isCurrent()) return;
    if(door==='more') await loadMore();
    if(!isCurrent()) return;
  }catch(e){
    if(!isCurrent()) return;
    const el=$('#live-counts')||$('#live-matrix')||$('#live-inbox')||$('#live-approvals')||$('#live-connectors');
    if(el) errorBox(el,e.message,()=>hydrateLive(door));
  }
  updateDock();
}


/* ---------- prompt library: 100 Muse prompts (Harbert, 28 Dec 2026) ---------- */
let promptPart='All';
function promptBrief(r){
  const div=($('#prompt-div')||{}).value||EDOS.divisions[0];
  const destId=($('#prompt-dest')||{}).value||'fb-academy';
  const fmt=($('#prompt-format')||{}).value||'thread';
  const gen=generationBrief({destinationId:destId,source:'Prompt Library #'+r.n,format:fmt});
  const inst=r.prompt.replace(/my niche/gi,div+' (Oshodi, Lagos)').replace(/my business/gi,div)
    .replace(/my Instagram/gi,'our Facebook Pages, YouTube (AI CHIEF PRIEST TV @AIChiefPriestTV), Instagram, TikTok, X and WhatsApp Channel');
  return 'Act as Agent IDAN / AI Employees social media team for '+div+', Embassey Group, AI CHIEF PRIEST (Oshodi, Lagos).\n'
    +'Prompt #'+r.n+' ('+r.part+'): '+inst+'\nWhy it works: '+r.why+'\n'
    +'Rules: UNIFIED STRATEGY — story hook (real moment) -> pain (one from the division pain bank in the template rules below) -> communicate the need -> solution -> exact proof -> practice/one CTA; generic/no-pain/no-story parks in AI CHIEF Approver. Real Embassey proof only, never invent metrics/testimonials; Month 1 no selling unless Harbert says otherwise; '
    +'hook in first 2 seconds; format tag '+fmt+' ('+formatLabel(fmt)+') following the per-Page weekly mix rotation; '
    +'Facebook output = package: main hook post + pinned first-comment CTA (Month 1 rotation follow/WhatsApp Channel/AI Insights/keyword, NO selling) '
    +(fmt==='thread'?'+ numbered thread comments 1/N..N/N (5-10), approved as ONE item; ':'; ')
    +'ACCOMPANYING IMAGE with every item: creative director (Agent IDAN/Cleo lead) + graphic designer (Cleo/Theo/Nina by format) produce the stored image prompt together; image generated alongside into Approvals for exact-visual approval (FB poster 4:5, Google 4:3, hero 16:9, reel cover 9:16, carousel slides; hook \u22646 words, real portrait/AI CHIEF PRIEST tag, neon Embassey division colour, emblem badge-seated, alt text, AI label ON; visual principle: alignment/template/channel suitability, landscape/portrait correct, no cut pictures/heads/text, preview crop check, twin hard-parks misaligned/cut/wrong-aspect/wrong-template; creative gate: visual storytelling representing topic/context/objective/value, generic/mismatched hard-parks; footer AI CHIEF cropped-headshot tag required on every design (footer right, neon ring), missing hard-parks; template-rendered vs AI-generated labelled honestly; Moses QA \u226595 attaches, below parks; no approval-ready without QA image except explicit words-only waiver); '
    +'YOUTUBE PACKAGE ALONGSIDE: also produce the YouTube long-video (title ≤100, description ≤5,000, tags, chapters, pinned-comment CTA banking traffic to subscribe/WhatsApp Channel/AI Insights, thumbnail 16:9 with AI CHIEF PRIEST tag + stored image prompt) or Shorts (9:16, ≤3 min) package for AI CHIEF PRIEST TV @AIChiefPriestTV, with AI-use disclosure declaration for realistic AI, originality/inauthentic-content compliance and no income guarantee; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — new packages draft/package only. '
    +'original creative per post (Cleo poster/thumbnail/reel cover, '
    +'real portrait, AI CHIEF PRIEST tag); output as Feed In posts (---POST---) for exact-text + exact-visual approval in batches of 25. Auto-send OFF.\n'
    +gen.template_rules+'\nMoses QA checklist: platform-format compliance first; over-limit parks for trim, never truncated.';
}
function renderPromptList(){
  const el=$('#prompt-list'); if(!el) return;
  const q=(($('#prompt-q')||{}).value||'').toLowerCase();
  const rows=(window.EDOS_PROMPTS||[]).filter(r=>(promptPart==='All'||r.part===promptPart)
    &&(!q||(r.prompt+' '+r.why+' '+r.part).toLowerCase().includes(q)));
  el.innerHTML='<small>'+rows.length+' of 100 prompts</small>'+rows.map(r=>
    '<div class="row"><strong>#'+r.n+' · '+esc(r.part)+'</strong><p>'+esc(r.prompt)+'</p>'
    +'<small>Why: '+esc(r.why)+'</small><br>'
    +'<button data-prompt-copy="'+r.n+'">Copy prompt</button> '
    +'<button data-prompt-brief="'+r.n+'">Send brief to agents</button></div>').join('')
    ||'<div class="empty">No prompt matches — clear the search.</div>';
  el.querySelectorAll('[data-prompt-copy]').forEach(b=>b.onclick=async()=>{
    const r=EDOS_PROMPTS.find(x=>x.n==b.dataset.promptCopy);
    try{ await navigator.clipboard.writeText(promptBrief(r)); toast('Prompt #'+r.n+' copied with Embassey context'); }
    catch{ toast('Copy blocked — long-press to copy','warn'); } });
  el.querySelectorAll('[data-prompt-brief]').forEach(b=>b.onclick=async()=>{
    const r=EDOS_PROMPTS.find(x=>x.n==b.dataset.promptBrief);
    const brief=promptBrief(r);
    const feed=$('#feed-text'); if(feed){ feed.value='Prompt #'+r.n+' brief — '+r.part+'\n'+brief; }
    const src=$('#feed-src'); if(src) src.value='Prompt Library #'+r.n;
    const destId=($('#prompt-dest')||{}).value||'fb-academy';
    const chEl=$('#feed-ch'); if(chEl) chEl.value=destId;
    const gen=generationBrief({destinationId:destId,source:'Prompt Library #'+r.n,
      format:($('#prompt-format')||{}).value||'thread'});
    if(sbToken()){
      try{
        await sbFetch('/rest/v1/mailbox_envelopes',{method:'POST',headers:{Prefer:'return=minimal'},
          body:JSON.stringify({topic:'content.prompt_brief',from_node:'harbert',to_node:'maya',
            priority:'normal',source:'Prompt Library #'+r.n,gate:'exact-text-approval',
            idempotency_key:'prompt-brief-'+r.n+'-'+Date.now(),status:'queued',
            payload:{prompt_id:r.n,part:r.part,brief,generation:gen}})});
        toast('Brief #'+r.n+' queued for '+(gen.destination_name||destId)+' with '+gen.destination_platform+' template rules — output lands in Approvals');
      }catch(e){ toast('Mailbox queue failed: '+e.message+' — brief placed in Feed In','warn'); }
    } else toast('Brief placed in Feed In — login to queue it in Agent Mailbox','warn');
    const f=$('#more-feed'); if(f) f.scrollIntoView({behavior:'smooth'});
  });
}
function bindPrompts(){
  if(!$('#prompt-list')) return;
  renderPromptList();
  const q=$('#prompt-q'); if(q) q.oninput=renderPromptList;
  view.querySelectorAll('[data-prompt-part]').forEach(b=>b.onclick=()=>{
    promptPart=b.dataset.promptPart;
    view.querySelectorAll('[data-prompt-part]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    renderPromptList(); });
}


/* ---------- Phase 24: AI CHIEF Approver (twin) ----------
   Recommends only. Harbert exact-text confirm is the only approval.
   No auto-publish, no timeout approval, auto-send OFF. */
/*PURE24*/
const CHIEF_LANES={safe:'Safe',review:'Review',park:'Park'};
/* Harbert visual principle (29 Dec 2026), evaluated BEFORE Approvals:
   alignment, template format and suitability across channels; landscape
   stays landscape, portrait stays portrait; no cut pictures, heads or
   text. The twin HARD-PARKS misaligned / cut / wrong-aspect /
   wrong-channel-template visuals — they cannot enter Safe or be batch
   approved. Unverified alignment is never Safe. Preview crop checks use
   object-fit:contain at the true destination aspect, never cover-crop. */
const CHIEF_VISUAL_TEMPLATES={
  facebook:{post:['4:5','Facebook poster'],thread:['4:5','Facebook poster'],
    'long-authority':['4:5','Facebook poster'],question:['4:5','Facebook poster'],
    'single-image-hook':['4:5','Facebook poster'],carousel:['4:5','Facebook carousel slides'],
    'reel-20s':['9:16','Facebook reel cover'],reel:['9:16','Facebook reel cover'],
    video:['9:16','Facebook reel cover'],story:['9:16','Facebook story'],
    link:['1.91:1','Facebook link image'],square:['1:1','Facebook square'],thumbnail:['1:1','Facebook thumbnail']},
  google:{post:['4:3','Google Business photo'],photo:['4:3','Google Business photo'],
    'whats-new':['4:3','Google Business photo'],event:['4:3','Google Business photo'],
    offer:['4:3','Google Business photo']},
  website:{post:['16:9','Website hero'],article:['16:9','Website hero'],hero:['16:9','Website hero'],
    blog:['16:9','Website hero']},
  youtube:{'youtube-long':['16:9','YouTube thumbnail'],long:['16:9','YouTube thumbnail'],
    video:['16:9','YouTube thumbnail'],post:['16:9','YouTube thumbnail'],
    'youtube-shorts':['9:16','YouTube Shorts cover'],shorts:['9:16','YouTube Shorts cover']},
  tiktok:{video:['9:16','TikTok cover'],post:['9:16','TikTok cover'],
    'reel-20s':['9:16','TikTok cover'],reel:['9:16','TikTok cover']},
  x:{post:['16:9','X image'],video:['16:9','X video cover'],thread:['16:9','X image'],
    'single-image-hook':['16:9','X image']},
  telegram:{post:['16:9','Telegram channel image'],video:['16:9','Telegram video cover']},
  whatsapp:{post:['4:5','WhatsApp Channel poster'],video:['9:16','WhatsApp video cover'],
    story:['9:16','WhatsApp status']}};
function chiefRatio(aspect){ const m=String(aspect||'').match(/(\d+(?:\.\d+)?)\s*[:x\/]\s*(\d+(?:\.\d+)?)/);
  return m?parseFloat(m[1])/parseFloat(m[2]):null; }
function chiefOrientation(ratio){ return ratio==null?null:ratio>1.05?'landscape':ratio<0.95?'portrait':'square'; }
function chiefPlatformOf(channelId){ const c=String(channelId||'').toLowerCase();
  if(/^(fb|facebook)[-_]/.test(c)) return 'facebook';
  if(/^(gbp|google)[-_]/.test(c)) return 'google';
  if(/^(web|website)[-_]/.test(c)) return 'website';
  if(/^(yt|youtube)[-_]/.test(c)) return 'youtube';
  if(/^(tt|tiktok)[-_]/.test(c)) return 'tiktok';
  if(/^x[-_]/.test(c)) return 'x';
  if(/^(tg|telegram)[-_]/.test(c)) return 'telegram';
  if(/^(wa|whatsapp)[-_]/.test(c)) return 'whatsapp';
  return null; }
function chiefFormatOf(p){
  const body=String((p&&p.body)||'');
  const pkgFmt=(body.match(/^Format:\s*([a-z0-9-]+)/mi)||[])[1];
  if(pkgFmt) return pkgFmt.toLowerCase();
  if(/youtube shorts|shorts cover|format:\s*shorts/i.test(body)) return 'youtube-shorts';
  if(/youtube package|thumbnail 16:9/i.test(body)&&chiefPlatformOf(p&&p.channel_id)==='youtube') return 'youtube-long';
  const f=String((p&&p.format)||'post').toLowerCase().replace(/\s+/g,'-');
  if(/tiktok/.test(f)) return 'video';
  if(/^(x|telegram|whatsapp)-post$/.test(f)) return 'post';
  if(/shorts/.test(f)) return 'youtube-shorts';
  if(/youtube|long-video/.test(f)) return 'youtube-long';
  if(/thread/.test(f)) return 'thread';
  if(/carousel/.test(f)) return 'carousel';
  if(/reel/.test(f)) return 'reel-20s';
  if(/question/.test(f)) return 'question';
  if(/long|authority/.test(f)) return 'long-authority';
  if(/image|hook|poster/.test(f)) return 'single-image-hook';
  if(/link|article|blog/.test(f)) return chiefPlatformOf(p&&p.channel_id)==='website'?'article':'link';
  if(/square|thumb/.test(f)) return 'square';
  if(/story/.test(f)) return 'story';
  if(/video/.test(f)) return 'video';
  return f||'post';
}
function chiefExpectedVisual(p){
  const platform=chiefPlatformOf(p&&p.channel_id), format=chiefFormatOf(p);
  const tpl=platform&&CHIEF_VISUAL_TEMPLATES[platform][format];
  if(!platform) return {platform:null,format,suitable:false,aspect:null,ratio:null,orientation:null,
    label:'No channel template — destination is not a named Facebook/Google/Website/YouTube/TikTok/X/Telegram/WhatsApp destination'};
  if(!tpl) return {platform,format,suitable:false,aspect:null,ratio:null,orientation:null,
    label:'Format "'+format+'" does not suit the '+platform+' channel template'};
  const ratio=chiefRatio(tpl[0]);
  return {platform,format,suitable:true,aspect:tpl[0],ratio,orientation:chiefOrientation(ratio),label:tpl[1]};
}
function chiefDeclaredVisual(p){
  const body=String((p&&p.body)||'');
  const ma=p&&p.media_asset;
  if(ma&&ma.width&&ma.height){ const r=+ma.width/+ma.height;
    return {aspect:ma.width+'x'+ma.height,ratio:r,orientation:chiefOrientation(r),source:'media asset dimensions'}; }
  if(ma&&/dlpilot-comeback-29dec\/posters-v2\//.test(String(ma.storage_path||'')))
    return {aspect:'1080x1350',ratio:1080/1350,orientation:'portrait',source:'DLPilot V2 poster ledger 1080x1350'};
  const dims=(p&&((p.media_width&&p.media_height)?[+p.media_width,+p.media_height]:null))
    ||(()=>{ const m=body.match(/(?:dimensions?|size|canvas|export(?:ed)?(?: at)?)\D{0,12}(\d{3,5})\s*[x×]\s*(\d{3,5})/i);
      return m?[+m[1],+m[2]]:null; })();
  if(dims&&dims[0]>0&&dims[1]>0){ const r=dims[0]/dims[1];
    return {aspect:dims[0]+'x'+dims[1],ratio:r,orientation:chiefOrientation(r),source:'declared dimensions'}; }
  const field=(p&&(p.media_aspect||p.visual_aspect||(p.visual&&p.visual.aspect)))||null;
  const spec=(body.match(/Media spec:\s*([0-9]+(?:\.[0-9]+)?\s*:\s*[0-9]+(?:\.[0-9]+)?)/i)||[])[1]
    ||(body.match(/Image prompt \(stored\):\s*Create an?\s+([0-9]+(?:\.[0-9]+)?\s*:\s*[0-9]+(?:\.[0-9]+)?)/i)||[])[1]
    ||(body.match(/(?:thumbnail|cover|poster|photo|hero|slides?)\s+([0-9]+(?:\.[0-9]+)?\s*:\s*[0-9]+(?:\.[0-9]+)?)/i)||[])[1]
    ||field;
  if(spec){ const aspect=String(spec).replace(/\s+/g,''), r=chiefRatio(aspect);
    return {aspect,ratio:r,orientation:chiefOrientation(r),source:'declared media spec'}; }
  const orient=(body.match(/Media spec:[^\n]*\b(portrait|landscape|square)\b/i)||[])[1];
  if(orient) return {aspect:null,ratio:null,orientation:orient.toLowerCase(),source:'declared orientation'};
  return null;
}
function chiefCutSignals(p){
  const body=String((p&&p.body)||'');
  const signals=[];
  if(p&&(p.visual_aligned===false||p.alignment_ok===false)) signals.push('alignment flagged failed');
  if(p&&(p.crop_ok===false||p.head_cut||p.text_cut)) signals.push('crop flagged cut');
  const patterns=[
    [/\b(head|face|text|hook|logo|emblem|picture|image|subject|portrait)s?\b[^.\n]{0,32}\b(cut off|cut|clipped|cropped out|truncated|half[- ]cut)\b/gi,'cut picture/head/text'],
    [/\b(cut off|clipping|cropping out)\b[^.\n]{0,32}\b(head|face|text|hook|logo|emblem|picture|image|subject|portrait)s?\b/gi,'cut picture/head/text'],
    [/\b(misaligned|misalignment|off[- ]cent(?:re|er)|alignment (?:failed|off|wrong)|not aligned)\b/gi,'misaligned visual'],
    [/\b(?:(image|picture|portrait|face|text|visual|poster|thumbnail)\b[^.\n]{0,24}\b(stretched|distorted|squashed|squeezed)|(stretched|distorted|squashed|squeezed)\b[^.\n]{0,24}\b(image|picture|portrait|face|text|visual|poster|thumbnail))\b/gi,'distorted/stretched visual'],
    [/\b(outside (?:the )?safe area|safe[- ]area (?:violation|breach|fail(?:ed|ure)?)|text (?:at|on) the edge)\b/gi,'safe-area breach — text/head at the edge'],
    [/\b(bare emblem|emblem (?:bare|raw)|raw (?:source|emblem) in a circular crop)\b/gi,'emblem bare/raw in circular crop']];
  for(const [re,label] of patterns){ let m;
    while((m=re.exec(body))){
      const before=body.slice(Math.max(0,m.index-28),m.index).toLowerCase();
      if(/\b(no|never|not|without|avoid|ensure|keep|prevent)\b[^.\n]*$/.test(before)) continue; /* instruction, not defect */
      if(!signals.includes(label)) signals.push(label);
    } }
  const hookLine=(body.match(/^Hook:\s*([^\n·]+)/mi)||[])[1];
  if(hookLine&&hookLine.trim().split(/\s+/).filter(Boolean).length>6)
    signals.push('media hook over 6 words — text will not fit the template, cut-text risk');
  return signals;
}
function chiefVisualAssess(p){
  const expected=chiefExpectedVisual(p), declared=chiefDeclaredVisual(p);
  const hard=[], soft=[];
  const waived=!!(p&&p.media_waiver);
  if(!expected.suitable) hard.push('Wrong channel template: '+expected.label+' — hard-park, rebuild in the destination template before Approvals.');
  if(declared&&expected.suitable){
    if(declared.ratio!=null&&Math.abs(declared.ratio-expected.ratio)/expected.ratio>0.03)
      hard.push('Wrong aspect/orientation: visual is '+declared.aspect+' ('+declared.orientation+') but the '
        +expected.label+' template is '+expected.aspect+' ('+expected.orientation+') — hard-park, re-export at '
        +expected.aspect+'; never stretch or cover-crop it in.');
    else if(declared.ratio==null&&declared.orientation&&declared.orientation!==expected.orientation)
      hard.push('Wrong orientation: visual declared '+declared.orientation+' but the '+expected.label
        +' template is '+expected.orientation+' ('+expected.aspect+') — hard-park, rebuild '+expected.orientation+'.');
  }
  chiefCutSignals(p).forEach(s=>hard.push('Visual defect: '+s+' — hard-park, fix alignment/crop and re-evaluate before Approvals.'));
  if(!waived&&!hard.length){
    if(!declared) soft.push('Visual alignment unverified: no dimensions/media-spec evidence for the '
      +(expected.label||'destination')+' template ('+(expected.aspect||'aspect unknown')+' '
      +(expected.orientation||'')+') — preview crop check required, never Safe until verified.');
    else if(!(p&&p.media_id)) soft.push('Visual spec correct ('+declared.aspect+' '+declared.orientation
      +' for '+expected.label+') but QA image not attached — alignment/crop unverified until Moses QA \u226595 attaches it.');
  }
  return {expected,declared,waived,hard,soft,
    cropCheck:hard.length?'FAIL — hard-parked before Approvals'
      :waived?'Words-only waiver — visual re-evaluated when the picture attaches'
      :soft.length?'UNVERIFIED — preview crop check (contain, true aspect, safe area) required'
      :'PASS — aspect/orientation match the channel template, no cut/misalignment signals'};
}
/* Creative gate (Harbert, 29 Dec 2026): every poster/flyer/thumbnail must
   tell the story visually in neon Embassey colours and represent the
   topic, context, objective and value of its post. Generic or mismatched
   creative HARD-PARKS before Approvals; unproven creative is never Safe. */
const CHIEF_DIVISION_COLOURS={'fb-academy':['orange','#F97316'],'gbp-academy':['orange','#F97316'],
  'fb-academic-press':['gold','#D4A017'],'fb-personal-profile':['gold','#D4A017'],
  'tt-embassydigital':['purple','#9333EA'],'tt-aichiefpriest001':['gold','#D4A017'],
  'x-aichiefpriest':['gold','#D4A017'],'tg-ai-insights':['blue','#2563EB'],
  'wa-channel':['green','#16A34A'],'wa-ai-insights':['blue','#2563EB'],
  'web-dlpilot':['blue','#2563EB'],'web-apply-portal':['orange','#F97316'],
  'web-instant-id':['purple','#9333EA'],'web-academy-lms':['orange','#F97316'],
  'web-energy-lovable':['green','#16A34A'],'web-academy-services-netlify':['orange','#F97316'],
  'fb-services':['blue','#2563EB'],'gbp-services':['blue','#2563EB'],
  'fb-nerdc-lesson-planner':['blue','#2563EB'],'fb-vibe-coding-academy':['purple','#9333EA'],
  'fb-vibes-studio':['purple','#9333EA'],'fb-dlcd-hub':['green','#16A34A'],
  'fb-energy':['green','#16A34A'],'gbp-energy':['green','#16A34A'],
  'gbp-synergy':['gold','#D4A017'],'yt-aichiefpriesttv':['red','#FF0000']};
const CHIEF_TOPIC_WORDS={press:['book','publish','author','reading','manuscript','academic'],
  personal:['chief','priest','value','oshodi','journey','lesson'],
  vibes:['video','studio','camera','film','media','content','reel'],
  dlpilot:['lesson','teacher','class','school','curriculum','plan'],
  apply:['exam','waec','neco','jamb','admission','apply'],
  instant:['passport','photo','id','identity','template'],
  academy:['learn','student','teacher','class','school','education','skill','training','lesson','academy'],
  energy:['solar','inverter','battery','power','light','energy','panel'],
  media:['video','studio','camera','film','media','content','reel'],
  services:['tech','laptop','code','coding','software','digital','website','ai'],
  dlcd:['literacy','digital','student','school','learn','computer'],
  nerdc:['lesson','teacher','class','school','curriculum','plan'],
  vibe:['coding','code','build','app','vibe','ai']};
function chiefKeywords(s){ const stop=new Set(['the','and','for','with','your','you','this','that','from','into','how','why','what','when','will','are','our','today','learn','plan','faster','better','daily','value','start','build','grow','make','help','helps','using','use']);
  return [...new Set(String(s||'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').split(/\s+/)
    .filter(w=>w.length>=4&&!stop.has(w)))]; }
function chiefCreativeAssess(p){
  const body=String((p&&p.body)||''), title=String((p&&p.title)||'');
  const hard=[], soft=[], waived=!!(p&&p.media_waiver);
  const prompt=(body.match(/Image prompt \(stored\):\s*([^\n]+)/i)||[])[1]
    ||(body.match(/(?:thumbnail|cover|poster|flyer) prompt:\s*([^\n]+)/i)||[])[1]||'';
  const alt=(body.match(/Alt text:\s*([^\n]+)/i)||[])[1]||'';
  const hookLine=(body.match(/^Hook:\s*([^\n·]+)/mi)||[])[1]||'';
  const ma=p&&p.media_asset;
  const mediaHook=ma?String(ma.hook||''):'';
  const creativeText=(prompt+' '+alt+' '+hookLine+' '+mediaHook).toLowerCase();
  const hasCreativeEvidence=!!(prompt||alt||hookLine||mediaHook);
  /* Generic / mismatched stated outright = hard park (negation-guarded). */
  const genericPatterns=[
    [/\b(generic (?:stock|image|poster|flyer|thumbnail|visual)|stock photo|random (?:image|picture|photo)|unrelated (?:image|picture|visual)|placeholder (?:image|visual)|lorem ipsum)\b/gi,'generic creative — does not represent this topic'],
    [/\b(abstract gradient(?: background)? only|gradient background only|text[- ]only (?:poster|flyer|thumbnail)(?: with no (?:visual|subject|image))?|no visual subject)\b/gi,'no visual storytelling — abstract/text-only creative'],
    [/\b(reused hero|same hero as (?:the )?(?:last|previous)|copy[- ]paste (?:creative|poster|image)|previous post'?s creative)\b/gi,'reused creative — original per post required'],
    [/\b(mismatched (?:image|creative|poster|thumbnail)|image does not match|wrong (?:image|picture) for this (?:post|topic))\b/gi,'mismatched creative for this topic'],
    [/\b(plain (?:white|grey|gray|beige) background|dull (?:colours?|colors?)|no brand colou?rs?)\b/gi,'off-brand dull creative — neon Embassey colours required']];
  for(const [re,label] of genericPatterns){ let m;
    while((m=re.exec(body))){
      const before=body.slice(Math.max(0,m.index-28),m.index).toLowerCase();
      if(/\b(no|never|not|without|avoid|ensure|keep|prevent)\b[^.\n]*$/.test(before)) continue;
      if(!hard.some(h=>h.includes(label))) hard.push('Creative defect: '+label+' — hard-park, rebuild a topic-true visual before Approvals.');
    } }
  /* Topic/context representation: creative evidence must share the post's
     own keywords or its division topic words. Other-topic-only = mismatch. */
  const titleKeys=chiefKeywords(title);
  const chan=String((p&&p.channel_id)||'').toLowerCase();
  const divisionKey=Object.keys(CHIEF_TOPIC_WORDS).find(k=>chan.includes(k));
  const divisionWords=divisionKey?CHIEF_TOPIC_WORDS[divisionKey]:[];
  const overlap=titleKeys.filter(k=>creativeText.includes(k));
  const divisionHit=divisionWords.filter(k=>creativeText.includes(k));
  const otherHit=Object.entries(CHIEF_TOPIC_WORDS)
    .filter(([k])=>k!==divisionKey)
    .flatMap(([,words])=>words).filter(k=>creativeText.includes(k)&&!titleKeys.includes(k));
  if(hasCreativeEvidence&&!overlap.length&&!divisionHit.length&&otherHit.length>=2)
    hard.push('Creative defect: mismatched creative — visual speaks of '+[...new Set(otherHit)].slice(0,3).join('/')
      +' but the post topic is "'+title.slice(0,60)+'" — hard-park, poster/flyer/thumbnail must represent topic + context.');
  else if(hasCreativeEvidence&&!overlap.length&&!divisionHit.length&&!/topic-connected/i.test(creativeText))
    soft.push('Creative topic link unproven: image prompt/alt/hook share no keyword with the post topic — '
      +'show the topic, context, objective and value in the visual, never Safe until proven.');
  /* Objective/value: hook or value signal must ride on the creative. */
  const valueSignal=/hook|value|learn|build|save|grow|skill|result|proof|step|guide|master|start|free resource|objective/i.test(creativeText);
  if(hasCreativeEvidence&&!hookLine&&!valueSignal)
    soft.push('Creative objective/value unproven: no hook/value signal on the poster/flyer/thumbnail — '
      +'the visual must sell the objective and value at a glance.');
  /* Visual storytelling: a scene/subject/action, not decoration. */
  const storySignal=/topic-connected|emotional visual|story|scene|showing|student|teacher|classroom|oshodi|market|portrait|person|people|hands|working|building|presenting|solar panel|laptop|phone|workshop/i.test(creativeText);
  if(hasCreativeEvidence&&!storySignal)
    soft.push('Visual storytelling unproven: no scene/subject/action in the creative brief — '
      +'tell the story visually (real context, real people/place), never Safe until proven.');
  /* Neon Embassey colours: division colour (name or hex) or neon palette. */
  const expectedColour=CHIEF_DIVISION_COLOURS[chan]||null;
  const colourText=(body.match(/Division colour:\s*([^\n·]+)/i)||[])[1]||'';
  const colourEvidence=(colourText+' '+creativeText
    +(ma&&/posters-v2\//.test(String(ma.storage_path||''))?' neon blue glow navy':'')).toLowerCase();
  const neonSignal=/neon|glow|vivid|bright|petal/.test(colourEvidence);
  const colourHit=expectedColour&&(colourEvidence.includes(expectedColour[0])
    ||colourEvidence.includes(expectedColour[1].toLowerCase()));
  const otherColour=['orange','purple','green','gold'].filter(c=>
    (!expectedColour||c!==expectedColour[0])&&new RegExp('division colour:[^\\n]*\\b'+c+'\\b','i').test(body));
  if(expectedColour&&otherColour.length&&!colourHit)
    hard.push('Creative defect: wrong division colour ('+otherColour[0]+') for this channel — expected neon '
      +expectedColour[0]+' '+expectedColour[1]+' on Embassey navy — hard-park, recolour to the division palette.');
  else if(!waived&&!colourHit&&!neonSignal)
    soft.push('Neon Embassey colours unproven: no division colour'
      +(expectedColour?' (expected '+expectedColour[0]+' '+expectedColour[1]+')':'')
      +' / neon palette evidence on the creative — never Safe until proven.');
  if(!waived&&!hasCreativeEvidence)
    soft.push('Creative unproven: no image prompt/alt/hook evidence that the poster/flyer/thumbnail '
      +'represents topic, context, objective and value — evaluate before Approvals, never Safe until proven.');
  return {hard,soft:waived?[]:soft,waived,expectedColour,
    overlap,verdict:hard.length?'FAIL — generic/mismatched creative hard-parked before Approvals'
      :waived?'Words-only waiver — creative gate re-applies when the picture attaches'
      :(waived?[]:soft).length?'UNVERIFIED — creative must prove topic/context/objective/value + neon colours + storytelling'
      :'PASS — topic-true visual storytelling in neon Embassey colours'};
}
/* Phase 25 relevance + focal-crop gate (Harbert, 29 Dec 2026): the visual
   must represent the context, topic and bone of contention of its post —
   high-level visual storytelling for poster/flyer/thumbnail across social,
   Facebook, YouTube and products, in neon Embassey colours. For DLPilot,
   certificate / graduation / event-banner / other-logo creative is
   irrelevant by definition and hard-parks. Focal crop: subject/face/hook
   centred inside the safe area; cut faces or text hard-park. */
function chiefRelevanceAssess(p){
  const body=String((p&&p.body)||''), title=String((p&&p.title)||'');
  const chan=String((p&&p.channel_id)||'').toLowerCase();
  const ma=p&&p.media_asset;
  const evidence=[(body.match(/Image prompt \(stored\):\s*([^\n]+)/i)||[])[1]||'',
    (body.match(/Alt text:\s*([^\n]+)/i)||[])[1]||'',
    (body.match(/^Hook:\s*([^\n·]+)/mi)||[])[1]||'',
    ma?String(ma.storage_path||'')+' '+String(ma.hook||''):'',
    String((p&&p.media_path)||''), String((p&&p.visual_subject)||'')].join(' ');
  const isDlpilot=/nerdc|dlpilot/.test(chan)||/dlpilot/i.test(title)
    ||/^dlpilot-comeback-/.test(String((p&&p.external_ref)||''));
  const hard=[], soft=[], waived=!!(p&&p.media_waiver);
  if(isDlpilot){
    const banned=[[/\b(certificate|certificates|certification wall|award ceremony)\b/gi,'certificate creative'],
      [/\b(graduation|graduating|convocation|gown and cap|mortarboard)\b/gi,'graduation creative'],
      [/\b(event banner|backdrop banner|step[- ]and[- ]repeat|banner text|other (?:brand|organisation|organization) banner)\b/gi,'event-banner creative'],
      [/\b(other logo|third[- ]party logo|partner logo|foreign logo|sponsor logo)\b/gi,'other-logo creative']];
    for(const [re,label] of banned){ let m;
      while((m=re.exec(evidence))){
        const before=evidence.slice(Math.max(0,m.index-32),m.index).toLowerCase();
        if(/\b(no|never|not|without|avoid|remove|banned)\b[^.\n]*$/.test(before)) continue;
        const msg='Relevance defect: '+label+' on a DLPilot post — hard-park; DLPilot creative must show the lesson-plan product/classroom story (scheme, plan, diagram, teacher), never certificates, graduation, banners or other logos.';
        if(!hard.includes(msg)) hard.push(msg);
      } }
  }
  /* Focal crop */
  const focalHard=[];
  if(p&&(p.focal_cut||p.face_cut||p.subject_at_edge)) focalHard.push('focal subject/face at the edge or cut');
  const focalPatterns=[/\b(face|head|subject|hook text|focal point)\b[^.\n]{0,32}\b(cut off|clipped|at the edge|half[- ]cut|out of frame)\b/gi,
    /\b(off[- ]centre focal|focal point (?:lost|missing|unclear)|no focal point)\b/gi];
  for(const re of focalPatterns){ let m;
    while((m=re.exec(body+' '+evidence))){
      const before=(body+' '+evidence).slice(Math.max(0,m.index-28),m.index).toLowerCase();
      if(/\b(no|never|not|without|avoid|ensure|keep|prevent)\b[^.\n]*$/.test(before)) continue;
      if(!focalHard.includes(m[0])) focalHard.push(m[0]);
    } }
  focalHard.forEach(f=>hard.push('Focal-crop defect: '+f+' — hard-park; re-crop with the focal subject/face/hook centred inside the safe area, no cut faces or text.'));
  /* Footer tag (Harbert, 29 Dec 2026): every generated design footer
     carries the AI CHIEF tag with cropped headshot (footer right, neon
     ring). A design missing it hard-parks. V2 DLPilot posters were
     re-rendered with it; other designs must declare it in the creative
     evidence (prompt/alt/hook/media record) or carry the flag. */
  const footerEvidence=(evidence+' '+body).toLowerCase();
  const footerTag=!!(p&&(p.footer_tag===true||p.ai_chief_footer===true||p.headshot_footer===true))||!!(ma&&ma.footer_tag===true)
    ||!!(ma&&/dlpilot-comeback-29dec\/posters-v2\//.test(String(ma.storage_path||'')))
    ||/ai chief[^.\n]{0,48}(footer|headshot|cropped head|neon ring)/.test(footerEvidence)
    ||/(footer|headshot|cropped head)[^.\n]{0,48}ai chief/.test(footerEvidence);
  const designPresent=!!(p&&p.media_id)||!!evidence.trim()||/Media spec:|Image prompt \(stored\):/i.test(body);
  if(!waived&&designPresent&&!footerTag)
    hard.push('Footer-tag defect: every design footer must carry the AI CHIEF cropped-headshot tag (footer right, neon ring) — missing, hard-park; re-render/re-brief with the footer tag before Approvals.');
  const qaPassed=!!(ma&&(+ma.qa_score>=95||ma.qa_passed===true));
  if(!waived&&!hard.length&&!qaPassed&&!(p&&p.media_waiver))
    soft.push('Relevance/focal unverified: no QA-passed (\u226595) media asset proving the visual represents the context, topic and bone of contention with a safe focal crop — never Safe until Moses QA attaches it.');
  if(ma&&+ma.qa_score>0&&+ma.qa_score<95)
    hard.push('Relevance defect: attached media QA '+ma.qa_score+'/100 is below the 95 gate — hard-park until a relevant, focal-safe visual passes QA \u226595.');
  return {hard,soft:waived?[]:soft,waived,isDlpilot,qaPassed,footerTag,
    verdict:hard.length?'FAIL — irrelevant/focal-unsafe creative hard-parked before Approvals'
      :waived?'Words-only waiver — relevance gate re-applies when the picture attaches'
      :soft.length?'UNVERIFIED — relevance + focal crop must be proven at QA \u226595'
      :'PASS — visual represents context/topic/bone of contention, focal crop safe, QA \u226595'};
}
function chiefNorm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9\u20a6 ]+/g,' ').replace(/\s+/g,' ').trim();}
function chiefAssess(p,ctx){
  ctx=ctx||{}; const peers=ctx.peers||[], v=ctx.validation||{flag:'compliant',reason:'Template compliant.',warnings:[]};
  const title=String((p&&p.title)||''), body=String((p&&p.body)||''), text=title+'\n'+body;
  const copyCore=text.split('--- ACCOMPANYING MEDIA')[0].split('\n').filter(l=>!/^(Media spec|Image prompt|Hook:|Alt text|Division colour|AI label|Media QA|Footer:)/.test(l.trim())).join('\n');
  const checklist=[], defects=[], reasons=[], triage=[]; let harbertGate=false, hardPark=false;
  const check=(id,label,pass,defect,severity)=>{ checklist.push({id,label,pass:!!pass,defect:pass?'':defect});
    if(!pass){ defects.push(defect); reasons.push(label+': '+defect);
      if(severity==='park') hardPark=true; } };
  check('destination','Named destination',!!(p&&p.channel_id),'No destination named — park, name Page/profile/Website/channel first.','park');
  const policyCheck=window.EDOS_PLATFORM_COMPLIANCE
    ? window.EDOS_PLATFORM_COMPLIANCE.assess({channel_id:p&&p.channel_id,format:p&&p.format,
        contentHash:ctx.contentHash||'',visualHash:ctx.visualHash||''},ctx.complianceEvidence)
    : {pass:false,reasons:['Platform compliance engine unavailable.']};
  if(!policyCheck.pass) triage.push('policy');
  check('platform-compliance','Current destination-specific policy compliance',policyCheck.pass,
    'BLOCKED — '+policyCheck.reasons.join(' ')+' No owner-approval readiness until current official policy evidence is bound to the exact text, visual, destination and format.','review');
  check('template','Template compliance',v.flag==='compliant',(v.reason||'Template gate failed.')+' Park for trim/fix, exact text preserved.','park');
  check('body','Exact text present',body.trim().length>=20,'Body missing/too short to approve exact text.','park');
  const norm=chiefNorm(body), tnorm=chiefNorm(title);
  const dup=peers.some(q=>q&&String(q.id)!==String(p&&p.id)&&norm&&chiefNorm(q.body)===norm);
  const nearDup=!dup&&peers.some(q=>q&&String(q.id)!==String(p&&p.id)&&tnorm&&chiefNorm(q.title)===tnorm&&String(q.channel_id)===String(p&&p.channel_id));
  if(dup||nearDup) triage.push('duplicate');
  check('duplicate','Duplicate-free',!dup&&!nearDup,dup?'Exact duplicate of another queue item — triage: duplicates, held out, never re-import.':'Same title on same destination as another queue item — triage: duplicates, Harbert picks one.','park');
  const mediaOk=!!(p&&(p.media_id||p.media_waiver));
  if(!mediaOk) triage.push('media');
  check('media','Media QA or words-only waiver',mediaOk,'Needs media: no QA-passed image and no words-only waiver — triage: media (Moses QA \u226595 attaches, or Harbert waiver).','review');
  /* Visual principle + creative gate, evaluated before Approvals. */
  const visual=chiefVisualAssess(p), creative=chiefCreativeAssess(p);
  if(visual.hard.length||visual.soft.length) triage.push('visual');
  if(creative.hard.length||creative.soft.length) triage.push('creative');
  check('visual-template','Visual template/aspect/orientation',!visual.hard.length,
    visual.hard.join(' '),'park');
  check('visual-crop','Alignment + preview crop check',!visual.soft.length,
    visual.soft.join(' ')+' Preview crop check: '+visual.cropCheck+'.','review');
  check('creative-topic','Creative represents topic/context/objective/value',!creative.hard.length,
    creative.hard.join(' '),'park');
  check('creative-story','Neon colours + visual storytelling',!creative.soft.length,
    creative.soft.join(' '),'review');
  const relevance=chiefRelevanceAssess(p);
  if(relevance.hard.length||relevance.soft.length) triage.push('relevance');
  check('relevance','Relevance: context/topic/bone of contention',!relevance.hard.length,
    relevance.hard.join(' '),'park');
  check('focal-crop','Focal crop: no cut faces/text',!relevance.soft.length,
    relevance.soft.join(' '),'review');
  const income=/guarantee[ds]?\s+(income|money|sales|subscribers|results)|get[ -]rich|100%\s*(guarantee|success|value)|double your money/i.test(text);
  const claims=income||/\b(best|number one|#1|no\.?\s*1|certified trainer|google certified|microsoft certified|proven to|everyone (will|gets)|never fail)\b/i.test(text)
    ||/\b\d{2,}\s*(students|learners|clients|people)\b[^.\n]{0,40}\b(trained|helped|served|reached)\b/i.test(text);
  if(claims){ harbertGate=true; triage.push('claims'); }
  check('claims','Claims clean',!claims,income?'Income/results guarantee claim — Park: remove guarantee, conditions + proof required, Harbert gate.':'Claim needs proof/exact title — triage: claims, Harbert gate (never Safe).',income?'park':'review');
  /* Month-1 algorithm-training mode: selling/ads PARK, educate/inspire only. */
  const selling=/\u20a6\s?[\d,]+|\b(buy now|enrol(l)? now|register now|sign up now|pay now|checkout|discount|% off|offer ends|limited (slots|offer|time)|dm (me )?to buy|link in bio to (buy|enrol)|sponsored post|ad copy|shop now|order now|book your (slot|session) now)\b/i.test(copyCore);
  check('month1-no-selling','Month-1 algorithm training (no selling/ads)',!selling,
    'PARK Month-1: selling/ads copy detected — Month 1 is educate/inspire/open possibilities + authority/milestones only, training the Facebook/YouTube algorithm to understand the business before products/ads. Remove price/pitch/buy CTA; capture CTA only (follow/subscribe/WhatsApp Channel/AI Insights/keyword). Offers Month 2-3 phase-gated.','park');
  const money=/\u20a6|\bNGN\b|\bprice\b|\bpay(ment)?\b|\bbuy now\b|\bdiscount\b|\benrol(l)?(ment)? fee\b|\btuition\b|\bcheckout\b/i.test(text);
  if(money){ harbertGate=true; if(!triage.includes('claims')) triage.push('claims'); }
  check('money','Money gate',!money,'Money/price/payment mentioned — Harbert gate: exact price + Month-1 no-selling check, never Safe.','review');
  const mentor=/\bmentor\b|\bmentorship by\b|tag(ging)? (him|her|them)|@\w+\s+taught me/i.test(text);
  if(mentor) harbertGate=true;
  check('mentor','Mentor gate',!mentor,'Mentor named/tagged — Harbert gate: confirm person/handle + permission before any naming/tagging, never Safe.','review');
  /* Unified strategy: problem->solution copy on EVERY destination.
     Missing either side = Review, never Safe (legacy posts included). */
  const problemSignal=/\b(problem|struggle|struggling|stuck|waste|wasting|losing|lose|fail|failing|stress|confus\w*|blackout|no light|marking|overwhelm\w*|frustrat\w*|difficult|hard to|pain|behind|missed|missing|slow|expensive|steal\w*|sunday[- ]night)\b/i.test(copyCore);
  const solutionSignal=/\b(step|system|how to|guide|learn|build|solution|fix|checklist|template|practice|try this|start with|here is|here's|do this|use this)\b/i.test(copyCore);
  check('problem-solution','Problem->solution copy (pain named)',problemSignal&&solutionSignal,
    'PARK: no-pain/no-solution copy — name the customer/client pain point first, communicate the need, then the solution/step (story hook -> pain -> need -> solution -> proof -> practice/CTA); missing '+(problemSignal?'solution/step':'pain')+' side. Generic content never reaches Approvals.','park');
  const storySignal=/\b(story|yesterday|last week|last night|this morning|imagine|picture this|in oshodi|a teacher|a student|a trader|a mother|a father|my student|my client|when i|one day|years ago|at the market|in class|in the classroom|on sunday)\b/i.test(copyCore);
  check('storytelling','Storytelling hook (real moment)',storySignal,
    'PARK: no-story copy — open with a real moment/scene (person, place, time) from the division pain bank, then pain -> need -> solution. No generic announcements.','park');
  const genericCopy=/\b(in today'?s fast[- ]paced world|unlock your potential|game[- ]changer|take your .* to the next level|synergy|leverage cutting[- ]edge|revolutionary solution|world[- ]class solutions|one[- ]stop shop)\b/i.test(copyCore);
  check('not-generic','Not generic copy',!genericCopy,
    'PARK: generic filler copy detected — rewrite from a named pain point + real story + exact proof. No generic.','park');
  /* Proof-flow gate: authority/achievement must ride on one exact receipt.
     No proof beat = Review (never Safe); invented/inflated proof parks via
     claims gate above. Exact titles only. */
  const proofSignal=/\b(proof|receipt|verified|reviews?|students|attendance|scheme topics|4,?710|years? (of|in)|milestone|grant|finalist|credential|skillstack|payment proof|live product|shipped|founded|founder)\b/i.test(copyCore);
  check('proof-flow','Proof flow (exact receipt)',proofSignal,
    'No proof beat: weave one exact receipt (real proof only, exact titles — story/history -> solution -> value -> authority -> milestone) before the CTA; never Safe without it, never invented.','review');
  const mindsetSignal=/\b(mindset|perspective|instead of|stop |start |from .* to |no longer|shift|adopt|tool, not|value does)\b/i.test(copyCore);
  check('mindset-shift','Mindset shift (AI/tech adoption)',mindsetSignal,
    'No mindset shift: transform one perspective on technology/AI adoption for this division audience (fear->tool, consumer->builder, manual->system, hidden->visible).','review');
  const cta=/follow|whatsapp|comment|share|save this|subscribe|join|channel|keyword|dm\b/i.test(text);
  check('cta','Capture CTA present',cta,'No capture CTA found (follow/WhatsApp Channel/AI Insights/keyword) — add first-comment CTA.','review');
  const hookWords=title.trim()?title.trim().split(/\s+/).length:0;
  check('hook','Hook/title sharp',hookWords>=2&&hookWords<=14,'Title hook weak or too long ('+hookWords+' words) — sharpen to one clear promise, no claim inflation.','review');
  const realistic=/photorealistic|ai[- ]generated (person|face|voice)|cloned voice|voice clone/i.test(text);
  const disclosure=/ai[- ]use disclosure|ai label|altered content|disclos/i.test(text);
  check('disclosure','AI disclosure',!realistic||disclosure,'Realistic AI/cloned voice without disclosure — AI label ON + disclosure before publish.','review');
  (v.warnings||[]).forEach(w=>{ if(!/public gated/i.test(w)) reasons.push('Warning: '+w); });
  const failed=checklist.filter(c=>!c.pass).length;
  const score=Math.max(0,100-failed*12-(hardPark?16:0)-(harbertGate?8:0)-Math.min(8,(v.warnings||[]).filter(w=>!/public gated/i.test(w)).length*2));
  const lane=hardPark?'park':(failed===0&&score>=95&&!harbertGate?'safe':'review');
  if(lane==='safe') reasons.unshift('Twin: all checklist items pass, score '+score+'/100, no money/claims/mentor gate — Safe lane, still needs Harbert exact-text confirm.');
  else if(lane==='review') reasons.unshift('Twin: Review lane — Harbert eyes required'+(harbertGate?' (money/claims/mentor gate)':'')+', score '+score+'/100.');
  else reasons.unshift('Twin: Park lane — hard defect blocks approval, score '+score+'/100. Fix defect, exact text preserved.');
  return {lane,score,checklist,defects,reasons,harbertGate,visual,creative,relevance,triage:[...new Set(triage)],autoPublish:false,timeoutApproval:false};
}
function chiefShadowStats(log){
  const rows=Array.isArray(log)?log:[]; const agree=rows.filter(x=>x&&x.agree).length;
  return {total:rows.length,agree,disagree:rows.length-agree,
    accuracy:rows.length?Math.round(agree/rows.length*100):null};
}
function chiefShadowEntry(p,assessment,harbertDecision,performance){
  const predicted=assessment.lane;
  const agree=(predicted==='safe'&&harbertDecision==='approved')||(predicted!=='safe'&&harbertDecision==='held');
  return {id:p&&p.id,title:String((p&&p.title)||'').slice(0,80),predicted,score:assessment.score,
    harbertDecision,agree,at:new Date().toISOString(),
    channel_id:(p&&p.channel_id)||null,format:(p&&p.format)||null,
    defects:(assessment.defects||[]).slice(0,6),triage:assessment.triage||[],
    performance:performance||(p&&p.metrics)||null};
}
/* Learning ledger: shadow decisions + performance feedback compound into
   the long-term agent. Receipts only — missing metrics stay null. */
function chiefLearningStats(log){
  const rows=Array.isArray(log)?log:[];
  const base=chiefShadowStats(rows);
  const byLane={}, byFormat={};
  rows.forEach(r=>{ if(!r) return;
    byLane[r.predicted]=(byLane[r.predicted]||0)+1;
    const f=r.format||'post'; byFormat[f]=byFormat[f]||{decisions:0,agree:0,perf:0,saves:0,shares:0,comments:0,leads:0};
    byFormat[f].decisions++; if(r.agree) byFormat[f].agree++;
    if(r.performance){ byFormat[f].perf++;
      ['saves','shares','comments','leads'].forEach(k=>{ byFormat[f][k]+=+r.performance[k]||0; }); } });
  const lessons=Object.entries(byFormat).filter(([,v])=>v.decisions>=3)
    .map(([f,v])=>f+': twin agreed '+v.agree+'/'+v.decisions
      +(v.perf?' · performance receipts on '+v.perf+' item(s): '+v.saves+' saves, '+v.shares+' shares, '+v.comments+' comments, '+v.leads+' leads':' · no performance receipts yet'));
  return {...base,byLane,byFormat,lessons,
    goal:'Train the agent/model to run social/content/production/PR more optimal, productive and precise than human managers/EA/C-level VA — shadow accuracy + performance feedback, Harbert gates until he lifts them'};
}
/*/PURE24*/
function chiefShadowLog(){ try{return JSON.parse(localStorage.getItem('edos_chief_shadow')||'[]');}catch{return[];} }
function chiefShadowRecord(rows,decision){
  const log=chiefShadowLog();
  rows.forEach(p=>log.push(chiefShadowEntry(p,chiefAssess(p,{peers:approvalRows,validation:validateGenerated(p)}),decision)));
  try{localStorage.setItem('edos_chief_shadow',JSON.stringify(log.slice(-500)));}catch{}
  return chiefShadowStats(log);
}
function chiefCardHTML(p,a){
  const lanePill=a.lane==='safe'?'<span class="pill ok">Safe lane</span>':a.lane==='park'?'<span class="pill bad">Park lane</span>':'<span class="pill">Review lane</span>';
  return `<article class="row post-row chief-card" data-lane="${a.lane}">${creativeThumb(p)}<div>
    <label class="check"><input type="checkbox" data-sel="${p.id}" ${a.lane==='park'?'disabled title="Parked by AI CHIEF Approver — fix defect first"':''}
      ${state.selected.has(p.id)?'checked':''}> <strong>${esc(p.title)}</strong></label>
    ${lanePill} <span class="pill navy">Twin score ${a.score}/100</span>${a.harbertGate?' <span class="pill bad">Harbert gate: money/claims/mentor</span>':''}
    ${a.triage.map(t=>`<span class="pill bad">Triage: ${esc(t)}</span>`).join(' ')}<br>
    <small>${esc(p.channel_id)} \u00b7 ${esc(formatLabel(formatTagOf(p)))} \u00b7 ${esc(p.originator||'Source not recorded')}</small>${packagePills(p)} ${mediaPill(p)}
    <div class="chief-visual ${a.visual.hard.length||a.creative.hard.length?'bad':a.visual.soft.length||a.creative.soft.length?'':'ok'}">
      <strong>Visual principle:</strong> ${esc(a.visual.expected.label)} ${esc(a.visual.expected.aspect||'')} ${esc(a.visual.expected.orientation||'')}
      · declared ${esc(a.visual.declared?(a.visual.declared.aspect||a.visual.declared.orientation)+' '+a.visual.declared.orientation:'unverified')}
      · preview crop check: ${esc(a.visual.cropCheck)}<br>
      <strong>Creative gate:</strong> ${esc(a.creative.verdict)}${a.creative.expectedColour?' · neon division colour '+esc(a.creative.expectedColour[0])+' '+esc(a.creative.expectedColour[1]):''}<br>
      <strong>Relevance gate:</strong> ${esc(a.relevance.verdict)}${p.media_asset?' · media QA '+esc(p.media_asset.qa_score)+'/100 · '+esc(String(p.media_asset.storage_path||'').split('/').slice(-2).join('/')):''}
    </div>
    ${p.media_id?`<div class="approval-media-slot" data-approval-media="${p.media_id}" aria-live="polite"><small>Loading actual attached media via secure signed preview…</small></div>`:''}
    <p class="chief-clamp">${esc(parseFbPackage(p.body)?parseFbPackage(p.body).main:parseYtPackage(p.body)?parseYtPackage(p.body).title+' \u2014 '+parseYtPackage(p.body).description:p.body)}</p>
    ${a.defects.length?`<small class="chief-defects"><strong>Defects:</strong> ${a.defects.map(esc).join(' ')}</small>`:'<small>No defects — twin checklist clean.</small>'}
    <details class="chief-checklist"><summary>Twin checklist \u00b7 score ${a.score}/100 \u00b7 reasons</summary>
      <ul>${a.checklist.map(c=>`<li>${c.pass?'\u2713':'\u2717'} ${esc(c.label)}${c.pass?'':' \u2014 '+esc(c.defect)}</li>`).join('')}</ul>
      <small>${a.reasons.map(esc).join('<br>')}</small></details>
    <label class="check"><input type="checkbox" data-waiver="${p.id}" ${state.waivers.has(p.id)?'checked':''}> Approve words only \u2014 picture/video later</label>
    <p class="card-hint">Tap card to view full post</p>
    ${actionBar([`<button data-view-post="${p.id}">View full post</button>`,
      `<button data-chief-hold="${p.id}">Hold for later</button>`],{label:'Post actions',primary:1})}
    </div></article>`;
}

/* ---------- approvals: batch-25 select, review sheet, undo ---------- */
let approvalRows=[];
async function loadApprovals(){
  approvalRows=await sbFetch('/rest/v1/pipeline_posts?status=eq.awaiting&select=id,channel_id,title,body,format,originator,media_id,media_waiver,approved_media_id,approved_media_sha256,target_at,external_ref&order=id&limit=25');
  const mediaIds=[...new Set(approvalRows.map(p=>p.media_id).filter(Boolean))];
  if(mediaIds.length){ try{
    const assets=await sbFetch('/rest/v1/media_assets?id=in.('+mediaIds.join(',')+')&select=id,kind,storage_path,hook,qa_score,qa_passed');
    const byId=new Map(assets.map(a=>[a.id,a]));
    approvalRows.forEach(p=>{ if(p.media_id&&byId.has(p.media_id)) p.media_asset=byId.get(p.media_id); });
  }catch{} }
  const el=$('#live-approvals');
  const badge=$('#appr-count'); if(badge) badge.textContent='('+approvalRows.length+')';
  const needsMedia=approvalRows.filter(p=>!p.media_id&&!p.media_waiver);
  const promptStored=needsMedia.filter(p=>mediaStateOf(p)==='prompt-stored-qa-pending').length;
  const assessed=approvalRows.map(p=>({p,a:chiefAssess(p,{peers:approvalRows,validation:validateGenerated(p)})}));
  const lanes={safe:assessed.filter(x=>x.a.lane==='safe'),review:assessed.filter(x=>x.a.lane==='review'),park:assessed.filter(x=>x.a.lane==='park')};
  const triageCount=t=>assessed.filter(x=>x.a.triage.includes(t)).length;
  const shadow=chiefShadowStats(chiefShadowLog());
  el.innerHTML=`<section class="row chief-approver" aria-label="AI CHIEF Approver">
    <strong>AI CHIEF Approver — twin recommends, Harbert decides</strong><br>
    <span class="pill ok">${lanes.safe.length} Safe</span> <span class="pill">${lanes.review.length} Review</span>
    <span class="pill bad">${lanes.park.length} Park</span>
    <span class="pill navy">Triage queue: ${triageCount('duplicate')} duplicates · ${triageCount('claims')} claims/money · ${triageCount('media')} media · ${triageCount('visual')} visual · ${triageCount('creative')} creative</span><br>
    <details class="chief-checklist"><summary>How the Approver works — plain words</summary><small>Shadow mode ON: twin score/defects/reasons only — <strong>no auto-publish, no timeout approval</strong>, auto-send OFF.
    Money/claims/mentor always Harbert gate, never Safe. Safe = checklist clean + score ≥95. Visual principle evaluated before Approvals: alignment, template format, channel suitability, landscape/portrait correct, no cut pictures/heads/text — twin hard-parks misaligned/cut/wrong-aspect/wrong-template. Creative gate: high-level visual storytelling in neon Embassey colours; poster/flyer/thumbnail must represent context, topic, objective, value and the bone of contention — generic/mismatched hard-parks. Relevance gate: DLPilot never certificate/graduation/banner/other-logo creative; focal crop safe, no cut faces/text; every generated design footer carries the AI CHIEF tag with cropped headshot (footer right, neon ring) or parks; park reasons on every card.
    Shadow accuracy: ${shadow.total?shadow.accuracy+'% ('+shadow.agree+'/'+shadow.total+' twin predictions matched your approve/hold)':'no decisions logged yet — approve or hold and accuracy builds honestly'}.
    <br><strong>Month-1 algorithm-training mode:</strong> no marketing/selling/ads — educate, inspire, open possibilities, authority/expertise/milestones; train Facebook/YouTube algorithm to understand the business before products/ads. Selling copy parks.
    <br><strong>Learning ledger:</strong> ${(()=>{const L=chiefLearningStats(chiefShadowLog());return L.total?('lanes '+JSON.stringify(L.byLane)+(L.lessons.length?' · '+esc(L.lessons.join(' · ')):' · lessons build after 3+ decisions per format')):'empty — every approve/hold + performance receipt trains the agent toward running social/content/production/PR beyond human-manager precision';})()}</small>
    <p>${actionBar([`<button id="approve-all-safe" class="btn-primary" ${lanes.safe.length?'':'disabled'}>Approve all safe (${Math.min(25,lanes.safe.length)}) — review exact text first</button>`,
    `<button id="sel-all">Select next ${Math.min(25,approvalRows.filter(p=>validateGenerated(p).flag==='compliant').length)} compliant</button>`,
    `<button id="media-backfill" ${needsMedia.length?'':'disabled'}>Add pictures — queue ${needsMedia.length} image job(s)</button>`],
    {label:'Approval actions',primary:1})}
    <span class="pill navy">${approvalRows.length} in this batch page</span> ${flagCounts(approvalRows)}
    <span class="pill ${needsMedia.length?'bad':'ok'}">${needsMedia.length} needs-media (no QA image, no waiver)</span>
    <span class="pill navy">${promptStored} with stored image prompt — QA image pending</span></p>
    <p><span id="media-backfill-msg" aria-live="polite"></span>
    <small>“Add pictures” queues image jobs (exact text untouched); a picture attaches only at Moses QA ≥95 — nothing is claimed attached until that receipt exists.</small></p>
    <small>Scope: this batch page is the PWA Supabase store awaiting queue (batch 25, exact approval, auto-send OFF). The Command Centre Space queue is a separate store/scope — counts differ by design, never re-import to force equality.
    Collapsible lanes below — one-screen cards, checklist inside each card.</small></details></section>`
    + ['safe','review','park'].map(lane=>`<details class="chief-lane" data-lane="${lane}" ${lane!=='park'?'open':''}>
      <summary><strong>${CHIEF_LANES[lane]} lane (${lanes[lane].length})</strong> — ${lane==='safe'?'checklist clean, batch-approve after exact-text review':lane==='review'?'Harbert eyes: defects or money/claims/mentor gate':'blocked: fix defect, exact text preserved'}</summary>
      ${lanes[lane].length?lanes[lane].map(x=>chiefCardHTML(x.p,x.a)).join(''):'<div class="empty">No posts in this lane. Honest empty.</div>'}
      </details>`).join('')
    + (approvalRows.length?'':'<div class="empty">No posts awaiting approval. Honest empty.</div>');
  /* Actual attached-media preview: owner signed URL, 60s, never persisted.
     Placeholder SVG remains only when no media is attached. */
  el.querySelectorAll('[data-approval-media]').forEach(async slot=>{
    const mediaId=slot.dataset.approvalMedia;
    try{
      const pv=await window.EDOS_MEDIA_ASSETS.previewUrl({mediaId,accessToken:sbToken(),config:window.EDOS_CONFIG});
      slot.innerHTML=(String(pv.mime||'').startsWith('video/')
        ? '<video class="media-live-preview" controls playsinline preload="metadata" src="'+esc(pv.url)+'"></video>'
        : '<img class="media-live-preview" alt="Actual attached media for exact-visual approval" src="'+esc(pv.url)+'">')
        +'<br><small>Actual attached media · mediaId '+esc(mediaId)+' · signed preview 60s · exact-visual approval</small>';
    }catch(e){ slot.innerHTML='<small>Attached media preview failed: '+esc(e.message)+' — do not approve visual blind.</small>'; }
  });
  const syncBar=()=>{ const bar=$('#batch-bar'); if(!bar)return;
    bar.hidden=state.selected.size===0;
    $('#batch-count').textContent=state.selected.size+' selected (max 25)'; };
  el.querySelectorAll('[data-sel]').forEach(cb=>cb.onchange=()=>{
    const id=+cb.dataset.sel;
    if(cb.checked){ if(state.selected.size>=25){ cb.checked=false;
        toast('Batch cap is 25 — review these first','warn'); return; } state.selected.add(id); }
    else state.selected.delete(id);
    syncBar(); });
  el.querySelectorAll('[data-waiver]').forEach(cb=>cb.onchange=()=>{
    const id=+cb.dataset.waiver; cb.checked?state.waivers.add(id):state.waivers.delete(id); });
  el.querySelectorAll('.chief-card').forEach(card=>card.onclick=e=>{
    if(e.target.closest('button,input,summary,details,a,label')) return;
    card.querySelector('[data-view-post]')?.click(); });
  el.querySelectorAll('[data-view-post]').forEach(b=>b.onclick=()=>{
    const i=approvalRows.findIndex(p=>p.id==b.dataset.viewPost);
    openSheet(approvalRows.map(p=>({...p,status:'awaiting'})),i); });
  el.querySelectorAll('[data-chief-hold]').forEach(b=>b.onclick=()=>{
    const p=approvalRows.find(x=>x.id==b.dataset.chiefHold); if(!p) return;
    const s=chiefShadowRecord([p],'held');
    toast('Held + shadow-logged \u2014 twin accuracy '+(s.accuracy??'\u2014')+'% ('+s.agree+'/'+s.total+'). Nothing published.'); });
  const safeBtn=$('#approve-all-safe');
  if(safeBtn) safeBtn.onclick=()=>{ const safe=approvalRows.filter(p=>
      chiefAssess(p,{peers:approvalRows,validation:validateGenerated(p)}).lane==='safe').slice(0,25);
    if(!safe.length){ toast('No Safe-lane posts in this batch page','warn'); return; }
    state.selected=new Set(safe.map(p=>p.id));
    el.querySelectorAll('[data-sel]').forEach(cb=>cb.checked=state.selected.has(+cb.dataset.sel)); syncBar();
    toast(safe.length+' Safe selected \u2014 review exact text, your confirm approves, posts nothing');
    openReview(); };
  $('#sel-all').onclick=()=>{ const ok=approvalRows.filter(p=>validateGenerated(p).flag==='compliant'&&chiefAssess(p,{peers:approvalRows,validation:validateGenerated(p)}).lane!=='park').slice(0,25);
    state.selected=new Set(ok.map(p=>p.id));
    el.querySelectorAll('[data-sel]').forEach(cb=>cb.checked=state.selected.has(+cb.dataset.sel)); syncBar(); };
  const backfillBtn=$('#media-backfill');
  if(backfillBtn) backfillBtn.onclick=async()=>{ const msg=$('#media-backfill-msg');
    backfillBtn.disabled=true; msg.textContent='Queueing media backfill…';
    const items=needsMedia.map(p=>{ const pkg=parseFbPackage(p.body);
      const plat=platformOf(p.channel_id)||'facebook', fmt=formatTagOf(p);
      const dest=destinationOf(p.channel_id);
      return {post_id:p.id,channel_id:p.channel_id,format:fmt,
        media_spec:mediaSpecFor(plat,fmt,dest?dest.id:p.channel_id),
        image_prompt:(pkg&&pkg.mediaPrompt)||imagePromptFor({platform:plat,format:fmt,
          destId:dest?dest.id:p.channel_id,destName:dest?dest.name:destinationName(p.channel_id),
          title:p.title,main:pkg?pkg.main:p.body}).prompt,
        alt_text:(pkg&&pkg.altText)||null,emb:pkg?pkg.emb:null}; });
    try{ await sbFetch('/rest/v1/mailbox_envelopes',{method:'POST',headers:{Prefer:'return=minimal'},
        body:JSON.stringify({topic:'media.backfill_batch',from_node:'harbert',to_node:'cleo',
          priority:'normal',source:'distribution-os-approvals',gate:'exact-visual-approval',
          idempotency_key:'media-backfill-'+items.map(i=>i.post_id).join('-')+'-'+Date.now(),
          status:'queued',payload:{count:items.length,items,
            chain:['agent-idan-creative-director','cleo','theo','nina','moses-qa-95'],
            rule:'image ships alongside into Approvals; Moses QA \u226595 attaches, below parks with reason; template-rendered vs AI-generated labelled honestly; exact text untouched'}})});
      msg.innerHTML='<span class="pill ok">'+items.length+' media job(s) queued ✓</span> '
        +'<small>Before: '+needsMedia.length+' needs-media on this page. After queueing: still '+needsMedia.length
        +' until Moses QA \u226595 attaches each image — no attachment claimed without receipt.</small>';
      toast(items.length+' accompanying-media jobs queued for Cleo/Theo/Nina + Moses QA');
    }catch(e){ msg.innerHTML='<span class="pill bad">Backfill queue failed: '+esc(e.message)+'</span>';
      backfillBtn.disabled=false; } };
  $('#batch-clear').onclick=()=>{ state.selected.clear();
    el.querySelectorAll('[data-sel]').forEach(cb=>cb.checked=false); syncBar(); };
  $('#batch-review').onclick=openReview;
  syncBar();
}
function openReview(){
  const rows=approvalRows.filter(p=>state.selected.has(p.id)).slice(0,25);
  if(!rows.length) return;
  // Media gate (DB-enforced): approve needs QA-passed media OR explicit
  // text-only waiver. Most pipeline posts have no media attached yet, so
  // the review sheet itself must offer the waiver — one explicit tick for
  // the batch (or per post) — instead of failing all 25 with raw JSON.
  const needsWaiver=rows.filter(p=>!p.media_id && !p.media_waiver);
  const parkedRows=rows.filter(p=>validateGenerated(p).flag!=='compliant'||chiefAssess(p,{peers:approvalRows,validation:validateGenerated(p)}).lane==='park');
  const friendly=e=>/QA-passed media|text-only waiver/.test(e.message)
    ? 'needs a picture/video, or your words-only tick above' : e.message;
  openSheetHTML(`Review before your yes — ${rows.length} post(s)`,
    `<p>Exact text + creative brief for every selected post. One confirm approves all;
     approval posts nothing — scheduling is a separate step.</p>`+previewToggle()
    + (parkedRows.length?`<div class="notice" role="alert"><strong>${parkedRows.length} post(s) parked by the template / visual / creative gate</strong> — over-limit, needs-destination, misaligned/cut/wrong-aspect visual, or generic/mismatched creative. They cannot be approved here; fix the defect first (visual principle + creative gate evaluated before Approvals). Exact text preserved, never truncated.</div>`:'')
    + (needsWaiver.length?`<div class="notice" role="alert"><strong>${needsWaiver.length} of ${rows.length} post(s) have no QA-passed media yet.</strong>
      Approve the exact words now and add the picture/video before scheduling — or go back and attach media first. Nothing posts from approval alone.
      <label class="check"><input type="checkbox" id="review-waiver-all">
      Yes — approve these ${needsWaiver.length} <strong>words only</strong>; picture/video must follow before scheduling</label></div>`:'')
    + rows.map((p,i)=>`<article class="review-post" id="review-post-${p.id}"><strong>Post ${i+1} of ${rows.length}: ${esc(p.title)}</strong>
      <small>${esc(p.channel_id)} · ${esc(p.format||'post')} · ${esc(p.originator||'Source not recorded')}
      ${p.media_id?' · media attached':p.media_waiver?' · words-only approved ✓':' · no media yet'}</small>
      ${postToolbar({...p,status:'awaiting'},'review')} ${flagPill(p)}
      ${destinationPreview({...p,status:'awaiting'})}
      ${publishSequenceHTML(p)}
      <small>Moses QA: ${mosesChecklist(p).map(esc).join(' · ')}</small>
      ${!p.media_id&&!p.media_waiver?`<label class="check"><input type="checkbox" data-review-waiver="${p.id}"
        ${state.waivers.has(p.id)?'checked':''}> Approve words only for this post — picture/video later</label>`:''}
      </article>`).join('')
    + `<p id="review-msg" aria-live="polite"></p>
       <nav class="tool-bar tool-bar-end" aria-label="Batch decision">
       <button type="button" class="tool tool-approve btn-primary" id="review-confirm" title="Approve every exact text in this batch — posts nothing">${toolIcon('approve')}<span>Approve ${rows.length} exact text(s)</span></button>
       <button type="button" class="tool" id="review-cancel" title="Hold the batch as-is and go back — nothing changes">${toolIcon('hold')}<span>Hold / back</span></button></nav>`,
    sh=>{
      const confirmBtn=sh.querySelector('#review-confirm');
      const syncConfirm=()=>{
        const missing=needsWaiver.filter(p=>!state.waivers.has(p.id));
        const ready=rows.filter(p=>window.EDOS_APPROVAL_ROUTING.routeAssessment(
          chiefAssess({...p,media_waiver:!!p.media_waiver||state.waivers.has(p.id)},
            {peers:approvalRows,validation:validateGenerated(p)}),Number(p.correction_attempts||0)).outcome==='owner_approval_ready');
        confirmBtn.disabled=missing.length>0||ready.length===0;
        confirmBtn.querySelector('span').textContent=missing.length
          ? `Tick words-only approval (${missing.length} post(s) need it)`
          : ready.length===0?'No posts ready — see correction/manual review':`Approve ${ready.length} safe exact text(s)`;
      };
      const all=sh.querySelector('#review-waiver-all');
      if(all) all.onchange=()=>{ needsWaiver.forEach(p=>all.checked?state.waivers.add(p.id):state.waivers.delete(p.id));
        sh.querySelectorAll('[data-review-waiver]').forEach(cb=>cb.checked=all.checked); syncConfirm(); };
      sh.querySelectorAll('[data-review-waiver]').forEach(cb=>cb.onchange=()=>{
        const id=+cb.dataset.reviewWaiver; cb.checked?state.waivers.add(id):state.waivers.delete(id);
        if(all) all.checked=needsWaiver.every(p=>state.waivers.has(p.id)); syncConfirm(); });
      if(all) all.checked=needsWaiver.length>0 && needsWaiver.every(p=>state.waivers.has(p.id));
      syncConfirm();
      sh.querySelector('#review-cancel').onclick=closeSheet;
      sh.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{
        const p=rows.find(x=>x.id==b.dataset.toolPost); if(!p) return;
        const tool=b.dataset.tool;
        if(tool==='copy') copyExact(p,sh.querySelector('#review-msg'));
        else if(tool==='waiver'){ const cb=sh.querySelector(`[data-review-waiver="${p.id}"]`);
          if(cb){ cb.checked=!cb.checked; cb.dispatchEvent(new Event('change')); }
          else toast(p.media_id?'Media already attached — no waiver needed':'Words-only already approved ✓');
          const on=state.waivers.has(p.id)||p.media_waiver;
          b.setAttribute('aria-pressed',!!on);
          b.querySelector('span').textContent=on?'Words-only ✓':'Words only'; }
        else if(tool==='creative'){ sh.querySelector(`#review-post-${p.id} .fb-media`)
          ?.scrollIntoView({behavior:'smooth',block:'center'}); }
        else if(tool==='attach'){ const i=approvalRows.findIndex(x=>x.id===p.id);
          toast('Opening full post to attach media — your batch selection is kept');
          openSheet(approvalRows.map(x=>({...x,status:'awaiting'})),i); }
        else if(tool==='approve'){ sh.querySelector('#review-confirm')
          ?.scrollIntoView({behavior:'smooth',block:'center'});
          sh.querySelector('#review-confirm')?.focus(); }
        else if(tool==='hold') closeSheet();
      });
      confirmBtn.onclick=async()=>{
        const msg=sh.querySelector('#review-msg');
        const readyRows=rows.filter(p=>window.EDOS_APPROVAL_ROUTING.routeAssessment(
          chiefAssess({...p,media_waiver:!!p.media_waiver||state.waivers.has(p.id)},
            {peers:approvalRows,validation:validateGenerated(p)}),Number(p.correction_attempts||0)).outcome==='owner_approval_ready');
        const heldRows=rows.filter(p=>!readyRows.some(x=>x.id===p.id));
        if(!readyRows.length){msg.textContent='No selected post passed the assessment. Items remain awaiting; review correction/manual-review guidance.';syncConfirm();return;}
        confirmBtn.disabled=true; msg.textContent='Approving eligible items independently…';
        const done=[], failed=[];
        for(const p of readyRows){ try{
            let boundMediaId=null,boundSha=null;
            if(p.media_id){ const [ma]=await sbFetch('/rest/v1/media_assets?id=eq.'+p.media_id+'&select=id,sha256,qa_status,upload_status');
              if(!ma) throw new Error('Attached media not found — approval rejected, post stays awaiting.');
              if(ma.qa_status!=='passed') throw new Error('Media QA is '+String(ma.qa_status||'pending')+' — approval rejected, post stays awaiting. QA must pass before approval.');
              if(!/^[a-f0-9]{64}$/.test(String(ma.sha256||''))) throw new Error('Media SHA-256 missing or invalid — approval rejected, post stays awaiting.');
              boundMediaId=ma.id; boundSha=ma.sha256; }
            await sbFetch('/rest/v1/pipeline_posts?id=eq.'+p.id,{method:'PATCH',
              headers:{Prefer:'return=minimal'},
              body:JSON.stringify({status:'approved',approved_exact_text:p.body,
                approved_media_id:boundMediaId,approved_media_sha256:boundSha,
                approved_at:new Date().toISOString(),approved_by:session()?.user?.email||'owner',
                media_waiver:!!p.media_waiver||state.waivers.has(p.id)})});
            done.push(p);
          }catch(e){ failed.push(p.title+': '+friendly(e)); } }
        if(done.length) chiefShadowRecord(done,'approved');
        if(failed.length||heldRows.length){
          const held=heldRows.map(p=>{const a=chiefAssess({...p,media_waiver:!!p.media_waiver||state.waivers.has(p.id)},{peers:approvalRows,validation:validateGenerated(p)});
            const r=window.EDOS_APPROVAL_ROUTING.routeAssessment(a,Number(p.correction_attempts||0));
            return esc(p.title)+': '+esc(r.outcome.replaceAll('_',' '))+' — '+esc(r.instruction)+' '+esc(r.reasons.join('; '));});
          msg.innerHTML=`<span class="pill ${failed.length?'bad':'ok'}">${done.length} approved; ${heldRows.length} held; ${failed.length} errors</span><br>${held.concat(failed.map(esc)).join('<br>')}`;
          confirmBtn.disabled=false;syncConfirm();
          if(done.length) showUndo(done);
          toast('Independent batch: '+done.length+' approved, '+heldRows.length+' held for correction/manual review');
        } else if(done.length){closeSheet();state.selected.clear();
          toast(done.length+' approved ✓ in '+journeyRecord('approve')+' tap(s) — posts nothing yet');
          showUndo(done);render('approvals',{fromHistory:true,replace:true});}
      };
    });
}
function showUndo(done){
  let box=$('#toasts'); if(!box){box=document.createElement('div');box.id='toasts';box.setAttribute('aria-live','polite');document.body.append(box);}
  const t=document.createElement('div'); t.className='toast';
  t.innerHTML=`${done.length} approved. <button id="undo-approve">Undo</button>`;
  box.append(t);
  t.querySelector('#undo-approve').onclick=async()=>{
    for(const p of done){ try{ await sbFetch('/rest/v1/pipeline_posts?id=eq.'+p.id,
      {method:'PATCH',headers:{Prefer:'return=minimal'},
       body:JSON.stringify({status:'awaiting',approved_exact_text:null,approved_media_id:null,approved_media_sha256:null,approved_at:null,approved_by:null})}); }catch{} }
    t.remove(); toast('Approval undone — back to awaiting');
    if(current==='approvals') render('approvals',{fromHistory:true,replace:true}); };
  setTimeout(()=>t.remove(),15000);
}

/* ---------- matrix: search/filter/pagination ---------- */
async function loadMatrix(){
  const load=async()=>{
    const el=$('#live-matrix'); if(!el) return;
    let path='/rest/v1/pipeline_posts?select=id,channel_id,title,body,format,originator,status,target_at,permalink,media_id,media_waiver,created_at&order=id&limit='+state.mxShown;
    if(state.mxFilter!=='all') path+='&status=eq.'+state.mxFilter;
    const q=state.mxQ.trim();
    if(q) path+='&or=(title.ilike.*'+encodeURIComponent(q)+'*,originator.ilike.*'+encodeURIComponent(q)+'*,channel_id.ilike.*'+encodeURIComponent(q)+'*)';
    const rows=await sbFetch(path);
    const groups={}; rows.forEach((p,i)=>{(groups[p.channel_id]=groups[p.channel_id]||[]).push([p,i]);});
    /* Phase 15 scan table: columns on wide screens, stacked cards on mobile
       (CSS) — never squeezed one-word columns. Tap a row for the FB preview. */
    el.innerHTML=rows.length?Object.entries(groups).map(([ch,items])=>
      `<div class="grouphead"><h2>${esc(destinationName(ch))}</h2><span class="pill navy">${items.length} shown</span></div>
       <div class="table-wrap"><table class="scan-table mx-table">
       <thead><tr><th scope="col">Status</th><th scope="col">Post</th><th scope="col">Format · source</th>
       <th scope="col">When</th><th scope="col">Media</th><th scope="col"><span class="sr">Open</span></th></tr></thead>
       <tbody>${items.map(([p,i])=>`<tr data-post="${i}" tabindex="0" aria-label="Open preview: ${esc(p.title)}">
        <td data-label="Status"><span class="pill ${p.status==='live'?'ok':p.status==='scheduled'?'navy':''}">${esc(p.status)}</span></td>
        <td data-label="Post"><span class="mx-post">${creativeThumb(p)}<strong>${esc(p.title)}</strong></span></td>
        <td data-label="Format · source">${esc(formatLabel(formatTagOf(p)))} ${flagPill(p)}${packagePills(p)}<small>${esc(p.originator||'Source not recorded')}</small></td>
        <td data-label="When">${esc(whenLabel(p))}</td>
        <td data-label="Media">${p.media_id?'<span class="pill ok">Attached ✓</span>':p.media_waiver?'<span class="pill navy">Words-only ✓</span>':'<span class="pill">Preview only</span>'}</td>
        <td data-label=""><button type="button" class="tool" data-receipt="${i}" title="Open the spacious delivery receipt — or tap the row to preview">${toolIcon('copy')}<span>Receipt</span></button></td>
       </tr>`).join('')}</tbody></table></div>`).join('')
      :'<div class="empty">No posts match. Clear search or change filter.</div>';
    el.querySelectorAll('[data-receipt]').forEach(b=>{ b.onclick=e=>{ e.stopPropagation();
        openReceipt(rows[+b.dataset.receipt],'pipeline'); }; });
    el.querySelectorAll('[data-post]').forEach(b=>{ b.onclick=e=>{ e.stopPropagation();
        openSheet(rows,+b.dataset.post); };
      b.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault();
        openSheet(rows,+b.dataset.post); } }; });
    const more=$('#mx-more');
    if(more){ more.hidden=rows.length<state.mxShown;
      more.onclick=()=>{ state.mxShown+=25; saveState(); load().catch(e=>errorBox(el,e.message,load)); }; }
    updateDock();
  };
  view.querySelectorAll('[data-mx-filter]').forEach(b=>b.onclick=()=>{
    state.mxFilter=b.dataset.mxFilter; state.mxShown=25; saveState();
    view.querySelectorAll('[data-mx-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    $('#live-matrix').innerHTML=skeleton(); load().catch(e=>errorBox($('#live-matrix'),e.message,load)); });
  const clear=$('#mx-clear'); if(clear) clear.onclick=()=>{ state.mxQ=''; state.mxFilter='all'; state.mxShown=25;
    saveState(); render('matrix',{fromHistory:true,replace:true}); toast('Saved Matrix filter cleared'); };
  let t; const qEl=$('#mx-q');
  if(qEl) qEl.oninput=()=>{ clearTimeout(t); t=setTimeout(()=>{ state.mxQ=qEl.value; state.mxShown=25;
    saveState(); load().catch(e=>errorBox($('#live-matrix'),e.message,load)); },300); };
  await load();
}

/* ---------- inbox: doors filter, conversation sheet prev/next ---------- */
async function loadInbox(){
  const rows=await sbFetch('/rest/v1/inbox_threads?select=id,door,channel_id,kind,needs_reply,escalation,updated_at&order=updated_at.desc&limit=60');
  const draw=()=>{
    const doors=state.inboxDoor==='all'?['facebook','google','website','youtube']:[state.inboxDoor];
    $('#live-inbox').innerHTML=doors.map(d=>{ const r=rows.filter(x=>x.door===d);
      return `<h2>${esc(d[0].toUpperCase()+d.slice(1))} inbox · ${r.length}</h2>`
      +(r.length?r.map(x=>`<button class="row" data-thread="${x.id}">
        <strong>${esc(x.channel_id||d)}</strong>
        <span class="pill ${x.needs_reply?'bad':'ok'}">${x.needs_reply?'Needs reply':'Replied / clear'}</span>
        ${x.escalation?`<span class="pill bad">Escalation: ${esc(x.escalation)}</span>`:''}
        <small>${esc(x.kind||'thread')} · tap for conversation · AI draft only · exact-text send · auto-send OFF</small></button>`).join('')
      :'<div class="empty">No threads in this door yet — honest empty, not hidden.</div>'); }).join('')
      +`<p><small>Other platforms: ${rows.filter(x=>x.door==='other').length} thread(s) held outside the four doors. YouTube comment sync not implemented (OAuth connected, stats verified 29 Dec 2026; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)) — no threads invented.</small></p>`;
    $('#live-inbox').querySelectorAll('[data-thread]').forEach(b=>b.onclick=()=>{
      const visible=rows.filter(x=>doors.includes(x.door));
      openThread(visible,visible.findIndex(x=>x.id==b.dataset.thread)); });
    view.querySelectorAll('[data-door-filter]').forEach(b=>
      b.setAttribute('aria-pressed',b.dataset.doorFilter===state.inboxDoor));
    updateDock();
  };
  view.querySelectorAll('[data-door-filter]').forEach(b=>b.onclick=()=>{
    state.inboxDoor=b.dataset.doorFilter; saveState(); draw(); });
  view.querySelectorAll('[data-door-open]').forEach(b=>b.onclick=()=>{
    state.inboxDoor=b.dataset.doorOpen; saveState(); draw();
    $('#live-inbox')?.scrollIntoView({behavior:'smooth'}); });
  draw();
}
function openThread(rows,i){
  if(i<0||i>=rows.length) return;
  const x=rows[i];
  openSheetHTML(`Conversation ${i+1} of ${rows.length}`,
    `<p><strong>${esc(x.channel_id||x.door)}</strong> · ${esc(x.door)} inbox · ${esc(x.kind||'thread')}</p>
     <p><span class="pill ${x.needs_reply?'bad':'ok'}">${x.needs_reply?'Needs reply':'Replied / clear'}</span>
     ${x.escalation?`<span class="pill bad">Escalation: ${esc(x.escalation)}</span>`:''}</p>
     <label>AI draft reply (edit before any send)
       <textarea id="thread-draft" rows="5" style="width:100%" placeholder="Draft appears here after inbox sweep. Sending needs your exact-text yes; auto-send is OFF."></textarea></label>
     <label class="check"><input type="checkbox" id="thread-exact"> This is my exact approved text</label>
     <p><button id="thread-copy" disabled>Copy exact draft</button>
     <button id="thread-park" disabled>Park draft in Agent Mailbox</button>
     <span id="thread-msg" aria-live="polite"></span></p>
     <p><button id="thread-prev" ${i===0?'disabled':''}>← Previous</button>
     <button id="thread-next" ${i===rows.length-1?'disabled':''}>Next →</button></p>
     <p><small>Send route: Facebook replies need pages_messaging App Review or manual Page-inbox send; YouTube replies need comment sync built (OAuth connected) or manual Studio send — of the exact approved text either way. Nothing sends from here without that gate.</small></p>`,
    sh=>{ sh.querySelector('#thread-prev').onclick=()=>openThread(rows,i-1);
          sh.querySelector('#thread-next').onclick=()=>openThread(rows,i+1);
          const draft=sh.querySelector('#thread-draft'), exact=sh.querySelector('#thread-exact'),
                copy=sh.querySelector('#thread-copy'), park=sh.querySelector('#thread-park'),
                msg=sh.querySelector('#thread-msg');
          const sync=()=>{ const ok=exact.checked&&draft.value.trim().length>0;
            copy.disabled=!ok; park.disabled=!ok; };
          draft.oninput=sync; exact.onchange=sync;
          copy.onclick=async()=>{ await navigator.clipboard.writeText(draft.value);
            msg.textContent='Exact draft copied ✓ — paste it in the Page inbox yourself.'; };
          park.onclick=async()=>{ park.disabled=true;
            try{ await sbFetch('/rest/v1/mailbox_envelopes',{method:'POST',
                headers:{Prefer:'return=minimal'},
                body:JSON.stringify({topic:'inbox.reply_draft',from_node:'owner',to_node:'moses',
                  gate:'send',status:'parked',source:'distribution-os-inbox',
                  evidence:'exact-text tick by owner; auto-send OFF',
                  payload:{thread_id:x.id,door:x.door,channel_id:x.channel_id,draft:draft.value}})});
              msg.textContent='Parked in Agent Mailbox ✓ — nothing sent.';
            }catch(e){ msg.textContent='Park failed: '+e.message; park.disabled=false; } }; });
}

/* ---------- Drive Library gallery (pictures + videos) ---------- */
const DRIVE_FOLDERS={'dlcd-oshodi':'DLCD Oshodi','evolve-camp':'Evolve Camp',
 'hyperscalers':'Hyperscalers','mentors':'My Mentors','nafowa':'Nafowa',
 'testimonials':'Testimonials','unfiltered':'Unfiltered SkillUp',
 'certificates':'My Certificates','abuja':'Abuja 2025'};
const driveThumb=(id,sz)=>`https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${sz||400}`;
let driveRows=[], driveFilter={folder:'all',kind:'all',q:'',shown:60};
function openDriveAsset(rows,i){
  const a=rows[i]; if(!a) return;
  const preview=a.kind==='video'
    ? `<iframe class="drive-preview" src="https://drive.google.com/file/d/${encodeURIComponent(a.drive_id)}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(a.name||'Video')}"></iframe>`
    : `<img class="drive-preview" src="${driveThumb(a.drive_id,1200)}" alt="${esc(a.name||'Picture')}"
        onerror="this.outerHTML='<div class=empty>Preview could not load here — open it in Drive below.</div>'">`;
  openSheetHTML(`${a.kind==='video'?'Video':'Picture'} ${i+1} of ${rows.length}`, `
    <p><button id="dr-prev" ${i===0?'disabled':''}>← Previous</button>
    <button id="dr-next" ${i===rows.length-1?'disabled':''}>Next →</button></p>
    ${preview}
    <h2>${esc(a.name||'Untitled')}</h2>
    <p><span class="pill navy">${esc(DRIVE_FOLDERS[a.folder_key]||a.folder_key)}</span>
    <span class="pill">${esc(a.kind||'media')}</span></p>
    <p><a href="https://drive.google.com/file/d/${encodeURIComponent(a.drive_id)}/view" target="_blank" rel="noopener">Open in Google Drive →</a></p>
    <p><small>From the 9 owner-shared folders only. Restricted identity/certificate items never preview here.</small></p>`,
    sh=>{ sh.querySelector('#dr-prev').onclick=()=>openDriveAsset(rows,i-1);
          sh.querySelector('#dr-next').onclick=()=>openDriveAsset(rows,i+1); });
}
function renderDrive(){
  const el=$('#live-drive'); if(!el) return;
  const ready=driveRows.filter(x=>!x.restricted&&(x.kind==='photo'||x.kind==='video'));
  const restricted=driveRows.filter(x=>x.restricted).length;
  const folders=[...new Set(ready.map(x=>x.folder_key))];
  const filtered=ready.filter(x=>
    (driveFilter.folder==='all'||x.folder_key===driveFilter.folder)&&
    (driveFilter.kind==='all'||x.kind===driveFilter.kind)&&
    (!driveFilter.q||String(x.name||'').toLowerCase().includes(driveFilter.q)));
  const shown=filtered.slice(0,driveFilter.shown);
  const pics=ready.filter(x=>x.kind==='photo').length, vids=ready.filter(x=>x.kind==='video').length;
  const otherKinds=driveRows.length-pics-vids-restricted;
  el.innerHTML=`<h2>Drive Library — pictures &amp; videos</h2>
    <p><span class="pill navy">${driveRows.length.toLocaleString()} total in PWA Drive index</span>
    <span class="pill ok">${pics.toLocaleString()} pictures</span>
    <span class="pill navy">${vids.toLocaleString()} videos</span>
    <span class="pill">${restricted} restricted · no preview</span>${otherKinds>0?` <span class="pill">${otherKinds} other record class</span>`:''}</p>
    <p><small>Breakdown: ${driveRows.length.toLocaleString()} = ${pics.toLocaleString()} pictures + ${vids.toLocaleString()} videos + ${restricted} restricted${otherKinds>0?' + '+otherKinds+' other':''} (PWA Supabase index of the 9 shared folders only — entire Drive is never allowlisted). Command Centre Space Drive count is a separate scope/record class; a small difference is labelled, never deleted to reconcile. Tap any picture or video to preview it full size.</small></p>
    <div class="toolbar"><label class="sr" for="drive-q">Search Drive Library</label>
    <input id="drive-q" type="search" placeholder="Search pictures and videos" value="${esc(driveFilter.q)}"></div>
    <p class="toolbar">${[['all','All'],['photo','Pictures'],['video','Videos']].map(([k,l])=>
      `<button data-drive-kind="${k}" aria-pressed="${driveFilter.kind===k}">${l}</button>`).join('')}</p>
    <p class="toolbar">${actionBar([`<button data-drive-folder="all" aria-pressed="${driveFilter.folder==='all'}">All 9 folders</button>`,
      ...folders.map(f=>`<button data-drive-folder="${esc(f)}" aria-pressed="${driveFilter.folder===f}">${esc(DRIVE_FOLDERS[f]||f)} ${ready.filter(x=>x.folder_key===f).length}</button>`)],
      {label:'Drive folder filter',moreLabel:driveFilter.folder!=='all'
        ?'More · '+(DRIVE_FOLDERS[driveFilter.folder]||driveFilter.folder):'More'})}</p>
    <p aria-live="polite">Showing ${shown.length} of ${filtered.length}</p>
    <div class="drive-grid">${shown.map((a,i)=>`
      <button class="drive-tile" data-drive-open="${i}" aria-label="Open ${esc(a.kind)} ${esc(a.name||'')}">
        <span class="drive-thumb"><img loading="lazy" src="${driveThumb(a.drive_id,400)}" alt=""
          onerror="this.remove()">${a.kind==='video'?'<span class="play">▶ Video</span>':''}</span>
        <span class="drive-meta"><strong>${esc(a.name||'Untitled')}</strong>
        <small>${esc(DRIVE_FOLDERS[a.folder_key]||a.folder_key)} · ${esc(a.kind)}</small></span>
      </button>`).join('')||'<div class="empty">No pictures or videos match. Clear the search or pick another folder.</div>'}</div>
    ${filtered.length>shown.length?`<p><button id="drive-more">Show more (${filtered.length-shown.length} remaining)</button></p>`:''}`;
  el.querySelector('#drive-q').oninput=e=>{ driveFilter.q=e.target.value.trim().toLowerCase();
    driveFilter.shown=60; const pos=e.target.selectionStart; renderDrive();
    const q=$('#drive-q'); q.focus(); q.setSelectionRange(pos,pos); };
  el.querySelectorAll('[data-drive-kind]').forEach(b=>b.onclick=()=>{
    driveFilter.kind=b.dataset.driveKind; driveFilter.shown=60; renderDrive(); });
  el.querySelectorAll('[data-drive-folder]').forEach(b=>b.onclick=()=>{
    driveFilter.folder=b.dataset.driveFolder; driveFilter.shown=60; renderDrive(); });
  el.querySelectorAll('[data-drive-open]').forEach(b=>b.onclick=()=>
    openDriveAsset(filtered,+b.dataset.driveOpen));
  const more=el.querySelector('#drive-more');
  if(more) more.onclick=()=>{ driveFilter.shown+=60; renderDrive(); };
}

/* ---------- more: connectors/mailbox/drive/calendar/gates ---------- */

/* ---------- Media Studio: private library, signed preview, replace/delete ----------
   Owner JWT + RLS only. Signed URLs live 60s, never persisted. Delete is
   blocked while any pipeline post references the asset. Replace uploads a
   new asset, repoints awaiting posts, then soft-deletes the old metadata;
   the old object is removed only after repoint succeeds. */
async function loadMediaLibrary(){
  const box=$('#live-media'); if(!box) return;
  if(!sbToken()){ box.innerHTML='<h2>Media Library (private)</h2><div class="empty">Login to manage private media. Nothing is public.</div>'; return; }
  let assets=[];
  try{
    /* Orphan cleanup: soft-deleted rows from replace/delete get their
       Storage object and metadata row removed with the owner session. */
    try{ const dead=await sbFetch('/rest/v1/media_assets?select=id,storage_bucket,storage_path&upload_status=eq.deleted&limit=50');
      for(const d of dead){ if(!d.storage_path) continue;
        const refs=await sbFetch('/rest/v1/pipeline_posts?media_id=eq.'+d.id+'&select=id&limit=1').catch(()=>[{id:1}]);
        if(refs.length) continue; /* referenced media is never swept */
        const del=await fetch(SB_URL+'/storage/v1/object/'+d.storage_bucket,{method:'DELETE',
          headers:{apikey:sbKey(),Authorization:'Bearer '+sbToken(),'Content-Type':'application/json'},
          body:JSON.stringify({prefixes:[d.storage_path]})});
        if(del.ok) await sbFetch('/rest/v1/media_assets?id=eq.'+d.id,{method:'DELETE',headers:{Prefer:'return=minimal'}});
      } }catch{}
    assets=await sbFetch('/rest/v1/media_assets?select=id,kind,original_filename,mime_type,size_bytes,upload_status,qa_score,qa_passed,qa_status,qa_reviewer,qa_at,transform,focal_x,focal_y,width_px,height_px,sha256,created_at,parent_asset_id&upload_status=neq.deleted&order=id.desc&limit=100'); }
  catch(e){ box.innerHTML='<h2>Media Library (private)</h2><div class="empty">Media load failed: '+esc(e.message)+'</div>'; return; }
  const fmtSize=n=>n?((n/1048576)>=1?(n/1048576).toFixed(2)+' MB':Math.round(n/1024)+' KB'):'—';
  box.innerHTML='<h2>Media Library (private)</h2>'
    +'<div class="media-drop" id="lib-drop" role="group" aria-label="Media library upload drop zone">'
    +'<label class="media-pick">Upload image or video <input id="lib-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"></label>'
    +'<span class="media-drop-hint">or drag a file here · private bucket · max 25 MB</span>'
    +'<p id="lib-upload-status" aria-live="polite"></p>'
    +'<p><button type="button" id="lib-retry" hidden>Retry upload</button></p></div>'
    +(assets.length?assets.map(a=>'<section class="row media-card" data-media-card="'+a.id+'">'
      +'<strong>'+esc(a.original_filename||('Media '+a.id))+'</strong> '
      +'<span class="pill navy">'+esc(a.kind||'media')+'</span> '
      +'<span class="pill '+(a.upload_status==='uploaded'?'ok':'')+'">'+esc(a.upload_status||'')+'</span> '
      +(a.qa_status==='passed'?'<span class="pill ok">QA passed'+(a.qa_score!=null?' '+a.qa_score:'')+'</span>':a.qa_status==='parked'?'<span class="pill bad">QA parked'+(a.qa_score!=null?' '+a.qa_score:'')+'</span>':'<span class="pill">QA pending</span>')
      +'<br><small>mediaId '+a.id+' · '+esc(a.mime_type||'')+' · '+fmtSize(a.size_bytes)
      +(a.parent_asset_id?' · derivative of '+a.parent_asset_id:'')
      +' · sha256 '+esc(String(a.sha256||'').slice(0,12))+'…</small>'
      +'<div class="media-preview-slot" id="lib-preview-'+a.id+'" aria-live="polite"></div>'
      +'<p><button type="button" data-lib-preview="'+a.id+'">Preview (60s signed)</button> '
      +'<label class="media-pick">Replace <input type="file" data-lib-replace="'+a.id+'" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"></label> '
      +'<button type="button" data-lib-delete="'+a.id+'">Delete</button></p>'
      +(String(a.mime_type||'').startsWith('image/')
        ? '<p><label>Derivative aspect <select data-lib-aspect="'+a.id+'"><option>4:5</option><option>9:16</option><option>16:9</option><option>4:3</option></select></label> '
          +'<label>Focal X <input type="number" min="0" max="100" value="50" data-lib-fx="'+a.id+'"></label> '
          +'<label>Focal Y <input type="number" min="0" max="100" value="50" data-lib-fy="'+a.id+'"></label> '
          +'<button type="button" data-lib-derive="'+a.id+'">Create persistent derivative</button></p>' : '')
      +'<p><label>QA score <input type="number" min="0" max="100" value="'+(a.qa_score??'')+'" data-lib-qascore="'+a.id+'"></label> '
      +'<button type="button" data-lib-qa="passed" data-lib-qaid="'+a.id+'">QA pass</button> '
      +'<button type="button" data-lib-qa="parked" data-lib-qaid="'+a.id+'">QA park</button> '
      +'<button type="button" data-lib-qa="pending" data-lib-qaid="'+a.id+'">QA pending</button>'
      +(a.qa_reviewer?' <small>by '+esc(a.qa_reviewer)+(a.qa_at?' · '+esc(String(a.qa_at).slice(0,16).replace('T',' ')):'')+'</small>':'')+'</p>'
      +'<p id="lib-status-'+a.id+'" aria-live="polite"></p></section>').join('')
      :'<div class="empty">No private media yet. Upload the first asset above.</div>');
  const status=$('#lib-upload-status'), retry=$('#lib-retry');
  let lastFile=null;
  async function doUpload(file){
    if(!file) return; lastFile=file;
    const v=window.EDOS_MEDIA_ASSETS?.validateFile(file);
    if(!v?.ok){ status.textContent=v?.reason||'Media validation unavailable.'; return; }
    status.textContent='Uploading '+file.name+' ('+fmtSize(file.size)+') to private staging bucket…';
    retry.hidden=true;
    try{
      const up=await window.EDOS_MEDIA_ASSETS.upload({file,accessToken:sbToken(),config:window.EDOS_CONFIG});
      status.textContent='Uploaded ✓ mediaId '+up.mediaId+' · '+up.mime+' · '+up.size+' bytes · status '+up.status;
      toast('Media uploaded to private library ✓ mediaId '+up.mediaId);
      await loadMediaLibrary();
    }catch(e){ status.textContent='Upload failed: '+e.message+' — file kept for retry, no metadata created by this attempt.';
      retry.hidden=false; }
  }
  const libFile=$('#lib-file'); if(libFile) libFile.onchange=()=>doUpload(libFile.files?.[0]);
  if(retry) retry.onclick=()=>doUpload(lastFile);
  const drop=$('#lib-drop');
  if(drop){ drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('is-dragover');});
    drop.addEventListener('dragleave',e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('is-dragover');});
    drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('is-dragover');doUpload(e.dataTransfer?.files?.[0]);}); }
  box.querySelectorAll('[data-lib-preview]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.libPreview, slot=$('#lib-preview-'+id), st=$('#lib-status-'+id);
    slot.innerHTML='<small>Issuing 60-second signed preview…</small>';
    try{
      const p=await window.EDOS_MEDIA_ASSETS.previewUrl({mediaId:id,accessToken:sbToken(),config:window.EDOS_CONFIG});
      const isVideo=String(p.mime||'').startsWith('video/');
      slot.innerHTML=(isVideo
        ? '<video class="media-live-preview" controls playsinline preload="metadata" src="'+esc(p.url)+'"></video>'
        : '<img class="media-live-preview" alt="Private media preview" src="'+esc(p.url)+'">')
        +'<br><small>Signed preview expires in 60 seconds. Tap Preview again to refresh.</small>';
      st.textContent='Private preview issued ✓ expires in 60s';
    }catch(e){ slot.innerHTML=''; st.textContent='Preview failed: '+e.message; }
  });
  box.querySelectorAll('[data-lib-replace]').forEach(inp=>inp.onchange=async()=>{
    const oldId=inp.dataset.libReplace, file=inp.files?.[0], st=$('#lib-status-'+oldId);
    if(!file) return;
    st.textContent='Checking references before replacement…';
    try{
      const lockedRefs=await sbFetch('/rest/v1/pipeline_posts?media_id=eq.'+oldId+'&status=neq.awaiting&select=id,status&limit=50');
      if(lockedRefs.length){ st.textContent='Replace blocked: '+lockedRefs.length+' approved/scheduled/other post(s) reference mediaId '+oldId+'. Approved or scheduled content is protected.'; return; }
      st.textContent='Uploading replacement…';
      const [oldAsset]=await sbFetch('/rest/v1/media_assets?id=eq.'+oldId+'&select=id,storage_bucket,storage_path');
      const up=await window.EDOS_MEDIA_ASSETS.upload({file,accessToken:sbToken(),config:window.EDOS_CONFIG});
      await sbFetch('/rest/v1/pipeline_posts?media_id=eq.'+oldId+'&status=eq.awaiting',
        {method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({media_id:up.mediaId})});
      await sbFetch('/rest/v1/media_assets?id=eq.'+oldId,
        {method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({upload_status:'deleted'})});
      if(oldAsset?.storage_path){
        const del=await fetch(SB_URL+'/storage/v1/object/'+oldAsset.storage_bucket,{method:'DELETE',
          headers:{apikey:sbKey(),Authorization:'Bearer '+sbToken(),'Content-Type':'application/json'},
          body:JSON.stringify({prefixes:[oldAsset.storage_path]})});
        if(del.ok) await sbFetch('/rest/v1/media_assets?id=eq.'+oldId,{method:'DELETE',headers:{Prefer:'return=minimal'}});
      }
      st.textContent='Replaced ✓ new mediaId '+up.mediaId+'; awaiting posts repointed; old asset soft-deleted.';
      toast('Media replaced ✓ new mediaId '+up.mediaId);
      await loadMediaLibrary();
    }catch(e){ st.textContent='Replace failed: '+e.message+' — original asset unchanged.'; }
  });
  box.querySelectorAll('[data-lib-delete]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.libDelete, st=$('#lib-status-'+id);
    st.textContent='Checking references…';
    try{
      const refs=await sbFetch('/rest/v1/pipeline_posts?media_id=eq.'+id+'&select=id,status&limit=50');
      if(refs.length){ st.textContent='Delete blocked: '+refs.length+' pipeline post(s) reference mediaId '+id+'. Replace or unbind first.'; return; }
      const [asset]=await sbFetch('/rest/v1/media_assets?id=eq.'+id+'&select=id,storage_bucket,storage_path');
      if(!asset){ st.textContent='Asset not found or not accessible.'; return; }
      await sbFetch('/rest/v1/media_assets?id=eq.'+id,
        {method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({upload_status:'deleted'})});
      const del=await fetch(SB_URL+'/storage/v1/object/'+asset.storage_bucket,{method:'DELETE',
        headers:{apikey:sbKey(),Authorization:'Bearer '+sbToken(),'Content-Type':'application/json'},
        body:JSON.stringify({prefixes:[asset.storage_path]})});
      if(!del.ok) throw new Error('Storage delete failed ('+del.status+'); metadata soft-deleted, object cleanup required.');
      await sbFetch('/rest/v1/media_assets?id=eq.'+id,{method:'DELETE',headers:{Prefer:'return=minimal'}});
      toast('Media deleted ✓ mediaId '+id);
      await loadMediaLibrary();
    }catch(e){ st.textContent='Delete failed: '+e.message; }
  });
  box.querySelectorAll('[data-lib-derive]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.libDerive, st=$('#lib-status-'+id);
    const aspect=box.querySelector('[data-lib-aspect="'+id+'"]').value;
    const fx=Math.min(100,Math.max(0,Number(box.querySelector('[data-lib-fx="'+id+'"]').value)||50));
    const fy=Math.min(100,Math.max(0,Number(box.querySelector('[data-lib-fy="'+id+'"]').value)||50));
    st.textContent='Creating persistent '+aspect+' derivative of mediaId '+id+'…';
    try{
      const pv=await window.EDOS_MEDIA_ASSETS.previewUrl({mediaId:id,accessToken:sbToken(),config:window.EDOS_CONFIG});
      const img=new Image(); img.crossOrigin='anonymous';
      await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(new Error('Source image could not be loaded for cropping.'));img.src=pv.url;});
      const [aw,ah]=aspect.split(':').map(Number), target=aw/ah;
      let sw=img.naturalWidth, sh=img.naturalHeight;
      if(sw/sh>target) sw=Math.round(sh*target); else sh=Math.round(sw/target);
      const sx=Math.round((img.naturalWidth-sw)*fx/100), sy=Math.round((img.naturalHeight-sh)*fy/100);
      const outW=Math.min(1080,sw), outH=Math.round(outW/target);
      const canvas=document.createElement('canvas'); canvas.width=outW; canvas.height=outH;
      canvas.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,outW,outH);
      const blob=await new Promise(res=>canvas.toBlob(res,'image/jpeg',0.9));
      if(!blob) throw new Error('Derivative render failed.');
      const file=new File([blob],'derivative-'+id+'-'+aspect.replace(':','x')+'.jpg',{type:'image/jpeg'});
      const up=await window.EDOS_MEDIA_ASSETS.upload({file,accessToken:sbToken(),config:window.EDOS_CONFIG});
      await sbFetch('/rest/v1/media_assets?id=eq.'+up.mediaId,{method:'PATCH',headers:{Prefer:'return=minimal'},
        body:JSON.stringify({parent_asset_id:Number(id),width_px:outW,height_px:outH,focal_x:fx,focal_y:fy,
          qa_status:'pending',transform:{aspect,crop:{x:sx,y:sy,width:sw,height:sh},output:{width:outW,height:outH},focal:{x:fx,y:fy},source_media_id:Number(id)}})});
      st.textContent='Derivative created ✓ child mediaId '+up.mediaId+' · '+aspect+' · '+outW+'x'+outH+' · parent '+id+' · original preserved';
      toast('Persistent derivative created ✓ mediaId '+up.mediaId);
      await loadMediaLibrary();
    }catch(e){ st.textContent='Derivative failed: '+e.message+' — original preserved.'; }
  });
  box.querySelectorAll('[data-lib-qa]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.libQaid, status=b.dataset.libQa, st=$('#lib-status-'+id);
    const scoreRaw=box.querySelector('[data-lib-qascore="'+id+'"]').value;
    const score=scoreRaw===''?null:Math.min(100,Math.max(0,Number(scoreRaw)));
    if(status==='passed'&&(score==null||score<95)){ st.textContent='QA pass requires score ≥95.'; return; }
    try{
      await sbFetch('/rest/v1/media_assets?id=eq.'+id,{method:'PATCH',headers:{Prefer:'return=minimal'},
        body:JSON.stringify({qa_status:status,qa_score:score,
          qa_reviewer:session()?.user?.email||'owner',qa_at:new Date().toISOString()})});
      toast('QA '+status+' ✓ mediaId '+id);
      await loadMediaLibrary();
    }catch(e){ st.textContent='QA update failed: '+e.message; }
  });
}

async function loadMore(){
  loadMediaLibrary();
  const rows=await sbFetch('/rest/v1/connector_health?select=name,status,job,evidence&order=name');
  if($('#live-connectors')) $('#live-connectors').innerHTML='<h2>Connector health (live)</h2>'
    +`<div class="table-wrap"><table class="scan-table"><thead><tr><th scope="col">Status</th>
      <th scope="col">Connector</th><th scope="col">Job · evidence</th></tr></thead><tbody>`
    +rows.map(c=>`<tr><td data-label="Status"><span class="pill ${/live|ok|connected|ready/i.test(c.status||'')?'ok':/off|fail|error|blocked/i.test(c.status||'')?'bad':''}">${esc(c.status)}</span></td>
      <td data-label="Connector"><strong>${esc(c.name)}</strong></td>
      <td data-label="Job · evidence">${esc(c.job)}<small>${esc(c.evidence||'')}</small></td></tr>`).join('')
    +'</tbody></table></div>';
  const [mb,dr,gt,sched,delivered,mixRows]=await Promise.all([
    sbFetch('/rest/v1/mailbox_envelopes?select=status&limit=1000'),
    sbFetch('/rest/v1/drive_assets?select=drive_id,name,kind,folder_key,restricted&order=id&limit=2000'),
    sbFetch('/rest/v1/launch_gates?select=id,title,closed,evidence_receipt&order=id'),
    sbFetch('/rest/v1/pipeline_posts?status=eq.scheduled&select=id,channel_id,title,body,format,originator,status,target_at,permalink,media_id,media_waiver&order=target_at&limit=100'),
    sbFetch('/rest/v1/queue_posts?status=eq.delivered&select=id,channel_id,title,permalink,scheduled_at,created_at,status&order=scheduled_at.desc&limit=25').catch(()=>[]),
    sbFetch('/rest/v1/pipeline_posts?select=channel_id,format,status&limit=500').catch(()=>[])]);
  const count=(a,k)=>a.reduce((m,x)=>(m[x[k]]=(m[x[k]]||0)+1,m),{});
  const ms=count(mb,'status'); driveRows=dr;
  if($('#live-mailbox')) $('#live-mailbox').innerHTML=`<h2>Agent Mailbox (live)</h2><div class="row">${Object.entries(ms).map(([k,v])=>`<span class="pill navy">${esc(k)} ${v}</span>`).join(' ')}
    <small>17 nodes · draft-only · every brief carries destination platform + specific Page/profile/Website + format tag + template rules BEFORE generation (Maya → Jules → Cleo → Moses QA incl. platform-format compliance, thread numbering and first-comment CTA; LLM adapters return inside the limit or park for trim, never truncate) · publish/send/spend/delete/credential mail parks for exact approval</small></div>`;
  renderDrive();
  /* Phase 16 Schedule: table per Page (feature-critic choice — surfaced in
     More → Schedule where Calendar already lived, Matrix scheduled filter
     remains the cross-Page queue; no duplicate door). Tap row = same
     Facebook preview via openSheet. Mobile stacks via scan-table CSS. */
  const lastByCh={}, byPage={};
  sched.forEach((x,i)=>{ (byPage[x.channel_id]=byPage[x.channel_id]||[]).push([x,i]);
    if(x.target_at)lastByCh[x.channel_id]=x.target_at; });
  const gaps=Object.entries(lastByCh).map(([ch,t])=>{ const days=Math.round((new Date(t)-Date.now())/864e5);
    return `<span class="pill ${days>=14?'ok':'bad'}">${esc(ch)} cover ${days}d</span>`; }).join(' ');
  if($('#live-calendar')){ $('#live-calendar').innerHTML=previewToggle()
    +(sched.length?Object.entries(byPage).map(([ch,items])=>
      `<div class="grouphead"><h3>${esc(destinationName(ch))}</h3><span class="pill navy">${items.length} scheduled</span></div>
       <div class="table-wrap"><table class="scan-table sched-table">
       <thead><tr><th scope="col">Date / time (WAT)</th><th scope="col">Destination Page</th>
       <th scope="col">Status</th><th scope="col">Preview</th><th scope="col"><span class="sr">Open</span></th></tr></thead>
       <tbody>${items.map(([x,i])=>`<tr data-sched-post="${i}" tabindex="0" aria-label="Open destination preview: ${esc(x.title)}">
        <td data-label="Date / time (WAT)">${esc(whenLabel(x))}</td>
        <td data-label="Destination Page">${esc(destinationName(x.channel_id))}<small>${esc(x.channel_id)}</small></td>
        <td data-label="Status"><span class="pill navy">${esc(x.status||'scheduled')}</span></td>
        <td data-label="Preview"><span class="mx-post">${creativeThumb(x)}<strong>${esc(x.title)}</strong></span><small>${esc(formatLabel(formatTagOf(x)))}</small>${packagePills(x)}</td>
        <td data-label=""><button type="button" class="tool" data-sched-receipt="${i}" title="Open the spacious delivery receipt — or tap the row to preview">${toolIcon('copy')}<span>Receipt</span></button></td>
       </tr>`).join('')}</tbody></table></div>`).join('')
      :'<div class="empty">No scheduled drops yet — approve exact text + visual first, then schedule. Honest empty.</div>')
    +`<p>14-day cover: ${gaps||'no scheduled cover yet'}</p>`;
    $('#live-calendar').querySelectorAll('[data-sched-receipt]').forEach(b=>{
      b.onclick=e=>{ e.stopPropagation(); openReceipt(sched[+b.dataset.schedReceipt],'pipeline'); }; });
    $('#live-calendar').querySelectorAll('[data-sched-post]').forEach(b=>{
      b.onclick=e=>{ e.stopPropagation(); openSheet(sched,+b.dataset.schedPost); };
      b.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault();
        openSheet(sched,+b.dataset.schedPost); } }; }); }
  if($('#live-mix-metrics')) $('#live-mix-metrics').innerHTML=formatMetricsBoardHTML(mixRows);
  if($('#live-receipts')) $('#live-receipts').innerHTML=
    `<p><span class="pill ${delivered.length?'ok':'navy'}">${delivered.length} delivered receipt(s) shown</span>
     <span class="pill">Leads: 0 recorded</span> <span class="pill">Bachs cash: ₦0 recorded</span></p>`
    +(delivered.length?delivered.slice(0,5).map((x,i)=>`<div class="row"><strong>${esc(x.title||x.channel_id)}</strong>
      <small>${esc(x.channel_id)} · delivered</small>${x.permalink?`<br><a href="${esc(x.permalink)}" target="_blank" rel="noopener">Open permalink receipt</a>`:''} <button type="button" data-more-receipt="${i}">Delivery receipt</button></div>`).join('')
      :'<div class="empty">No delivered receipts yet — honest empty.</div>');
  if($('#live-receipts')) $('#live-receipts').querySelectorAll('[data-more-receipt]')
    .forEach(b=>b.onclick=()=>openReceipt(delivered[+b.dataset.moreReceipt],'queue'));
  if($('#live-gates')) $('#live-gates').innerHTML=`<h2>Launch gates — receipts only</h2>`
    +`<div class="table-wrap"><table class="scan-table"><thead><tr><th scope="col">Gate</th>
      <th scope="col">Requirement</th><th scope="col">Evidence</th></tr></thead><tbody>`
    +gt.map(g=>`<tr><td data-label="Gate"><span class="pill ${g.closed?'ok':'bad'}">${g.closed?'Closed ✓':'Open'}</span></td>
      <td data-label="Requirement"><strong>${esc(g.title)}</strong></td>
      <td data-label="Evidence">${g.closed?esc(g.evidence_receipt||'Receipt recorded'):'Closes only with written evidence receipt — code cannot manufacture it.'}</td></tr>`).join('')
    +'</tbody></table></div>';
}


/* ---------- Phase 27: delivery detail / receipt (spacious) ----------
   One post, every real delivery of it: pipeline_posts + queue_posts rows
   sharing the exact title are the deliveries (one row = one destination).
   Actions are Refresh + Copy all URLs ONLY. No delete, no post-now:
   publishing/deleting stay behind Harbert exact-text approval, so those
   controls are not rendered here at all. Nothing sends/posts/spends. */
/*PURE27*/
function deliveryBucket(status){
  const st=String(status||'').toLowerCase();
  if(st==='live'||st==='delivered') return 'success';
  if(st==='parked'||st==='failed'||st==='error') return 'failed';
  return 'pending'; // awaiting / approved / scheduled / drafted / queued
}
function deliveryStats(deliveries){
  const out={success:0,failed:0,pending:0,total:deliveries.length};
  deliveries.forEach(d=>out[deliveryBucket(d.status)]++);
  return out;
}
function deliveryError(d, now){
  if(d.error) return String(d.error);
  const b=deliveryBucket(d.status);
  if(b==='failed') return 'Held for review — not delivered';
  if(b==='success' && !d.permalink) return 'Delivered — permalink receipt missing';
  if(b==='pending' && d.scheduled_at && new Date(d.scheduled_at) < (now||new Date()))
    return 'Past scheduled time — no receipt yet';
  return '—';
}
function deliveryPlatform(channelId){
  const name=destinationName(channelId);
  const parts=name.split(' · ');
  return parts.length>1?parts[parts.length-1]:'Embassey';
}
function fmtDate(t){ return t?new Date(t).toLocaleString('en-NG',
  {timeZone:'Africa/Lagos',weekday:'short',day:'numeric',month:'short',
   hour:'numeric',minute:'2-digit'}):'No date'; }
/*/PURE27*/
function normalizeDelivery(row, source){
  return { id:row.id, source, channel_id:row.channel_id,
    platform:deliveryPlatform(row.channel_id), target:destinationName(row.channel_id),
    status:row.status||'awaiting',
    scheduled_at:row.target_at||row.scheduled_at||null,
    permalink:row.permalink||null, title:row.title||'' };
}
const bucketLabel={success:'Success',failed:'Failed',pending:'Pending / Processing'};
const bucketPill={success:'ok',failed:'bad',pending:'navy'};
function receiptHTML(post, deliveries, note){
  const st=deliveryStats(deliveries);
  const urls=deliveries.map(d=>d.permalink).filter(Boolean);
  const overall=st.failed&&!st.success&&!st.pending?'failed'
    :st.pending?'pending':'success';
  const date=post.target_at||post.scheduled_at||post.created_at;
  const rows=deliveries.map((d,i)=>{ const b=deliveryBucket(d.status); return `<tr>
      <td data-label="Platform"><strong>${esc(d.platform)}</strong></td>
      <td data-label="Target">${esc(d.target)}<small>${esc(d.channel_id||'')}</small></td>
      <td data-label="Status"><span class="pill ${bucketPill[b]}">${esc(bucketLabel[b])}</span><small>${esc(d.status)}</small></td>
      <td data-label="Scheduled">${d.scheduled_at?esc(fmtDate(d.scheduled_at))+' WAT':'—'}</td>
      <td data-label="URL">${d.permalink?`<a href="${esc(d.permalink)}" target="_blank" rel="noopener">Open permalink</a>
        <button type="button" class="receipt-copy" data-copy-url="${i}">Copy</button>`:'<span class="receipt-none">No URL yet</span>'}</td>
      <td data-label="Error">${esc(deliveryError(d))}</td>
      <td data-label="Action">${d.permalink?`<a class="receipt-open" href="${esc(d.permalink)}" target="_blank" rel="noopener">View receipt ↗</a>`:'<span class="receipt-none">Awaiting delivery</span>'}</td>
    </tr>`; }).join('');
  return `<section class="receipt" aria-label="Delivery receipt">
    <p class="context-bar"><span class="ctx-here">You are here: <strong>Delivery receipt</strong></span>
    <span>Proof for this one post</span><span class="ctx-next">Next: Copy all URLs, or Back</span></p>
    <div class="receipt-head">
      <button type="button" id="receipt-back" class="receipt-back">${toolIcon('back')}<span>Back</span></button>
      <div class="receipt-actions">
        <button type="button" id="receipt-refresh">Refresh</button>
        <button type="button" class="btn-primary" id="receipt-copy-all" ${urls.length?'':'disabled title="No permalink URLs yet"'}>Copy all URLs${urls.length?` (${urls.length})`:''}</button>
      </div>
    </div>
    <h1 class="receipt-title">${esc(post.title||'Delivery receipt')}</h1>
    <p class="receipt-meta">
      <span>ID ${esc(post.id??'—')}</span><span aria-hidden="true">·</span>
      <span>${date?esc(fmtDate(date))+' WAT':'Date not recorded'}</span><span aria-hidden="true">·</span>
      <span class="pill ${bucketPill[overall]}">${esc(bucketLabel[overall])}</span>
      <span>${st.total} deliver${st.total===1?'y':'ies'} · exact-approval gate · auto-send OFF</span>
    </p>
    ${note?`<p class="notice" role="status">${esc(note)}</p>`:''}
    <div class="receipt-stats" role="group" aria-label="Delivery summary">
      <div class="receipt-stat is-success"><strong>${st.success}</strong><span>Success</span></div>
      <div class="receipt-stat is-failed"><strong>${st.failed}</strong><span>Failed</span></div>
      <div class="receipt-stat is-pending"><strong>${st.pending}</strong><span>Pending / Processing</span></div>
    </div>
    <h2 class="receipt-h2">Deliveries</h2>
    ${deliveries.length?`<div class="table-wrap receipt-table-wrap"><table class="scan-table receipt-table">
      <thead><tr><th scope="col">Platform</th><th scope="col">Target</th><th scope="col">Status</th>
      <th scope="col">Scheduled</th><th scope="col">URL</th><th scope="col">Error</th><th scope="col">Action</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`
      :'<div class="empty">No deliveries recorded yet — honest empty. Approve exact text + visual first.</div>'}
    <details class="receipt-declutter"><summary>Declutter audit — max 3 primary actions (Phase 28 applied; remaining proposals not applied)</summary>
      <ul>
        <li><strong>Applied:</strong> post toolbar 6→Approve+Copy+More; More jump bar 8→2+More; Matrix/Inbox/Prompt filters and Drive folders 4–10→2+More (active filter named on More).</li>
        <li><strong>Already within budget:</strong> Approvals header (3), composer footer (3), chief cards (2), Matrix/Schedule rows (Preview+Receipt), receipt (Back/Refresh/Copy all), dock (3), trail (collapses). Bottom nav 5 doors = primary navigation, kept.</li>
        <li><strong>Proposals not applied:</strong> Approvals checklist behind one “Why”; engines grouped Run/Learn/Money; Today charts below the fold.</li>
      </ul><small>Proposals only — nothing changed without Harbert’s word.</small></details>
  </section>`;
}
async function openReceipt(post, source){
  closeSheet();
  const receiptTaps=journeyRecord('receipt');
  const backDoor=current;
  const draw=(deliveries,note)=>{
    view.innerHTML=receiptHTML(post,deliveries,note);
    document.title='Delivery receipt · Embassey Distribution OS';
    window.scrollTo(0,0);
    view.querySelector('h1')?.focus?.({preventScroll:true});
    $('#receipt-back').onclick=()=>render(backDoor,{force:true,focus:true});
    $('#receipt-refresh').onclick=()=>load();
    const copyAll=$('#receipt-copy-all');
    if(copyAll) copyAll.onclick=async()=>{
      const urls=deliveries.map(d=>d.permalink).filter(Boolean);
      try{ await navigator.clipboard.writeText(urls.join('\n'));
        toast(urls.length+' permalink URL(s) copied ✓');
      }catch{ toast('Copy blocked by browser — open a permalink and copy from the address bar','warn'); } };
    view.querySelectorAll('[data-copy-url]').forEach(b=>b.onclick=async()=>{
      const url=deliveries[+b.dataset.copyUrl]?.permalink; if(!url) return;
      try{ await navigator.clipboard.writeText(url); toast('Permalink copied ✓'); }
      catch{ toast('Copy blocked by browser','warn'); } });
  };
  const load=async()=>{
    view.innerHTML=`<section class="receipt">${skeleton(2)}</section>`;
    const title=encodeURIComponent(post.title||'');
    try{
      const [pipe,queue]=await Promise.all([
        sbFetch(`/rest/v1/pipeline_posts?title=eq.${title}&select=id,channel_id,title,status,target_at,permalink,created_at&order=id&limit=100`),
        sbFetch(`/rest/v1/queue_posts?title=eq.${title}&select=id,channel_id,title,status,scheduled_at,permalink,created_at&order=id&limit=100`).catch(()=>[])]);
      const deliveries=[...pipe.map(r=>normalizeDelivery(r,'pipeline')),
                        ...queue.map(r=>normalizeDelivery(r,'queue'))];
      draw(deliveries.length?deliveries:[normalizeDelivery(post,source||'pipeline')],
           deliveries.length?'':'Sibling lookup returned nothing — showing this row only.');
    }catch(e){
      draw([normalizeDelivery(post,source||'pipeline')],
           'Live sibling lookup failed ('+e.message+') — showing this row only, nothing invented.');
    }
  };
  await load();
}

/* ---------- sheets: focus trap, Escape, focus return ---------- */
let sheetReturnFocus=null;
function closeSheet(){ document.querySelectorAll('.sheet,.scrim').forEach(e=>e.remove());
  document.body.style.overflow='';
  if(sheetReturnFocus && document.contains(sheetReturnFocus)) sheetReturnFocus.focus?.(); }
function openSheetHTML(title, html, bind){
  // Prev/next replaces the sheet: keep the ORIGINAL return focus, not a
  // button inside the sheet being removed.
  if(!document.querySelector('.sheet')) sheetReturnFocus=document.activeElement;
  document.body.style.overflow='hidden';
  document.querySelectorAll('.sheet,.scrim').forEach(e=>e.remove());
  const scrim=document.createElement('div'); scrim.className='scrim';
  const sh=document.createElement('section'); sh.className='sheet';
  sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true'); sh.setAttribute('aria-label',title);
  sh.innerHTML=`<div class="bar"><strong>${esc(title)}</strong><button id="sh-close">Close ✕</button></div>${html}`;
  document.body.append(scrim,sh);
  scrim.onclick=closeSheet; sh.querySelector('#sh-close').onclick=closeSheet;
  sh.onkeydown=e=>{
    if(e.key==='Escape'){ e.stopPropagation(); closeSheet(); }
    if(e.key==='Tab'){ const f=[...sh.querySelectorAll('button,input,textarea,select,a[href]')]
        .filter(x=>!x.disabled&&x.offsetParent!==null);
      if(!f.length) return;
      const first=f[0], last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); } }
  };
  bind?.(sh);
  sh.querySelector('#sh-close').focus();
  return sh;
}
function openSheet(rows,i){
  const p=rows[i], words=(p.body||'').trim().split(/\s+/).filter(Boolean).length;
  const sh=openSheetHTML(`Post ${i+1} of ${rows.length}`, `
    <p><button id="sh-prev" ${i===0?'disabled':''}>← Previous</button>
    <button id="sh-next" ${i===rows.length-1?'disabled':''}>Next →</button></p>
    <h2>${esc(p.title)}</h2>
    <small>${esc(p.channel_id)} · ${esc(p.format||'post')} · ${esc(p.originator||'Source not recorded')} · ${words} words · exact text below</small>
    ${previewToggle()} ${flagPill(p)}
    ${postToolbar(p,'sheet')}
    ${destinationPreview(p)}
    ${publishSequenceHTML(p)}
    ${parseFbPackage(p.body)?`<p><button type="button" class="tool" id="sh-mock" title="Sandbox mock of the publish sequence — publishes nothing">${toolIcon('approve')}<span>Run mock publish sequence (sandbox)</span></button>
    <span id="sh-mock-out" aria-live="polite"></span></p>`:''}
    <p><small>Moses QA checklist: ${mosesChecklist(p).map(esc).join(' · ')}</small></p>
    ${p.permalink?`<p><a href="${esc(p.permalink)}" target="_blank" rel="noopener">Open permalink</a></p>`:''}
    <section class="row" id="sh-creative"><strong>Creative / media</strong><br>
    <small>Cleo brief: hook ≤6 words · real portrait · AI CHIEF PRIEST tag · ${esc(p.format||'post')} format. Moses QA ≥95, or your explicit words-only approval (picture/video before scheduling).</small><br>
    <label>Local file upload unavailable — Storage bucket is not configured <input id="sh-file" type="file" accept="image/*,video/*" disabled></label>
    <label>or hosted media link <input id="sh-link" type="url" placeholder="https://…"></label>
    <p><button id="sh-save-media">Save media note</button> <span id="sh-media-msg" aria-live="polite"></span></p>
    <div id="sh-media"></div></section>
    <button id="sh-copy">Copy exact text</button>
    <button id="sh-receipt">Delivery receipt</button> <span id="sh-msg" aria-live="polite"></span>`,
    sh=>{
      sh.querySelector('#sh-prev').onclick=()=>openSheet(rows,i-1);
      sh.querySelector('#sh-next').onclick=()=>openSheet(rows,i+1);
      sh.querySelector('#sh-copy').onclick=()=>copyExact(p,sh.querySelector('#sh-msg'));
      sh.querySelector('#sh-receipt').onclick=()=>openReceipt(p,'pipeline');
      const mockBtn=sh.querySelector('#sh-mock');
      if(mockBtn) mockBtn.onclick=async()=>{ const out=sh.querySelector('#sh-mock-out');
        const pkg=parseFbPackage(p.body); let seq=0;
        const api={postMain:async()=>({id:'mock-post',permalink:'mock://permalink (sandbox)'}),
          postComment:async()=>({id:'mock-comment-'+(++seq)}),
          pinComment:async()=>'mock pin ok (sandbox) — live: pin where Meta API allows, otherwise manual'};
        const r=await mockPublish(pkg,api);
        out.innerHTML='<span class="pill ok">Mock sequence PASS</span> <small>Order: '+esc(r.order.join(' → '))
          +' · permalink + CTA comment ID + '+r.threadCommentIds.length+' thread comment IDs recorded as receipt fields. Sandbox only — nothing published, sent or scheduled.</small>'; };
      sh.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{
        const tool=b.dataset.tool, msg=sh.querySelector('#sh-msg');
        if(tool==='copy') copyExact(p,msg);
        else if(tool==='attach'){ sh.querySelector('#sh-creative')
          ?.scrollIntoView({behavior:'smooth',block:'center'});
          sh.querySelector('#sh-file')?.focus(); }
        else if(tool==='creative'){ sh.querySelector('.fb-media')
          ?.scrollIntoView({behavior:'smooth',block:'center'}); }
        else if(tool==='waiver'){ if(p.media_id){ toast('Media already attached — no waiver needed'); return; }
          state.waivers.has(p.id)?state.waivers.delete(p.id):state.waivers.add(p.id);
          const on=state.waivers.has(p.id)||p.media_waiver;
          b.setAttribute('aria-pressed',!!on);
          b.querySelector('span').textContent=on?'Words-only ✓':'Words only';
          toast(on?'Words-only ticked — picture/video must follow before scheduling':'Words-only tick removed'); }
        else if(tool==='approve'){ if(p.status&&p.status!=='awaiting'){
            toast('Already '+p.status+' — nothing to add to the approval batch'); return; }
          if(!state.selected.has(p.id)&&state.selected.size>=25){
            toast('Batch cap is 25 — review these first','warn'); return; }
          state.selected.add(p.id);
          toast('Added to approval batch ('+state.selected.size+'/25) — exact-text review in Approvals; nothing approved yet'); }
        else if(tool==='hold') closeSheet();
      });
      const mf=sh.querySelector('#sh-file');
      mf.onchange=()=>{ const f=mf.files[0]; if(!f)return;
        sh.querySelector('#sh-media').innerHTML=f.size>25*1024*1024
          ?'<span class="pill bad">Over 25MB — compress or use hosted link</span>'
          :(f.type.startsWith('image/')?`<img alt="Attached creative preview" style="max-width:100%;border-radius:12px" src="${URL.createObjectURL(f)}">`:'')
           +`<small>${esc(f.name)} · ${(f.size/1048576).toFixed(1)}MB</small>`; };
      sh.querySelector('#sh-save-media').onclick=async()=>{
        const msg=sh.querySelector('#sh-media-msg'), link=sh.querySelector('#sh-link').value.trim(),
              f=mf.files[0];
        if(!link){ msg.textContent='Local file upload is disabled until authenticated Supabase Storage is configured. Paste an HTTPS hosted media link.'; return; }
        if(link && !/^https:\/\//.test(link)){ msg.textContent='Hosted link must start with https://'; return; }
        const kind=/reel/i.test(p.format||'')?'reel_cover':/thumb/i.test(p.format||'')?'thumbnail':'poster';
        try{ const [asset]=await sbFetch('/rest/v1/media_assets',{method:'POST',
            headers:{Prefer:'return=representation'},
            body:JSON.stringify({kind,storage_path:link,
              hook:(p.title||'').split(/\s+/).slice(0,6).join(' ')})});
          await sbFetch('/rest/v1/pipeline_posts?id=eq.'+p.id,{method:'PATCH',
            headers:{Prefer:'return=minimal'},body:JSON.stringify({media_id:asset.id})});
          msg.innerHTML='<span class="pill ok">Media saved ✓ QA pending (Moses ≥95 or waiver)</span>';
          toast('Media saved');
        }catch(e){ msg.innerHTML='<span class="pill bad">Save failed: '+esc(e.message)+'</span>'; } };
    });
  sh.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'&&i>0&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)) openSheet(rows,i-1);
    if(e.key==='ArrowRight'&&i<rows.length-1&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)) openSheet(rows,i+1);
  });
}


/* ---------- Phase 17: Create Post destination picker (29 Dec 2026) ----------
   Create Post opens ONE accordion, 8 platform groups (Phase 26 unified
   strategy added TikTok/X/Telegram/WhatsApp + Academic Press/personal), ONE open at
   a time: opening or selecting in one closes the others. Facebook keeps
   the identical Phase 16 fbPreview; Google + Website get their own
   platform-faithful templates. Every template outputs to Approvals
   (exact-text + exact-visual, batch 25, auto-send OFF, dedupe, never
   re-import, Month 1 no selling). Nothing publishes/sends/schedules.
   Google: all 4 listings in ONE category, never split verified/unverified.
   Energy website is Lovable, never Netlify; Netlify route is honestly
   blocked (wrong account). Drive media: 9 shared folders only. */
/*PURE17*/
const CREATE_LIMITS={facebook:{hard:63206,fold:477,label:'Facebook post limit 63,206 characters'},
  google:{hard:1500,softMin:150,softMax:300,label:'Google post limit 1,500 characters'},
  youtubeTitle:{hard:100,label:'YouTube title limit 100 characters'},
  youtubeDesc:{hard:5000,label:'YouTube description limit 5,000 characters'},
  seoTitle:{soft:60,label:'SEO title ~60 characters'},
  metaDesc:{soft:155,label:'Meta description ~155 characters'},
  tiktok:{hard:2200,label:'TikTok caption limit 2,200 characters'},
  x:{hard:280,label:'X post limit 280 characters'},
  telegram:{hard:4096,label:'Telegram message limit 4,096 characters'},
  whatsapp:{soft:1024,label:'WhatsApp Channel guide ~1,024 characters'}};
const CREATE_GROUPS=[
 {id:'facebook',label:'Facebook Pages',note:'7 Pages + Academic Press to create + personal manual · Academy first',destinations:[
  {id:'fb-academy',name:'Embassey Digital and Tech Academy',sub:'@Embasseydigital',badge:'Academy first',match:['academy']},
  {id:'fb-services',name:'Embassey Digital and Tech Services',sub:'Facebook Page',match:['services','tech-services']},
  {id:'fb-nerdc-lesson-planner',name:'DLPilot by Embassey',sub:'Facebook Page',match:['nerdc','lesson','dlpilot']},
  {id:'fb-vibe-coding-academy',name:'AI Vibe Coding Academy',sub:'Facebook Page',match:['vibe']},
  {id:'fb-dlcd-hub',name:'Digital Literacy and Career Development Hub',sub:'Facebook Page',match:['dlcd','digital-literacy','career']},
  {id:'fb-energy',name:'Embassey Energy',sub:'Facebook Page',match:['energy']},
  {id:'fb-vibes-studio',name:'Vibes Studio',sub:'Facebook Page',match:['vibes','studio']},
  {id:'fb-academic-press',name:'Embassey Academic Press',sub:'Page to create — draft/approval only, publish gated',badge:'Page to create · gated',gated:'Academic Press Page not created yet — draft/approval only, publish gated until Harbert creates/assigns the Page.',match:['academic-press','press']},
  {id:'fb-personal-profile',name:'AI CHIEF PRIEST — personal profile',sub:'Manual only — draft-paste, no personal login/automation',badge:'Manual · gated',gated:'Personal profile is manual only — approved exact text is pasted by Harbert; no login, no automation, no auto-send.',match:['personal-profile','personal']} ]},
 {id:'google',label:'Google Business Pages',note:'4 listings · one category',destinations:[
  {id:'gbp-academy',name:'EMBASSEY DIGITAL AND TECH ACADEMY',sub:'Verified · 5.0 ★ · 8 reviews',badge:'Verified',verified:true,stars:'5.0',reviews:8,match:['gbp-academy','google-academy']},
  {id:'gbp-energy',name:'EMBASSEY ENERGY',sub:'Verified · 5.0 ★ · 2 reviews',badge:'Verified',verified:true,stars:'5.0',reviews:2,match:['gbp-energy','google-energy']},
  {id:'gbp-services',name:'EMBASSEY DIGITAL AND TECH SERVICES',sub:'Unverified · publish gated — draft/approval only',badge:'Unverified · gated',verified:false,match:['gbp-services','google-services']},
  {id:'gbp-synergy',name:'EMBASSEY SYNERGY',sub:'Unverified · publish gated — draft/approval only',badge:'Unverified · gated',verified:false,match:['gbp-synergy','google-synergy','synergy']} ]},
 {id:'website',label:'Websites',note:'All projects inside Website',destinations:[
  {id:'web-dlpilot',name:'DLPilot by Embassey',sub:'Vercel · ready · preview-first',badge:'Vercel ready',route:'vercel',url:'https://nerdc-lesson-planner.vercel.app',match:['web-dlpilot','dlpilot-web']},
  {id:'web-apply-portal',name:'Embassey Apply Portal',sub:'Vercel · ready · preview-first',badge:'Vercel ready',route:'vercel',url:'https://embassey-apply-portal.vercel.app',match:['apply']},
  {id:'web-instant-id',name:'Instant-ID by Embassey',sub:'Vercel · ready · preview-first',badge:'Vercel ready',route:'vercel',url:'https://instant-id-embassey.vercel.app',match:['instant']},
  {id:'web-academy-lms',name:'Embassey Academy LMS',sub:'Vercel · preview (SSO) · preview-first',badge:'Vercel ready',route:'vercel',match:['lms']},
  {id:'web-energy-lovable',name:'Embassey Energy website',sub:'Lovable · embasseyenergy.lovable.app',badge:'Lovable',route:'lovable',url:'https://embasseyenergy.lovable.app/',match:['web-energy','energy-web']},
  {id:'web-academy-services-netlify',name:'Academy / Services website',sub:'Netlify · embasseydigital.netlify.app · blocked — wrong account',badge:'Netlify blocked',route:'netlify-blocked',url:'https://embasseydigital.netlify.app',match:['netlify']} ]},
 {id:'youtube',label:'YouTube',note:'1 channel · AI CHIEF PRIEST TV · OAuth connected · PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)',destinations:[
  {id:'yt-aichiefpriesttv',name:'AI CHIEF PRIEST TV',sub:'@AIChiefPriestTV · youtube.com/@AIChiefPriestTV · OAuth connected · Analytics 28d: 3 views · 6 min · 2:01 avg · 0 gained/lost (verified 29 Dec 2026) · Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.',badge:'Private test · public gated',route:'youtube-api-gated',url:'https://www.youtube.com/@AIChiefPriestTV',match:['aichiefpriesttv','youtube','yt-']} ]},
 {id:'tiktok',label:'TikTok',note:'2 accounts · draft/approval only, manual upload',destinations:[
  {id:'tt-embassydigital',name:'Embassey Digital (TikTok)',sub:'@Embassydigital · draft/approval only — manual upload, no automation',badge:'Manual · gated',gated:'TikTok upload is manual — approval drafts the package only; no unofficial automation.',match:['tt-embassydigital','tiktok-embassey']},
  {id:'tt-aichiefpriest001',name:'AI CHIEF PRIEST (TikTok)',sub:'@aichiefpriest001 · draft/approval only — manual upload, no automation',badge:'Manual · gated',gated:'TikTok upload is manual — approval drafts the package only; no unofficial automation.',match:['aichiefpriest001']} ]},
 {id:'x',label:'X',note:'1 account · draft/approval only, manual post',destinations:[
  {id:'x-aichiefpriest',name:'AI CHIEF PRIEST (X)',sub:'@aichiefpriest · draft/approval only — manual post, no auto-reply bots',badge:'Manual · gated',gated:'X posting is manual — no keyword auto-replies or AI reply bots without prior written X approval.',match:['x-aichiefpriest','x-chief']} ]},
 {id:'telegram',label:'Telegram',note:'AI Insights channel · draft-paste only',destinations:[
  {id:'tg-ai-insights',name:'AI Insights (Telegram)',sub:'t.me/officialaiinsights · draft/approval only — manual paste',badge:'Manual · gated',gated:'Telegram is draft-paste only — approval sends nothing; Harbert pastes the exact approved text.',match:['tg-ai-insights','telegram-insights']} ]},
 {id:'whatsapp',label:'WhatsApp Channels',note:'2 channels · draft-paste only, opt-in, no bulk automation',destinations:[
  {id:'wa-channel',name:'Embassey WhatsApp Channel',sub:'whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x · draft-paste only',badge:'Manual · gated',gated:'WhatsApp Channel is draft-paste only — opt-in audience, no bulk/unofficial automation, approval sends nothing.',match:['wa-channel','whatsapp-channel']},
  {id:'wa-ai-insights',name:'AI Insights (WhatsApp)',sub:'whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o · draft-paste only',badge:'Manual · gated',gated:'WhatsApp Channel is draft-paste only — opt-in audience, no bulk/unofficial automation, approval sends nothing.',match:['wa-ai-insights','whatsapp-insights']} ]}];
/* Accordion invariant: result is the tapped group or null — never two. */
function accordionNext(openId,tappedId){ return openId===tappedId?null:tappedId; }
function accordionSelect(openId,groupId){ return groupId; } /* selecting closes every other group */
function charStatus(kind,len){
  const L=CREATE_LIMITS[kind]; if(!L) return {state:'ok',over:false,msg:len+' characters'};
  if(L.hard&&len>L.hard) return {state:'over',over:true,
    msg:len.toLocaleString()+' / '+L.hard.toLocaleString()+' — over the '+L.label.split(' limit')[0]+' limit by '+(len-L.hard).toLocaleString()+'. Shorten it: Save to Approvals is blocked.'};
  if(kind==='facebook') return len>L.fold
    ? {state:'warn',over:false,msg:len.toLocaleString()+' / 63,206 · past ~477 Facebook folds behind “See more” — hook must land in the first lines.'}
    : {state:'ok',over:false,msg:len.toLocaleString()+' / 63,206 · inside the ~477 “See more” fold — whole post visible.'};
  if(kind==='google') return len>L.softMax
    ? {state:'warn',over:false,msg:len.toLocaleString()+' / 1,500 · over the recommended 150–300 — Google truncates in Search/Maps; front-load the value.'}
    : len>0&&len<L.softMin
    ? {state:'warn',over:false,msg:len.toLocaleString()+' / 1,500 · under the recommended 150–300 — add the who, what and next step.'}
    : {state:'ok',over:false,msg:len.toLocaleString()+' / 1,500 · inside the recommended 150–300.'};
  if(kind==='youtubeTitle') return {state:'ok',over:false,
    msg:len.toLocaleString()+' / 100 · YouTube title inside the hard limit — hook + keyword up front.'};
  if(kind==='youtubeDesc') return {state:'ok',over:false,
    msg:len.toLocaleString()+' / 5,000 · YouTube description inside the hard limit — value + chapters + links up front.'};
  if(L.hard) return {state:'ok',over:false,
    msg:len.toLocaleString()+' / '+L.hard.toLocaleString()+' · inside the '+L.label.split(' limit')[0]+' limit — pain first, one CTA.'};
  return len>L.soft
    ? {state:'warn',over:false,msg:len+' / ~'+L.soft+' · over the guide — front-load pain + need.'}
    : {state:'ok',over:false,msg:len+' / ~'+L.soft+' · inside the guide.'};
}
function slugify(t){ return String(t||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')
  .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)||'embassey-article'; }
/* Generation-side template enforcement (Harbert 29 Dec 02:27): the platform
   template rules travel WITH the brief before generation — Mailbox
   envelopes, Maya/Jules/Cleo/Moses chain, LLM adapters, Prompt Library
   briefs, Feed In, Latest AI News + Viral Winners drafts. Same format
   generating as previewing. Over-limit/wrong-format parks for trim with a
   plain reason — never silently truncated, exact text preserved. */

/* Phase 26 UNIFIED CONTENT STRATEGY — one registry every destination
   inherits (Academy, Services, Vibes, Energy, Academic Press, DLCD,
   DLPilot, Vibe Coding, personal profile, YouTube, Google Business,
   Website, TikTok, X, Telegram, WhatsApp). Only division topic/audience/
   pain bank differs; mechanics, visual system and gates never do. */
const UNIFIED_CONTENT_STRATEGY=
 'UNIFIED EMBASSEY CONTENT STRATEGY (every division/page/platform, no exceptions): '
 +'STORYTELLING FROM PAIN: story hook (real moment — person, place, time) -> customer/client pain point named in their own words -> communicate the NEED (what it costs them if nothing changes) -> solution/step -> exact proof -> practice/one CTA. No generic announcements, no filler ("fast-paced world", "unlock your potential", "game-changer") — AI CHIEF Approver PARKS generic/no-pain/no-story content before Approvals. '
 +'WINNERS STYLE mechanics only (33 winners studied 29 Dec 2026), original Embassey words/proof: hook first line/3 seconds, contrarian truth or number/proof or everyday Oshodi moment; simple English, direct-you transformation; one idea repurposed per destination template (never identical clones across Pages/platforms); series episode named/numbered, same cover system; never copy winners/mentor words, assets, claims or likeness; mentor depth silent, never name/tag publicly without Harbert confirmation. '
 +'VISUAL STORYTELLING: neon Embassey colours (division neon on navy, petal accents); image relevance to the exact topic/context/bone of contention; correct aspect/format per platform from generation; alignment + safe area, NO cut faces/heads/text, focal subject centred, preview crop check contain at true aspect (never cover-crop/stretch); hook \u22646 words; real Harbert portrait (clean-shaven likeness); emblem badge-seated never bare/raw; FOOTER TAG REQUIRED on every design: AI CHIEF cropped-headshot tag, footer right, neon ring — missing hard-parks. Generic stock/abstract-only/reused/mismatched creative hard-parks. Best Drive picture per post from 9 authorised folders, no repeat hero. '
 +'PROOF-FLOW LAYER (flowing, never a brag list): weave Harbert own story/history -> solution -> value -> authority/expertise -> achievements/milestones into the pain story at the proof beat — one exact receipt per item, real proof only, exact titles, never invented: e.g. 15+ years educational consulting (owner-supplied lead), OND Marine Engineering Yaba College of Technology 2017, Computer Science Education FCET Akoka 300-level (NO BSc claim), LEAP Africa YDoS 2025 Top 5 West African Innovator + $300 Micro Action Grant, 44-credential SkillStack by exact title (Trainer Skills Assessment — NEVER Google/Microsoft Certified Trainer), DLCD 300 attendance instances across two 2025 editions (not unique people), DLPilot 4,710 scheme topics + real \u20a6300 payment proof, Google Academy 5.0/8 reviews + Energy 5.0/2. Certificate/registration numbers never published. Authority before selling; proof earns the CTA. '+'MINDSET SHIFT: every item transforms one mindset/perspective on technology/AI adoption for that division audience (fear -> tool, consumer -> builder, manual -> system, hidden -> visible value) — Winners mechanics clarity/engagement: one idea, plain words, direct-you, question or practice that makes them reply/save/share. '+'MONTH-1 ALGORITHM-TRAINING MODE (Harbert vision): Month 1 NO marketing, NO selling, NO ads, NO product pitches/prices/buy CTAs — educate, inspire, open possibilities, establish authority/expertise/milestones through pain-story + proof-flow. Purpose: train the Facebook/YouTube (and every platform) algorithm to understand the business BEFORE products/ads, so Month 2-3 offers/ads convert optimally: consistent niche pillars + keywords + audience per Page/channel, named series, same cover system, steady rhythm, retention-first hooks, saves/shares/quality-comments signals, profile/category coherence, one clear topic per item — never random topics, never identical clones. Capture only (follow/subscribe/WhatsApp Channel/AI Insights/keyword). Approver PARKS selling/ads copy in Month 1. '+'LEARNING LEDGER (long-term agent training): every shadow decision (twin lane/score/defects vs Harbert approve/hold) and every performance receipt (reach/watch/saves/shares/comments/leads — receipts only, never invented) is logged per destination/format/pillar; the ledger compounds into an agent/model that runs social/content/production/PR more optimal, productive and precise than human managers/EA/C-level VA — measured by shadow accuracy + performance feedback, shadow mode until Harbert lifts gates, never auto-publish/timeout. '+'GATES: platform template + limits from generation (same format generating as previewing); over-limit parks for trim, never truncated; Moses QA \u226595 attaches media, below parks; AI CHIEF Approver Safe/Review/Park pre-approval gate (money/claims/mentor never Safe; generic/no-pain/no-story/wrong-aspect/cut/missing-footer Park); exact-text + exact-visual approval, batch 25, auto-send OFF, Month 1 no selling; nothing publishes/schedules/sends/spends from generation or approval.';
/* Per-division pain-point banks: story material + need communication.
   Pick ONE pain per item; open inside the moment, never list the bank. */
const DIVISION_PAIN_BANKS={
 academy:{division:'Embassey Digital & Tech Academy',audience:'learners, parents, job-seekers in Lagos',
  pains:['certificate in hand but no skill employers pay for','phone full of saved tutorials, nothing built','fear AI has left them behind while mates post wins','course money wasted before on theory with no practice','data finished watching videos that taught nothing usable'],
  need:'a practical skill with proof of work before the next job/admission window closes'},
 services:{division:'Embassey Digital & Technology Services',audience:'SME owners and busy professionals',
  pains:['customers ask on WhatsApp at midnight and replies come next day — sale lost','records inside one staff member head, chaos when they travel','paying for tools nobody in the office actually uses','website/Facebook page exists but brings no enquiries','manual follow-up forgotten, repeat buyers quietly leave'],
  need:'one working system that answers, records and follows up while they run the business'},
 vibes:{division:'Embassey Media & Vibes Studio',audience:'creators, brands, event owners',
  pains:['good product, dull video nobody watches past 3 seconds','posting daily with zero enquiries to show for it','phone video dark/shaky beside competitors polished reels','event day captured but nothing postable after'],
  need:'content that stops the scroll and turns viewers into enquiries'},
 energy:{division:'Embassey Renewable Energy & Solar Systems',audience:'households and businesses facing blackout',
  pains:['NEPA takes light mid-work, generator fuel eating the profit','freezer defrosting, food and stock spoiling overnight','children reading with phone torch during exam term','inverter bought wrong size, battery dead before morning'],
  need:'right-sized power that carries the night without fuel wahala'},
 press:{division:'Embassey Academic Press',audience:'authors, teachers, schools',
  pains:['manuscript finished years ago, still inside a drawer','school notes photocopied until diagrams unreadable','author paid a printer who vanished with the files','textbook content outdated against the current scheme'],
  need:'a finished, scheme-true book learners can actually read and schools can adopt'},
 dlcd:{division:'Digital Literacy and Career Development Hub (DLCD)',audience:'students and schools',
  pains:['student can scroll TikTok all day but cannot type a CV','school has computers locked away, no one to teach with them','exam registration missed because nobody could use the portal','graduate with phone skills only, office work feels foreign'],
  need:'real digital literacy that opens school, exam and career doors'},
 dlpilot:{division:'DLPilot by Embassey',audience:'Nigerian classroom teachers',
  pains:['Sunday night writing lesson notes while family sleeps','HOD returns the note: objective not observable, evaluation mismatch','large class, marking pile, no time to plan properly','scheme topic unclear, teaching from an old textbook'],
  need:'a scheme-true detailed lesson plan finished in minutes, not Sunday night'},
 vibe:{division:'AI Vibe Coding Academy',audience:'builders and aspiring app makers',
  pains:['prompt copied, app broke, no idea why','ten tutorials watched, nothing deployed to show anyone','idea in head for months, fear of code blocking the start','AI built it fast but they cannot maintain or explain it'],
  need:'build fast AND understand deep enough to maintain what they ship'},
 personal:{division:'AI CHIEF PRIEST — personal authority',audience:'followers, peers, future clients/partners',
  pains:['expertise plenty but visibility zero — hidden value pays nothing','watching less-skilled people win rooms they should be in','years of work scattered, no proof story anyone can verify'],
  need:'visible authority backed by receipts: AI does not pay you; value does'}};
function painBankFor(destId,platform){
  const id=String(destId||'').toLowerCase();
  if(/academic-press|press/.test(id)) return DIVISION_PAIN_BANKS.press;
  if(/personal|aichiefpriest001|x-aichiefpriest/.test(id)) return DIVISION_PAIN_BANKS.personal;
  if(/nerdc|dlpilot/.test(id)) return DIVISION_PAIN_BANKS.dlpilot;
  if(/vibe-coding/.test(id)) return DIVISION_PAIN_BANKS.vibe;
  if(/dlcd/.test(id)) return DIVISION_PAIN_BANKS.dlcd;
  if(/vibes|studio/.test(id)) return DIVISION_PAIN_BANKS.vibes;
  if(/energy/.test(id)) return DIVISION_PAIN_BANKS.energy;
  if(/services|synergy|instant-id|apply/.test(id)) return DIVISION_PAIN_BANKS.services;
  if(/academy|lms/.test(id)) return DIVISION_PAIN_BANKS.academy;
  /* Platform variants inherit the personal-authority bank unless a
     division destination names its own: YouTube/Google/Website/TikTok/
     X/Telegram/WhatsApp tell the same pain story in platform format. */
  return DIVISION_PAIN_BANKS.personal;
}
const DIVISION_PROOF_FLOW={
 academy:{proof:'15+ years educational consulting/guidance (owner-supplied); DLCD 300 attendance instances 2025; Google Academy 5.0/8 reviews; 44-credential SkillStack exact titles',mindset:'from collecting certificates/tutorials to building proof-of-work employers can see'},
 services:{proof:'Embassey Group five divisions run on these systems (Distribution OS, Agent Mailbox, Bachs catalogue 8 live products); CAC Nov 2023 / SMEDAN Jul 2026 (numbers never published)',mindset:'from manual hustle and memory-based records to one system that answers, records, follows up'},
 vibes:{proof:'Embassey Media & Vibes Studio inside the five-division Group; AI CHIEF PRIEST TV live channel with private test uploaded (public gated)',mindset:'from posting for posting sake to content engineered to stop scroll and bank enquiries'},
 energy:{proof:'Embassey Renewable Energy & Solar Systems; Google Energy 5.0/2 reviews; verified listing at 133 Oshodi Road',mindset:'from generator-fuel survival to right-sized solar planned around real load'},
 press:{proof:'Embassey Academic Press division; Academic Press books work with Dr Godwin E. Anyasodor (Chief Lecturer, FCET Akoka)',mindset:'from manuscript-in-drawer to scheme-true published book schools can adopt'},
 dlcd:{proof:'DLCD 2025: Evolve Camp Edition 140 students (seven District VI schools) + Oshodi Edition 160 attendance records = 300 attendance instances, never unique-people inflated; LEAP Africa YDoS 2025 Top 5 + $300 grant',mindset:'from phone-scrolling consumption to digital literacy that opens exam/career doors'},
 dlpilot:{proof:'DLPilot: 4,710 embedded NERDC scheme week topics JSS1-SSS3, exact DLP Parts A/B/C, real diagrams only, real \u20a6300 payment proof 23 Dec 2026; testimonials Dr Anyasodor + Mrs Stevina Elozonachi only',mindset:'from Sunday-night note suffering to scheme-true plan in minutes — technology serving the teacher'},
 vibe:{proof:'AI Vibe Coding Academy under Embassey; builder proof from live products (DLPilot, Apply Portal, Instant-ID, Distribution OS)',mindset:'from copying prompts to building fast AND understanding deep enough to maintain'},
 personal:{proof:'AI CHIEF PRIEST: OND Marine Engineering 2017, FCET Akoka Computer Science Education 300-level (no BSc claim), LEAP Africa YDoS 2025 Top 5 West African Innovator, 44-credential SkillStack exact titles, five-division Embassey Group founder — from Oshodi to the world; AI does not pay you, value does',mindset:'from hidden expertise to visible authority with receipts'}};
function proofFlowFor(destId,platform){
  const b=painBankFor(destId,platform);
  const key=Object.keys(DIVISION_PAIN_BANKS).find(k=>DIVISION_PAIN_BANKS[k]===b)||'personal';
  return DIVISION_PROOF_FLOW[key];
}
function divisionStrategyText(destId,platform){
  const b=painBankFor(destId,platform), pf=proofFlowFor(destId,platform);
  return 'DIVISION PAIN BANK ('+b.division+' — audience: '+b.audience+'): pick ONE pain and open inside its moment: '
    +b.pains.map(x=>'"'+x+'"').join(' · ')
    +'. Communicate the need: '+b.need+'. Structure: story hook -> pain -> need -> solution -> exact proof -> practice/one CTA. '
    +'PROOF FLOW (one exact receipt woven in, real proof only, exact titles, no invented): '+pf.proof+'. '
    +'MINDSET SHIFT for this audience: '+pf.mindset+'. '
    +'Platform variant: same story, this destination template/limits/aspect only — never an identical clone of another platform version.';
}

function platformOf(channelId){
  const c=String(channelId||'').toLowerCase();
  if(/^(fb|facebook)[-_]/.test(c)) return 'facebook';
  if(/^(gbp|google)[-_]/.test(c)) return 'google';
  if(/^(web|website)[-_]/.test(c)) return 'website';
  if(/^(yt|youtube)[-_]/.test(c)) return 'youtube';
  if(/^(tt|tiktok)[-_]/.test(c)) return 'tiktok';
  if(/^x[-_]/.test(c)) return 'x';
  if(/^(tg|telegram)[-_]/.test(c)) return 'telegram';
  if(/^(wa|whatsapp)[-_]/.test(c)) return 'whatsapp';
  return null;
}
function destinationOf(channelId){
  const c=String(channelId||'').toLowerCase(), plat=platformOf(c);
  if(!plat) return null;
  const g=CREATE_GROUPS.find(x=>x.id===plat);
  return g.destinations.find(d=>d.id===c)
    ||g.destinations.find(d=>d.match.some(m=>c.includes(m)))||null;
}
function templateRules(platform,destName,destId){
  const head='DESTINATION FIRST: generate for '+(destName||platform)+' ('+platform+') only. '
    +'Same format generating as previewing. Chain: Maya (brief) -> Jules (draft) -> Cleo (creative) -> Moses (QA incl. platform-format compliance) -> AI CHIEF Approver Safe/Review/Park. '
    +'LLM adapters must return inside the limit; over-limit parks for trim with a plain reason — NEVER silently truncate. '
    +UNIFIED_CONTENT_STRATEGY+' '+divisionStrategyText(destId,platform)+' '
    +'ACCOMPANYING IMAGE WITH EVERY ITEM (evidence: posts without images did not get desired attention): creative director (Agent IDAN / Cleo lead) + graphic designer (Cleo/Theo/Nina by format) produce the stored image prompt together; image generated alongside into Approvals for exact-visual approval. '
    +'Media spec per platform: Facebook poster/carousel 4:5, link 1.91:1, reel 9:16; Google photo 4:3; website hero 16:9; YouTube thumbnail 16:9, Shorts 9:16; TikTok cover 9:16; X image/video 16:9; Telegram image 16:9; WhatsApp Channel poster 4:5 (status/video 9:16). Stored image prompt, hook \u22646 words, footer AI CHIEF cropped-headshot tag required on every design (footer right, neon ring; missing hard-parks), topic-connected emotional visual, division colour, emblem badge-seated (never bare/raw), alt text, AI-label default ON for realistic AI media. '
    +'Zero-budget route: deterministic template render and/or free image generation where available, honestly labelled template-rendered vs AI-generated, never fake. Moses QA \u226595 attaches; below parks with reason. Media gate: no approval-ready without QA-passed image except Harbert explicit words-only waiver.';
  if(platform==='facebook') return head+' FACEBOOK TEMPLATE: Page post, FB font approximation (system/Segoe), '
    +'hard limit 63,206 characters; hook + value inside the first ~477 characters before the “See more” fold; '
    +'media 4:5 portrait (1.91:1 link, 1:1 thumbnail, 9:16 reel); hashtags/links styled in preview. '
    +'FORMAT TAG REQUIRED on every item: thread / long-authority / single-image-hook / carousel / reel-20s (reel \u226420s) / question, following the per-Page weekly format-mix rotation. '
    +'THREAD FORMAT: main hook post + numbered comments 1/N..N/N (5-10 comments), generated and approved as ONE exact-text package (counts as one batch-25 item); preview = main post, pinned first-comment CTA, then comments numbered below. '
    +'FIRST-COMMENT CTA REQUIRED on every Facebook package, attached at generation, rotation by Page/phase. Month 1 NO selling: follow the Page; WhatsApp Channel whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x; AI Insights Telegram t.me/officialaiinsights + WhatsApp whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o; or keyword comment (AI/DLPILOT/ID/SOLAR/APPLY/VIDEO) into the keyword funnel/CRM. Month 2-3 offer CTAs are phase-gated at locked prices only, never active in Month 1. '
    +((destId==='fb-academic-press')?'ACADEMIC PRESS GATE: Page to create — draft/approval only, publish gated until the Page exists and is assigned. ':'')+((destId==='fb-personal-profile')?'PERSONAL PROFILE GATE: manual only — approved exact text pasted by Harbert, no personal login, no automation, no auto-send. ':'')+'PUBLISH SEQUENCE (spec): main post first, then first-comment CTA, then thread comments in order via the Publisher route, immediately after the main post is live \u2014 comments cannot be pre-scheduled; exact-approval gated, auto-send OFF; permalink + comment ID receipts recorded. No free training promises.';
  if(platform==='google') return head+' GOOGLE TEMPLATE: Google Business post, Roboto approximation, '
    +'HARD CAP 1,500 characters, recommended 150–300; photo 4:3; CTA button one of Learn more/Call/Book/Order/Sign up '
    +'(https link required except Call); optional Event/Offer dates; unverified listing = draft/approval only, publish gated. '
    +'All 4 listings stay in ONE Google category.';
  if(platform==='website') return head+' WEBSITE TEMPLATE: article with hero 16:9, headline, byline/date, body, '
    +'auto slug, SEO title ~60 characters, meta description ~155, AEO quick-answer block, GEO entity facts '
    +'(named who/where/what, no invented proof), internal links + UTM; preview-first, separate publish word; '
    +'Netlify Academy/Services route blocked (wrong account), Energy is Lovable never Netlify.';
  if(platform==='youtube') return head+' YOUTUBE TEMPLATE (AI CHIEF PRIEST TV @AIChiefPriestTV, https://www.youtube.com/@AIChiefPriestTV): '
    +'produce a YouTube PACKAGE alongside the other platform packages for every campaign. LONG VIDEO: title HARD LIMIT 100 characters (hook + keyword up front), '
    +'description HARD LIMIT 5,000 characters (value first, chapters with timestamps 00:00.., links, credits), tags (comma-separated, relevant only, no tag stuffing), '
    +'thumbnail 16:9 with AI CHIEF PRIEST tag + stored image prompt (hook \u22646 words, real portrait, topic-connected, emblem badge-seated), '
    +'pinned comment CTA that banks traffic (subscribe + WhatsApp Channel whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x / AI Insights t.me/officialaiinsights + whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o; Month 1 NO selling). '
    +'SHORTS: vertical 9:16, \u22643 minutes (180 seconds), title \u2264100, description \u22645,000, cover 9:16 with stored image prompt, pinned comment CTA as above. '
    +'AI-USE DISCLOSURE DECLARATION REQUIRED in every package: declare realistic AI (photorealistic AI person/voice/scene) for the YouTube altered-content disclosure, or state no realistic AI; cloned own voice disclosed. '
    +'COMPLIANCE: originality + inauthentic-content rules — original or meaningfully transformed only, no reused/repetitious mass-produced content, no reused viral words/visuals/music/likeness; '
    +'NO income guarantee / get-rich-quick claims; exact credential titles; provable figures only. '
    +'UPLOAD HONEST GATE: YouTube OAuth connected, stats verified 29 Dec 2026 (Analytics 28d: 3 views, 6 min, 2:01 avg, 0 gained/lost; Data API returned 0/0/0, discrepancy noted). Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. New packages draft/package only; generation uploads/publishes/schedules/spends nothing; '
    +'package approves in Approvals as ONE exact-text + exact-visual batch-25 item, auto-send OFF. Subscriber count is unverified (not shown) — never guess it.';
  if(platform==='tiktok') return head+' TIKTOK TEMPLATE: vertical video 9:16, hook spoken + on-screen in first 3 seconds (story moment first, pain named by second 5), caption HARD LIMIT 2,200 characters (pain -> need -> solution -> one CTA, hashtags relevant only), cover 9:16 with hook \u22646 words + AI CHIEF cropped-headshot footer tag; realistic AI person/voice/scene labelled in-app; commercial content disclosed; original sound/words only, no reused viral audio/likeness. Draft/approval only — manual upload, no unofficial automation; approval uploads nothing.';
  if(platform==='x') return head+' X TEMPLATE: post HARD LIMIT 280 characters — one pain, one sharp truth, one CTA (thread only when the story needs it, each post \u2264280, numbered); image/video 16:9 with hook \u22646 words + AI CHIEF cropped-headshot footer tag; no keyword auto-replies, no AI reply bots, no engagement bait. Draft/approval only — manual post; approval posts nothing.';
  if(platform==='telegram') return head+' TELEGRAM TEMPLATE (AI Insights t.me/officialaiinsights): channel message HARD LIMIT 4,096 characters (media caption \u22641,024), story hook first line, pain -> need -> solution -> proof -> one CTA link; image 16:9 with hook \u22646 words + AI CHIEF cropped-headshot footer tag; no MLM/Ponzi/get-rich claims. Draft-paste only — approval sends nothing, Harbert pastes exact approved text.';
  if(platform==='whatsapp') return head+' WHATSAPP CHANNEL TEMPLATE: channel post, guide ~1,024 characters (front-load pain + need; no hard limit claimed), poster 4:5 (status/video 9:16) with hook \u22646 words + AI CHIEF cropped-headshot footer tag; opt-in audience only, no bulk/unofficial automation, no spam forwards. Draft-paste only — approval sends nothing, Harbert pastes exact approved text.';
  return head+' NO DESTINATION SET: park as needs-destination — do not generate until a named Facebook/Google/Website/YouTube/TikTok/X/Telegram/WhatsApp destination is set.';
}
function googleTextOf(body){
  return stripMediaSection(body).split(/\n\n+/).filter(b=>!/^(Button:|What’s new:|Event:|Offer:|UNVERIFIED listing)/.test(b.trim())).join('\n\n');
}
function validateGenerated(p){
  const plat=platformOf(p&&p.channel_id), dest=destinationOf(p&&p.channel_id);
  const body=String((p&&p.body)||'');
  if(!plat) return {flag:'needs-destination',platform:null,destination:null,len:body.length,hard:null,
    reason:'No named Facebook/Google/Website/YouTube/TikTok/X/Telegram/WhatsApp destination — parked as needs-destination. Exact text unchanged; name the destination, then generate/approve.'};
  const warnings=[];
  if(plat==='facebook'){
    const pkg=parseFbPackage(body);
    if(pkg){
      const errs=validateFbPackage(pkg);
      if(errs.length) return {flag:'needs-package-fix',platform:plat,destination:dest,len:pkg.main.length,
        hard:CREATE_LIMITS.facebook.hard,reason:'Facebook package parked: '+errs.join(' ')+' Exact text preserved, never truncated.'};
      const longest=Math.max(pkg.main.length,pkg.cta.length,...pkg.comments.map(c=>c.length));
      if(longest>CREATE_LIMITS.facebook.hard) return {flag:'over-limit',platform:plat,destination:dest,len:longest,
        hard:CREATE_LIMITS.facebook.hard,reason:'Facebook over-limit: longest part '+longest.toLocaleString()+' / 63,206 characters — returned for trim, never silently truncated. Exact text preserved.'};
      if(pkg.main.length>CREATE_LIMITS.facebook.fold) warnings.push('Main post past ~477 “See more” fold — hook must land first.');
      if(pkg.format==='thread') warnings.push('Thread package: main + '+pkg.comments.length+' numbered comments, counts as ONE batch item.');
      if(!pkg.mediaPrompt) warnings.push('Accompanying-media image prompt missing — generate alongside before approval-ready (Moses QA \u226595 or words-only waiver).');
    } else {
      if(/thread/i.test(String((p&&p.format)||''))) return {flag:'needs-package-fix',platform:plat,destination:dest,len:body.length,
        hard:CREATE_LIMITS.facebook.hard,reason:'Thread format without a thread package (main + 5-10 numbered comments + first-comment CTA) — parked for packaging. Exact text preserved.'};
      if(body.length>CREATE_LIMITS.facebook.hard) return {flag:'over-limit',platform:plat,destination:dest,len:body.length,
        hard:CREATE_LIMITS.facebook.hard,reason:'Facebook over-limit: '+body.length.toLocaleString()+' / 63,206 characters — returned for trim, never silently truncated. Exact text preserved.'};
      if(body.length>CREATE_LIMITS.facebook.fold) warnings.push('Past ~477 “See more” fold — hook must land first.');
      warnings.push('No first-comment CTA attached yet (legacy package) — new generation attaches one at generation; Moses flags it.');
    }
  }
  if(plat==='google'){
    const len=googleTextOf(body).length;
    if(len>CREATE_LIMITS.google.hard) return {flag:'over-limit',platform:plat,destination:dest,len,
      hard:CREATE_LIMITS.google.hard,reason:'Google over-limit: '+len.toLocaleString()+' / 1,500 characters — returned for trim, never silently truncated. Exact text preserved.'};
    if(len>300||(len>0&&len<150)) warnings.push('Outside recommended 150–300 Google characters.');
    if(dest&&dest.verified===false) warnings.push('Unverified listing — publish gated, draft/approval only.');
  }
  if(plat==='youtube'){
    const pkg=parseYtPackage(body);
    if(!pkg) return {flag:'needs-package-fix',platform:plat,destination:dest,len:body.length,
      hard:CREATE_LIMITS.youtubeDesc.hard,reason:'YouTube destination without a YouTube package (title \u2264100, description \u22645,000, tags, chapters, pinned comment, thumbnail prompt, AI-use disclosure) — parked for packaging. Exact text preserved; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only); draft/package only.'};
    if(pkg.title.length>CREATE_LIMITS.youtubeTitle.hard) return {flag:'over-limit',platform:plat,destination:dest,
      len:pkg.title.length,hard:100,reason:'YouTube title over-limit: '+pkg.title.length.toLocaleString()+' / 100 characters — returned for trim, never silently truncated. Exact text preserved.'};
    if(pkg.description.length>CREATE_LIMITS.youtubeDesc.hard) return {flag:'over-limit',platform:plat,destination:dest,
      len:pkg.description.length,hard:5000,reason:'YouTube description over-limit: '+pkg.description.length.toLocaleString()+' / 5,000 characters — returned for trim, never silently truncated. Exact text preserved.'};
    const errs=validateYtPackage(pkg);
    if(errs.length) return {flag:'needs-package-fix',platform:plat,destination:dest,len:pkg.description.length,
      hard:5000,reason:'YouTube package parked: '+errs.join(' ')+' Exact text preserved, never truncated.'};
    warnings.push('Public gated: PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — new package draft/package only, approval uploads/publishes/schedules nothing.');
    if(!pkg.thumbnailPrompt) warnings.push('Thumbnail image prompt missing — generate alongside (Moses QA \u226595 or words-only waiver).');
  }
  if(['tiktok','x','telegram'].includes(plat)){
    const L=CREATE_LIMITS[plat], len=stripMediaSection(body).length;
    if(len>L.hard) return {flag:'over-limit',platform:plat,destination:dest,len,
      hard:L.hard,reason:L.label.split(' limit')[0]+' over-limit: '+len.toLocaleString()+' / '+L.hard.toLocaleString()+' characters — returned for trim, never silently truncated. Exact text preserved.'};
  }
  if(plat==='whatsapp'&&stripMediaSection(body).length>CREATE_LIMITS.whatsapp.soft)
    warnings.push('Over the ~1,024 WhatsApp Channel guide — front-load pain + need (guide only, no hard limit claimed).');
  if(dest&&dest.gated) warnings.push(dest.gated);
  if(['tiktok','x','telegram','whatsapp'].includes(plat)&&!/Image prompt/.test(body))
    warnings.push('Accompanying image prompt missing — generate alongside (Moses QA \u226595 or words-only waiver).');
  if(plat==='google'&&!/Image prompt/.test(body))
    warnings.push('Accompanying Google photo prompt missing — generate alongside (Moses QA \u226595 or words-only waiver).');
  if(plat==='website'){
    if(!/Image prompt/.test(body)) warnings.push('Accompanying hero image prompt missing — generate alongside (Moses QA \u226595 or words-only waiver).');
    if(!/Slug: \//.test(body)) warnings.push('Website article missing slug/SEO/AEO/GEO fields — add before publish.');
    if(dest&&dest.route==='netlify-blocked') warnings.push('Netlify route blocked (wrong account) — draft/approval only.');
  }
  return {flag:'compliant',platform:plat,destination:dest,len:body.length,
    hard:plat==='facebook'?63206:plat==='google'?1500:plat==='youtube'?5000:(CREATE_LIMITS[plat]&&CREATE_LIMITS[plat].hard)||null,
    reason:'Compliant with the '+plat+' template'+(dest?' for '+dest.name:'')+'.',warnings};
}
function mosesChecklist(p){
  const v=validateGenerated(p);
  const pkg=v.platform==='facebook'?parseFbPackage(p&&p.body):null;
  return ['Platform-format compliance: '+v.flag+' — '+v.reason,
    'Format tag: '+formatLabel(formatTagOf(p))+' (per-Page weekly mix rotation)',
    v.platform==='facebook'
      ? (pkg?('First-comment CTA attached ('+pkg.ctaKind+'), pinned first; pin where Meta API allows, otherwise manual pin labelled honestly; trackable ref '+pkg.emb)
            :'First-comment CTA MISSING — attach capture comment before scheduling (Month 1: follow / WhatsApp Channel / AI Insights / keyword, no selling)')
      : 'CTA rules for destination template checked',
    pkg&&pkg.format==='thread'
      ? 'Thread: main hook + '+pkg.comments.length+' comments numbered 1/'+pkg.comments.length+'..'+pkg.comments.length+'/'+pkg.comments.length+', approved as ONE package; comments drop immediately after main is live (cannot be pre-scheduled)'
      : 'Publish sequence + permalink/comment-ID receipt fields ready',
    'Exact text preserved, never silently truncated',
    'Hook ≤6 words on creative, real portrait, footer AI CHIEF cropped-headshot tag required on every design (footer right, neon ring) — missing hard-parks',
    'Accompanying image ships alongside: stored image prompt, hook ≤6 words, real portrait/AI CHIEF PRIEST tag, division colour, emblem badge-seated, alt text, AI label ON; template-rendered vs AI-generated labelled honestly',
    'Visual principle: alignment + template format + channel suitability, landscape/portrait correct, media aspect matches destination template (FB 4:5 / link 1.91:1 / Google 4:3 / hero + YT thumbnail 16:9 / reel + Shorts 9:16 / carousel 4:5), no cut pictures/heads/text, safe-area + preview crop check (contain, never cover-crop) — twin hard-parks misaligned/cut/wrong-aspect/wrong-template; Moses QA ≥95 attaches, below parks; no approval-ready without QA image except explicit words-only waiver',
    'Creative gate: visual storytelling in neon Embassey colours; poster/flyer/thumbnail represents topic, context, objective and value — generic stock/abstract-only/reused/mismatched creative hard-parks before Approvals',
    ...(v.platform==='youtube'?[
      'YouTube package: title \u2264100, description \u22645,000, tags relevant (no stuffing), chapters timestamped, pinned-comment CTA banks traffic (subscribe/WhatsApp Channel/AI Insights, Month 1 no selling)',
      'YouTube visual: thumbnail 16:9 with AI CHIEF PRIEST tag + stored image prompt (Shorts 9:16, \u22643 min); exact-visual approval, Moses QA \u226595',
      'YouTube AI-use disclosure declaration present (realistic AI declared for altered-content disclosure, or no realistic AI stated; cloned own voice disclosed)',
      'MOSES PARK (YouTube Compliance Gate): fake engagement/bots/sub4sub · inauthentic mass-produced churn (each Short original Harbert angle/voice/face/proof, materially varied) · reused/scraped without rights+original commentary · AI disclosure missing (realistic AI = AI use Yes in Studio Attributes + description; own-voice clone exempt, log internally, never clone others) · copyright/Content ID unresolved (rights ledger; Shorts >1min claimed = blocked) · scams/guaranteed income/subs/misleading metadata · advertiser-unsafe/YPP unverified · Community Guidelines risk · API quota/audit (unverified uploads NOT private-locked; audit = quota extension only; exact approval still; 401 unresolved = no automation reliance) · cadence >2 Shorts/day or repetitive variants. Checklist: original? rights ledger? AI use Yes/No reason? truthful title/thumbnail? advertiser-safe? captions? genuine pinned CTA? duplicate check? exact approval?',
      'YouTube compliance: originality/inauthentic-content gate, no reused/repetitious content, NO income guarantee; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — new packages draft/package only']:[]),
    'COMPLIANCE AI disclosure: photorealistic AI person/voice/scene = platform AI label ON before publish (Meta/TikTok/YouTube); template poster with real unaltered photo labelled template-rendered, not AI-generated; AI-assisted text alone no label claimed as Meta rule (unverified exemption); cloned own voice disclosed voluntarily except YouTube own-voice exemption noted',
    'COMPLIANCE claims gate: no income guarantee/get-rich-quick, exact credential titles, provable figures only, conditions stated; commercial content disclosed (TikTok setting / branded-content where applicable)',
    'COMPLIANCE originality: original or meaningfully transformed only; no reused viral words/visuals/music/likeness; mentor/celebrity likeness or voice only with confirmed permission, AI label never cures impersonation',
    'COMPLIANCE spam/CTA: no engagement bait/gating/giveaway-for-engagement, no duplicate identical posts across Pages (vary per division), keyword funnel = one private reply/7 days/24h window only via approved app, WhatsApp opt-in only, no bulk/unofficial automation',
    'UNIFIED STRATEGY (all divisions/platforms): story hook -> pain -> need -> solution -> exact proof -> practice/one CTA; division pain bank used, ONE pain per item, need communicated — generic/no-pain/no-story PARKS (AI CHIEF Approver)',
    'MONTH-1 ALGORITHM TRAINING: no marketing/selling/ads — educate/inspire/open possibilities, authority/milestones, consistent niche/series signals; selling copy PARKS; learning ledger logs shadow decision + performance receipts',
    'PROOF FLOW: Harbert story/history -> solution -> value -> authority/expertise -> achievements/milestones woven in, ONE exact receipt, real proof only, exact titles (Trainer Skills Assessment, never Google/Microsoft Certified Trainer; no BSc claim; DLCD 300 attendance instances not unique people); mindset shift on AI/tech adoption for this division; no proof beat = never Safe',
    'Winners Style: hook first, one idea, exact proof, best-picture aligned visual, original mechanics only, series/repurpose plan',
    ...(v.destination&&v.destination.gated?['DESTINATION GATE: '+v.destination.gated]:[]),
    ...(['tiktok','x','telegram','whatsapp'].includes(v.platform)?['Platform template: '+(v.platform==='tiktok'?'TikTok 9:16, caption \u22642,200, AI label in-app, manual upload':v.platform==='x'?'X \u2264280, image 16:9, no auto-reply bots, manual post':v.platform==='telegram'?'Telegram \u22644,096 (caption \u22641,024), image 16:9, draft-paste':'WhatsApp Channel ~1,024 guide, poster 4:5, opt-in, draft-paste')+' — approval publishes/sends nothing']:[]),
    'Month 1 no selling; exact-text + exact-visual approval, auto-send OFF'];
}
function generationBrief(o){
  const dest=destinationOf(o.destinationId);
  const plat=o.platform||platformOf(o.destinationId);
  const fmt=o.format||(plat==='facebook'?'thread':plat==='youtube'?'youtube-long':'post');
  return {destination_platform:plat,
    format_tag:fmt,format_label:formatLabel(fmt),
    facebook_package:plat==='facebook'?{thread:fmt==='thread'
        ?'main hook post + numbered comments 1/N..N/N (5-10), ONE exact-text package, counts as one batch-25 item'
        :'single main post package, counts as one batch-25 item',
      first_comment_cta:'required at generation, pinned first; Month 1 rotation: follow Page / WhatsApp Channel whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x / AI Insights t.me/officialaiinsights + whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o / keyword AI|DLPILOT|ID|SOLAR|APPLY|VIDEO into keyword funnel/CRM; Month 2-3 offer CTAs phase-gated, locked prices only',
      publish_sequence:'main post -> first-comment CTA -> thread comments in order via Publisher, immediately after main live; comments cannot be pre-scheduled; permalink + comment ID receipts; exact-approval gated, auto-send OFF'}:null,
    youtube_package:plat==='youtube'?{channel:'AI CHIEF PRIEST TV @AIChiefPriestTV https://www.youtube.com/@AIChiefPriestTV',
      format:fmt==='youtube-shorts'?'Shorts 9:16, \u22643 minutes':'long video',
      title:'hard limit 100 characters',description:'hard limit 5,000 characters, chapters 00:00..',
      tags:'relevant comma-separated tags, no stuffing',
      thumbnail:fmt==='youtube-shorts'?'9:16 Shorts cover + stored image prompt':'16:9 thumbnail, AI CHIEF PRIEST tag, stored image prompt',
      pinned_comment_cta:'banks traffic: subscribe + WhatsApp Channel whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x / AI Insights t.me/officialaiinsights; Month 1 no selling',
      ai_use_disclosure:'declaration required — realistic AI declared or no realistic AI stated',
      compliance:'originality/inauthentic-content gate; no income guarantee',
      upload_gate:'Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. New packages draft/package only; generation uploads/publishes/schedules/spends nothing'}:null,
    youtube_package_alongside:plat==='youtube'?null:{channel:'AI CHIEF PRIEST TV @AIChiefPriestTV',
      instruction:'produce a YouTube package ALONGSIDE this destination package: long video (title \u2264100, description \u22645,000, tags, chapters, pinned-comment CTA banking traffic, thumbnail 16:9 AI CHIEF PRIEST tag + stored image prompt) or Shorts (9:16, \u22643 min), AI-use disclosure declaration, originality/inauthentic compliance, no income guarantee; PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only); new package draft/package only, approves as its own exact-text + exact-visual batch-25 item'},
    dlpilot_curriculum_rules:(o.destinationId==='fb-nerdc'||/dlpilot|nerdc/i.test(String(o.destinationName||'')))?'DLPILOT CURRICULUM COMPANION (not generic AI chatbot): start from NERDC scheme topic subject/class/week (4,710 embedded week topics JSS1-SSS3), exact DLP Parts A/B/C, real diagrams only, Nigerian examples, observable objective verbs, evaluation covers objectives. Revised curriculum 2025/26 (FME NESRI/NERDC approved list 8 Sep 2025): fewer subjects, Basic Digital Literacy P4-6, Digital Technologies JSS+SSS core, Cultural & Creative Arts/Visual Arts/Music, Business subjects, compulsory trade subject; flag old-vs-new subject names, never claim full new-curriculum coverage until topic audit, alignment not NERDC partnership. Every post problem->solution Nigerian classroom (Sunday-night notes, HOD returns, marking, large class, low-pay price honesty), digital/art/commercial/vocational only where subject fits, 21st-century children angle, Moses parks generic/foreign/invented, dashboard review shows curriculum tag+scheme topic, exact approval batch 25 auto-send OFF.':null,
    destination_id:o.destinationId||null,
    destination_name:dest?dest.name:(o.destinationName||null),
    source:o.source||'PWA',topic:o.topic||'content.generate',
    unified_strategy:UNIFIED_CONTENT_STRATEGY,
    division_strategy:divisionStrategyText(o.destinationId,plat),
    pain_bank:painBankFor(o.destinationId,plat),proof_flow:proofFlowFor(o.destinationId,plat),
    month1_mode:'ALGORITHM-TRAINING: no marketing/selling/ads/prices/buy CTAs; educate/inspire/open possibilities, authority/expertise/milestones; consistent niche pillars/keywords/series/rhythm so Facebook/YouTube algorithm learns the business before Month 2-3 products/ads; capture CTA only; Approver parks selling copy',
    learning_ledger:'log shadow decision (twin lane/score/defects vs Harbert approve/hold) + performance receipts (reach/watch/saves/shares/comments/leads, receipts only) per destination/format/pillar — compounds the long-term agent',
    story_structure:'story hook (real moment) -> pain (one from division bank) -> need communicated -> solution/step -> exact proof -> practice/one CTA; Approver parks generic/no-pain/no-story',
    template_rules:templateRules(o.platform||platformOf(o.destinationId),dest?dest.name:o.destinationName,o.destinationId),
    accompanying_media:mediaSpecFor(plat,fmt,o.destinationId),
    winners_style:'WINNERS STYLE + PAIN STORYTELLING (unified, original only): story hook -> pain -> need -> solution -> proof -> practice/CTA. WINNERS STYLE OPERATING SYSTEM (33 winners studied 29 Dec 2026, mechanics only, original Embassey words/proof): hook first line/3 seconds, contrarian truth or number/proof or everyday Oshodi moment; simple English, direct-you transformation; story -> architecture -> exact proof -> practice/one CTA; one idea repurposed post+reel+carousel+thread+YouTube package; series episode named/numbered with same cover system; best Drive picture per post from 9 authorised folders, aligned, no repeat hero; never copy winners words/assets/claims/likeness; mentor depth silent, never name/tag publicly without Harbert confirmation; Month 1 no selling, exact-text+exact-visual approval batch 25 auto-send OFF. ',chain:['maya','jules','cleo','moses'],validation_gate:'platform-template-before-approvals',
    over_limit:'park-for-trim-plain-reason-never-truncate',gate:'exact-text-approval',auto_send:false};
}
/*/PURE17*/
/* ---------- Phase 18: Facebook thread packages + first-comment CTA +
   format mix (Harbert 29 Dec 02:39). One package = one pipeline row =
   one batch-25 item. Exact text carries main, pinned CTA, numbered
   comments and receipt fields; receipts section is never posted. */
/*PURE18*/
const FORMAT_TAGS=[
 {id:'thread',label:'Thread (main + 5–10 comments)'},
 {id:'long-authority',label:'Long authority'},
 {id:'single-image-hook',label:'Single image hook'},
 {id:'carousel',label:'Carousel'},
 {id:'reel-20s',label:'Reel ≤20s'},
 {id:'question',label:'Question'},
 {id:'youtube-long',label:'YouTube long video'},
 {id:'youtube-shorts',label:'YouTube Shorts ≤3 min'},
 {id:'tiktok-video',label:'TikTok video 9:16'},
 {id:'x-post',label:'X post \u2264280'},
 {id:'telegram-post',label:'Telegram channel post'},
 {id:'whatsapp-post',label:'WhatsApp Channel post'},
 {id:'post',label:'Single post'}];
const MIX_FORMATS=['thread','long-authority','single-image-hook','carousel','reel-20s','question'];
const MIX_DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function formatLabel(id){ const f=FORMAT_TAGS.find(x=>x.id===id); return f?f.label:(id||'Single post'); }
const CTA_KEYWORDS=['AI','DLPILOT','ID','SOLAR','APPLY','VIDEO'];
function pageKeyword(destId){
  return {'fb-academy':'AI','fb-services':'AI','fb-nerdc-lesson-planner':'DLPILOT',
    'fb-vibe-coding-academy':'AI','fb-dlcd-hub':'AI','fb-energy':'SOLAR',
    'fb-vibes-studio':'VIDEO'}[destId]||'AI';
}
const CTA_MONTH1=[
 {id:'follow',label:'Month 1 · Follow this Page'},
 {id:'whatsapp-channel',label:'Month 1 · WhatsApp Channel'},
 {id:'ai-insights',label:'Month 1 · AI Insights (Telegram + WhatsApp)'},
 {id:'keyword',label:'Month 1 · Keyword comment → funnel/CRM'}];
/* Month 2-3 offer CTAs: locked prices only, phase-gated, NOT active Month 1. */
const CTA_MONTH23=[
 {id:'offer-session',label:'Month 2–3 (gated) · 1:1 AI Strategy Session — ₦15,000',price:'₦15,000',active:false},
 {id:'offer-academy-foundation',label:'Month 2–3 (gated) · Academy Foundation — ₦40,000',price:'₦40,000',active:false},
 {id:'offer-academy-professional',label:'Month 2–3 (gated) · Academy Professional — ₦60,000',price:'₦60,000',active:false},
 {id:'offer-academy-builder',label:'Month 2–3 (gated) · Academy Builder — ₦90,000',price:'₦90,000',active:false},
 {id:'offer-academy-advanced',label:'Month 2–3 (gated) · Academy Advanced — ₦150,000',price:'₦150,000',active:false},
 {id:'offer-workshop',label:'Month 2–3 (gated) · AI Power User Workshop — ₦50,000',price:'₦50,000',active:false},
 {id:'offer-school-ttt',label:'Month 2–3 (gated) · School AI Train-the-Trainer — ₦220,000/school',price:'₦220,000',active:false},
 {id:'offer-msme-build',label:'Month 2–3 (gated) · Done-for-You MSME AI Agent Build — ₦400,000/client',price:'₦400,000',active:false},
 {id:'offer-dlpilot',label:'Month 2–3 (gated) · DLPilot single lesson plan — ₦300',price:'₦300',active:false}];
function ctaRotation(destId,slot){
  const order=['follow','whatsapp-channel','keyword','ai-insights'];
  const pageOffset=Math.max(0,['fb-academy','fb-services','fb-nerdc-lesson-planner',
    'fb-vibe-coding-academy','fb-dlcd-hub','fb-energy','fb-vibes-studio'].indexOf(destId));
  return order[(((slot|0)+pageOffset)%order.length+order.length)%order.length];
}
function embCode(destId,format,seedText){
  let h=5381; const seed=String(destId)+'|'+String(format)+'|'+String(seedText||'');
  for(let i=0;i<seed.length;i++) h=((h<<5)+h+seed.charCodeAt(i))>>>0;
  return 'EMB-'+String(destId||'fb').replace(/^fb-/,'').toUpperCase().replace(/[^A-Z0-9]+/g,'-')
    +'-'+String(format||'post').toUpperCase().replace(/[^A-Z0-9]+/g,'')
    +'-'+h.toString(36).toUpperCase().padStart(6,'0').slice(-6);
}
function ctaText(kind,destName,keyword,emb){
  const ref=emb?' Ref: '+emb:'';
  if(kind==='whatsapp-channel') return 'Join our WhatsApp Channel for daily practical updates: whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x'+ref;
  if(kind==='ai-insights') return 'AI Insights daily — Telegram: t.me/officialaiinsights · WhatsApp: whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o'+ref;
  if(kind==='keyword') return 'Comment '+(keyword||'AI')+' below and we will reply with your next step.'+ref;
  return 'New here? Follow '+(destName||'this Page')+' — practical AI and digital skills from Oshodi, Lagos, step by step.'+ref;
}
const DIVISION_COLOURS={'fb-academy':['Academy orange','#F97316'],'fb-services':['Tech blue','#2563EB'],
 'fb-nerdc-lesson-planner':['Teacher blue','#2563EB'],'fb-vibe-coding-academy':['Vibe purple','#9333EA'],
 'fb-dlcd-hub':['Literacy green','#16A34A'],'fb-energy':['Solar green','#16A34A'],
 'fb-vibes-studio':['Media purple','#9333EA'],'gbp-academy':['Academy orange','#F97316'],
 'gbp-energy':['Solar green','#16A34A'],'gbp-services':['Tech blue','#2563EB'],
 'gbp-synergy':['Embassey gold','#D4A017'],'yt-aichiefpriesttv':['YouTube red / Embassey navy','#FF0000'],
 'fb-academic-press':['Press gold','#D4A017'],'fb-personal-profile':['Chief gold','#D4A017'],
 'tt-embassydigital':['Media purple','#9333EA'],'tt-aichiefpriest001':['Chief gold','#D4A017'],
 'x-aichiefpriest':['Chief gold','#D4A017'],'tg-ai-insights':['Tech blue','#2563EB'],
 'wa-channel':['Literacy green','#16A34A'],'wa-ai-insights':['Tech blue','#2563EB'],
 'web-dlpilot':['Teacher blue','#2563EB'],'web-apply-portal':['Academy orange','#F97316'],
 'web-instant-id':['Media purple','#9333EA'],'web-academy-lms':['Academy orange','#F97316'],
 'web-energy-lovable':['Solar green','#16A34A'],'web-academy-services-netlify':['Academy orange','#F97316']};
function mediaDesigner(format){
  return format==='tiktok-video'?'Theo (TikTok cover)':format==='carousel'?'Nina (carousel slides)':format==='youtube-long'?'Theo (YouTube thumbnail)'
    :format==='youtube-shorts'?'Theo (Shorts cover)':format==='reel-20s'?'Theo (reel cover)'
    :format==='single-image-hook'?'Theo (image hook)':'Cleo (poster/thread creative)';
}
function mediaSpecFor(platform,format,destId){
  const contract=globalThis.EDOS_CREATIVE_REGISTRY?.resolve(platform,format||'post');
  const fallback=platform==='facebook'?'4:5':platform==='google'?'4:3':platform==='youtube'?(format==='youtube-shorts'?'9:16':'16:9'):'4:5';
  const aspect=contract?.supported?contract.aspect:fallback;
  const colour=DIVISION_COLOURS[destId]||['Embassey navy/gold','#0b1226'];
  return {aspect,format:format||'post',
    editor:contract?.editor||'unsupported-format',preview:contract?.preview||'unsupported-format',
    format_supported:!!contract?.supported,format_checks:contract?.checks||[],
    division_colour:colour[0]+' '+colour[1],
    creative_director:'Agent IDAN / Cleo lead',graphic_designer:mediaDesigner(format),
    image_prompt:'stored with the package; produced together by creative director + graphic designer',
    hook:'\\u22646 words',portrait:'real Harbert portrait, clean-shaven likeness, never a beard',
    footer_tag:'REQUIRED on every design: footer AI CHIEF cropped-headshot tag (footer right, neon ring) — missing hard-parks before Approvals',
    visual:'visual storytelling: topic-connected emotional scene representing topic, context, objective and value; original per post, never reused; generic/mismatched hard-parks',
    neon_colours:'neon Embassey colours — division neon on Embassey navy with petal accents (orange/blue/purple/green/gold), never dull/off-brand',
    alignment:'alignment + template format + channel suitability evaluated before Approvals; landscape/portrait correct; no cut pictures/heads/text; safe-area + preview crop check at true aspect (contain, never cover-crop/stretch); twin hard-parks misaligned/cut/wrong-aspect/wrong-template',
    emblem:'official emblem badge-seated on an intentional badge/background — never bare, never raw source in a circular crop',
    alt_text:'required',ai_label:'default ON for AI media',
    route:'zero-budget: deterministic template render and/or free image generation where available; honestly labelled template-rendered vs AI-generated, never fake',
    qa:'Moses QA \\u226595 attaches; below 95 parks with reason',
    gate:'no approval-ready without QA-passed image except Harbert explicit words-only waiver',
    ships:'image generated alongside the post into Approvals/schedule for exact-visual approval'};
}
function hookOf(text){
  const first=String(text||'').split(/[.!?\n]/)[0].trim();
  return first.split(/\s+/).filter(Boolean).slice(0,6).join(' ')||'Embassey value daily';
}
function imagePromptFor(o){
  const spec=mediaSpecFor(o.platform,o.format,o.destId);
  const hook=hookOf(o.title||o.main);
  return {hook,aspect:spec.aspect,designer:spec.graphic_designer,
    prompt:'Create a '+spec.aspect+' for '+(o.destName||o.destId||'Embassey')
      +'. Hook text (exact, \u22646 words): "'+hook+'". Topic-connected emotional visual for: '
      +String(o.main||o.title||'').slice(0,180)
      +'. Visual storytelling scene representing the topic, context, objective and value at a glance (real people/place/action, never generic stock or abstract gradient only). Alignment: correct '+(spec.aspect)+' aspect/orientation for this channel, subject + hook text fully inside the safe area, no cut heads/pictures/text, never stretched or cover-cropped. Neon Embassey colours with glow. Footer: AI CHIEF tag with cropped headshot (footer right, neon ring) — required on every design, missing hard-parks. Real Harbert portrait (clean-shaven, short hair); '
      +spec.division_colour+' division colour on Embassey navy; official emblem badge-seated, never bare/raw; '
      +'premium simplicity, one hierarchy, mobile-first, no invented logos/metrics/testimonials.',
    alt:'Embassey '+(o.format||'post')+' visual: '+hook+' — '+(o.destName||'Embassey')+', Oshodi, Lagos.',
    ai_label:'AI-generated media — disclosed (default ON)'};
}
function mediaSectionText(o){
  const m=imagePromptFor(o), spec=mediaSpecFor(o.platform,o.format,o.destId);
  return ['--- ACCOMPANYING MEDIA — image ships alongside, not posted as text ---',
    'Media spec: '+m.aspect+' · creative director Agent IDAN/Cleo lead + graphic designer '+m.designer,
    'Image prompt (stored): '+m.prompt,
    'Hook: '+m.hook+' · Division colour: '+spec.division_colour
      +' · Emblem badge-seated (never bare/raw) · Footer AI CHIEF cropped-headshot tag required (footer right, neon ring)',
    'Alt text: '+m.alt,
    'AI label: '+m.ai_label+' · Route: template-rendered vs AI-generated labelled honestly, zero-budget',
    'Footer: AI CHIEF tag with cropped headshot (footer right, neon ring) — required on every design, missing hard-parks.',
    'Media QA: Moses \u226595 attaches; below parks with reason. No approval-ready without QA-passed image except explicit words-only waiver.']
    .join('\n');
}
function stripMediaSection(body){
  return String(body||'').split('\n--- ACCOMPANYING MEDIA')[0]
    .split('\n').filter(l=>!/^(Image prompt|Alt text|AI label|Media spec|Media QA):/.test(l.trim()))
    .join('\n').trim();
}
function buildFbPackage(o){
  const format=o.format||(o.comments&&o.comments.length?'thread':'post');
  const comments=(o.comments||[]).map(c=>String(c).trim()).filter(Boolean);
  const keyword=o.keyword||pageKeyword(o.destId);
  const emb=embCode(o.destId,format,o.main);
  const kind=o.ctaKind||ctaRotation(o.destId,o.slot||0);
  const cta=o.ctaText||ctaText(kind,o.destName,keyword,emb);
  const n=comments.length;
  const lines=['=== EMBASSEY FACEBOOK PACKAGE — approve as ONE exact-text item (counts as 1 in batch 25) ===',
    'Format: '+format+' · '+formatLabel(format),
    'Destination: '+(o.destId||'fb')+(o.destName?' · '+o.destName:''),
    'First-comment CTA: '+kind+(kind==='keyword'?' · keyword '+keyword+' → keyword funnel/CRM':''),
    'Trackable ref: '+emb+' (EMB/UTM attribution token — clicks/leads recorded against this ref)',
    '--- MAIN POST ---',String(o.main||'').trim(),
    '--- FIRST-COMMENT CTA (capture comment, pinned first) ---',cta];
  comments.forEach((c,i)=>{ lines.push('--- THREAD COMMENT '+(i+1)+'/'+n+' ---',(i+1)+'/'+n+' '+c); });
  lines.push(mediaSectionText({platform:'facebook',format,destId:o.destId,
      destName:o.destName,title:o.title,main:o.main}),
    '--- PACKAGE RECEIPTS — not posted, filled after publish ---',
    'Permalink: pending',
    'CTA comment ID: pending · Pin: pin where Meta API allows, otherwise manual pin (labelled honestly)',
    'Thread comment IDs: '+(n?'pending ('+n+' expected, in order)':'none — not a thread'),
    'Clicks (trackable ref '+emb+'): not recorded yet',
    'Leads attributed: not recorded yet',
    'Publish sequence: main post → first-comment CTA → thread comments 1/N..N/N in order via Publisher route, immediately after main is live — comments cannot be pre-scheduled · exact-approval gated · auto-send OFF');
  return {body:lines.join('\n'),format,emb,ctaKind:kind,keyword,cta,comments,
    main:String(o.main||'').trim()};
}
function parseFbPackage(body){
  const text=String(body||'');
  if(!text.includes('EMBASSEY FACEBOOK PACKAGE')) return null;
  const grab=(start,end)=>{ const i=text.indexOf(start); if(i<0) return '';
    const rest=text.slice(i+start.length); const j=end?rest.indexOf(end):-1;
    return (j<0?rest:rest.slice(0,j)).trim(); };
  const comments=[]; const re=/--- THREAD COMMENT (\d+)\/(\d+) ---\n([\s\S]*?)(?=\n--- (?:THREAD COMMENT|ACCOMPANYING MEDIA|PACKAGE RECEIPTS)|$)/g;
  let m; while((m=re.exec(text))) comments.push({n:+m[1],of:+m[2],
    text:m[3].trim().replace(new RegExp('^'+m[1]+'\\/'+m[2]+'\\s*'),'')});
  comments.sort((a,b)=>a.n-b.n);
  return {format:(grab('Format: ',' ·')||'post').trim(),
    destId:(grab('Destination: ',' ·')||grab('Destination: ','\n')).trim(),
    ctaKind:(grab('First-comment CTA: ',' ·')||grab('First-comment CTA: ','\n')).trim(),
    keyword:(text.match(/keyword ([A-Z]+) →/)||[])[1]||null,
    emb:(text.match(/Trackable ref: (EMB-[A-Z0-9-]+)/)||[])[1]||'',
    main:grab('--- MAIN POST ---\n','\n--- FIRST-COMMENT CTA'),
    cta:(()=>{ const start='--- FIRST-COMMENT CTA (capture comment, pinned first) ---\n';
      const i=text.indexOf(start); if(i<0) return '';
      const rest=text.slice(i+start.length);
      const ends=['\n--- THREAD COMMENT','\n--- ACCOMPANYING MEDIA','\n--- PACKAGE RECEIPTS']
        .map(e=>rest.indexOf(e)).filter(j=>j>=0);
      return (ends.length?rest.slice(0,Math.min(...ends)):rest).trim(); })(),
    comments:comments.map(c=>c.text),commentNums:comments.map(c=>[c.n,c.of]),
    mediaPrompt:(text.match(/Image prompt \(stored\): ([^\n]+)/)||[])[1]||null,
    mediaAspect:(text.match(/Media spec: ([^·\n]+)/)||[])[1]?.trim()||null,
    altText:(text.match(/Alt text: ([^\n]+)/)||[])[1]||null};
}
function validateFbPackage(pkg){
  const errs=[];
  if(!pkg||!pkg.main) errs.push('Main post is empty.');
  if(!pkg||!pkg.cta) errs.push('First-comment CTA is missing — every Facebook package carries one.');
  if(pkg&&/^offer-/.test(pkg.ctaKind||'')) errs.push('Offer CTA is Month 2–3 phase-gated and NOT active in Month 1 (no selling).');
  if(pkg&&pkg.format==='thread'){
    const n=pkg.comments.length;
    if(n<5||n>10) errs.push('Thread needs 5–10 numbered comments — this package has '+n+'.');
    pkg.commentNums.forEach(([num,of],i)=>{ if(num!==i+1||of!==n)
      errs.push('Thread numbering broken at comment '+(i+1)+' (shows '+num+'/'+of+').'); });
  }
  if(pkg&&pkg.format!=='thread'&&pkg.comments.length)
    errs.push('Numbered thread comments present but format tag is '+pkg.format+' — tag it thread.');
  return errs;
}
function publishSequence(pkg){
  const steps=[{n:1,action:'Publish main hook post',route:'Publisher route',
      gate:'exact-text + exact-visual approval',receipt:'permalink'},
    {n:2,action:'Drop first-comment CTA immediately after main is live, then pin it',
      route:'Publisher route',gate:'exact-approval gated · auto-send OFF',
      receipt:'CTA comment ID',
      note:'Pin where Meta API allows; otherwise manual pin, labelled honestly. Comments cannot be pre-scheduled.'}];
  (pkg?pkg.comments:[]).forEach((c,i)=>steps.push({n:3+i,
    action:'Drop thread comment '+(i+1)+'/'+pkg.comments.length+' in order',
    route:'Publisher route',gate:'exact-approval gated · auto-send OFF',
    receipt:'thread comment ID '+(i+1)+'/'+pkg.comments.length,
    note:'Immediately after main is live — comments cannot be pre-scheduled.'}));
  steps.push({n:steps.length+1,action:'Record receipts + clicks/leads attribution against '+(pkg?pkg.emb:'EMB ref'),
    route:'Distribution OS receipts',gate:'receipts only, never invented',
    receipt:'permalink + comment IDs + clicks + leads'});
  return steps;
}
/* Sandbox/mock only: proves order + receipt fields. Publishes nothing. */
async function mockPublish(pkg,api){
  const receipts={permalink:null,ctaCommentId:null,threadCommentIds:[],pin:'pending',order:[]};
  const post=await api.postMain(pkg.main); receipts.permalink=post.permalink; receipts.order.push('main');
  const cta=await api.postComment(post.id,pkg.cta); receipts.ctaCommentId=cta.id; receipts.order.push('cta');
  receipts.pin=api.pinComment?await api.pinComment(cta.id):'manual pin required (API pin unavailable)';
  receipts.order.push('pin');
  for(let i=0;i<pkg.comments.length;i++){
    const c=await api.postComment(post.id,(i+1)+'/'+pkg.comments.length+' '+pkg.comments[i]);
    receipts.threadCommentIds.push(c.id); receipts.order.push('comment '+(i+1)+'/'+pkg.comments.length);
  }
  return receipts;
}
function formatTagOf(p){
  const pkg=p&&parseFbPackage(p.body);
  if(pkg) return pkg.format;
  const ypkg=p&&parseYtPackage(p.body);
  if(ypkg) return ypkg.format;
  const f=String((p&&p.format)||'').toLowerCase();
  if(/shorts/.test(f)) return 'youtube-shorts';
  if(/youtube|long-video/.test(f)) return 'youtube-long';
  if(/thread/.test(f)) return 'thread';
  if(/carousel/.test(f)) return 'carousel';
  if(/reel|video/.test(f)) return 'reel-20s';
  if(/question/.test(f)) return 'question';
  if(/long|authority/.test(f)) return 'long-authority';
  if(/image|hook|poster|thumb/.test(f)) return 'single-image-hook';
  const body=String((p&&p.body)||'').trim();
  if(body.endsWith('?')&&body.length<=280) return 'question';
  if(body.length>477) return 'long-authority';
  return 'post';
}
function mixRotation(pageIndex,weekOffset){
  const off=((pageIndex|0)+(weekOffset|0)*3)%MIX_FORMATS.length;
  return MIX_DAYS.map((day,i)=>({day,format:MIX_FORMATS[(off+i)%MIX_FORMATS.length]}));
}
/* Metrics from real receipts only: engagement stays null (not recorded)
   unless a numeric receipt field exists. Never invented. */
function formatMetrics(rows){
  const map={};
  (rows||[]).forEach(r=>{
    const fmt=formatTagOf(r), key=(r.channel_id||'unknown')+'|'+fmt;
    const m=map[key]=map[key]||{channel:r.channel_id||'unknown',format:fmt,posts:0,live:0,
      reach:null,comments:null,shares:null,saves:null,chats:null,leads:null};
    m.posts++; if(r.status==='live'||r.status==='delivered') m.live++;
    ['reach','comments','shares','saves','chats','leads'].forEach(k=>{
      const v=r[k]??r[k+'_count']; if(typeof v==='number') m[k]=(m[k]||0)+v; });
  });
  return Object.values(map).sort((a,b)=>a.channel.localeCompare(b.channel)||b.live-a.live);
}
function winnersRead(metrics){
  const live=(metrics||[]).reduce((a,m)=>a+m.live,0);
  const recorded=(metrics||[]).filter(m=>['reach','comments','shares','saves','chats','leads']
    .some(k=>typeof m[k]==='number'));
  const caution='388-followers caution: small audience — read direction, not law. No invented metrics.';
  if(!live||!recorded.length) return {verdict:'insufficient-receipts',live,
    note:'Winners Engine: no live format receipts recorded yet — honest empty. '+caution};
  const ranked=recorded.map(m=>({format:m.format,channel:m.channel,live:m.live,
    engagement:['comments','shares','saves','chats','leads']
      .reduce((a,k)=>a+(typeof m[k]==='number'?m[k]:0),0)}))
    .sort((a,b)=>b.engagement/Math.max(b.live,1)-a.engagement/Math.max(a.live,1));
  return {verdict:live<10?'direction-not-law':'ranked',live,ranked,
    note:'Winners Engine reads reach/comments/shares/saves/chats/leads per format per Page from receipts only. '+caution};
}
function fbCommentsHTML(pkg,destName){
  const rich=t=>esc(t).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+|[a-z0-9.-]+\.(?:com|me)\/[^\s<]+|#[A-Za-z0-9_]+)/gi,
    '<span class="fb-link">$1</span>');
  const one=(label,cls,text)=>`<div class="fb-comment ${cls}">
    <span class="fb-avatar fb-avatar-sm"><img src="public/icons/icon.svg" alt="" width="28" height="28"></span>
    <span class="fb-comment-bubble"><strong>${esc(destName||'Embassey')}</strong>
    <span class="fb-comment-label">${esc(label)}</span>
    <span class="fb-comment-text">${rich(text)}</span></span></div>`;
  return `<div class="fb-comments" aria-label="First-comment CTA and thread comments preview">`
    +one('📌 Pinned · first-comment CTA (capture)','is-cta',pkg.cta)
    +pkg.comments.map((c,i)=>one((i+1)+'/'+pkg.comments.length,'is-thread',
      (i+1)+'/'+pkg.comments.length+' '+c)).join('')
    +`</div>`;
}
/* Legacy label accuracy (29 Dec fix): "No CTA yet" only when truly no CTA
   anywhere; a CTA written in the legacy body is labelled as such (still no
   pinned first-comment package). Media: stored prompt != QA image attached. */
function ctaStateOf(p){
  const pkg=parseFbPackage(p&&p.body);
  if(pkg) return pkg.cta?'pinned-package':'package-cta-missing';
  const body=stripMediaSection(p&&p.body);
  if(/whatsapp\.com\/channel\/|t\.me\/officialaiinsights|follow (this|our|the) (page|channel)|comment (AI|DLPILOT|ID|SOLAR|APPLY|VIDEO)\b/i.test(body))
    return 'cta-in-body-no-package';
  return 'no-cta';
}
function mediaStateOf(p){
  if(p&&p.media_id) return 'attached';
  if(p&&p.media_waiver) return 'words-only-waiver';
  const body=String((p&&p.body)||'');
  if(/Image prompt \(stored\):/.test(body)) return 'prompt-stored-qa-pending';
  return 'needs-media-no-prompt';
}
function mediaPill(p){
  const st=mediaStateOf(p);
  if(st==='attached') return '<span class="pill ok">Image attached — QA \u226595 to schedule</span>';
  if(st==='words-only-waiver') return '<span class="pill navy">Words-only waiver \u2713</span>';
  if(st==='prompt-stored-qa-pending') return '<span class="pill bad">Needs media — prompt stored, QA image pending</span>';
  return '<span class="pill bad">Needs media — no stored prompt yet</span>';
}
/*/PURE18*/
/* ---------- Phase 19d: YouTube destination + private upload receipt ----------
   AI CHIEF PRIEST TV @AIChiefPriestTV. OAuth connected, stats verified live
   29 Dec 2026. Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.
   New packages draft/package only. One package = one batch-25 item,
   exact-text + exact-visual approval, auto-send OFF, Month 1 no selling.
   Analytics 28d 3 views/6 min/121s/0/0; Data API returned 0/0/0 labelled
   returned values only, discrepancy noted. No channel edits without Harbert
   exact approval (banner/description/community = recommendations only). */
/*PURE19*/
const YT_CHANNEL={name:'AI CHIEF PRIEST TV',handle:'@AIChiefPriestTV',
  url:'https://www.youtube.com/@AIChiefPriestTV',
  tagline:'DECODE AI. UNDERSTAND AFRICA.',
  description:'Welcome to AI CHIEF PRIEST TV— where AI, technology, business, education and Africa\u2019s future are decoded. I\u2019m AI Chief Priest, an AI educator, technology entr\u2026 (description as shown, truncated)',
  channelId:'UCiJpu__RG7BkCH14RqzrjWA', oauthConnected:true, statsVerified:'29 Dec 2026',
  analytics28d:{views:3,estimatedMinutesWatched:6,averageViewDurationSec:121,subscribersGained:0,subscribersLost:0},
  dataApiReturned:{subscriberCount:0,viewCount:0,videoCount:0},
  subscribers:'Data API returned subscriberCount 0 (returned value only, not a verified total; Analytics 28d gained/lost 0/0)',
  evidence:'OAuth verified live 29 Dec 2026 via custom.youtube connector + owner-supplied screenshot/edit-channel confirm; Data API zeros discrepancy with Analytics views noted',
  privateTest:{videoId:'e83ifr-2aqk',title:'2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV',privacyStatus:'private',thumbnail:'A set',uploadStatus:'uploaded',processingStatus:'processing',readback:'29 Dec 2026 12:36 WAT'},
  uploadGate:'Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. New packages draft/package only'};
const YT_PINNED_CTA=[
 {id:'subscribe-whatsapp',label:'Month 1 · Subscribe + WhatsApp Channel (bank traffic)'},
 {id:'subscribe-ai-insights',label:'Month 1 · Subscribe + AI Insights (bank traffic)'},
 {id:'subscribe-keyword',label:'Month 1 · Subscribe + keyword comment (bank traffic)'}];
function ytPinnedText(kind,keyword,emb){
  const ref=emb?' Ref: '+emb:'';
  if(kind==='subscribe-ai-insights') return 'New here? Subscribe to AI CHIEF PRIEST TV, then bank the daily value: AI Insights on Telegram t.me/officialaiinsights and WhatsApp whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o'+ref;
  if(kind==='subscribe-keyword') return 'Subscribe to AI CHIEF PRIEST TV and comment '+(keyword||'AI')+' below — we reply with your next step.'+ref;
  return 'Subscribe to AI CHIEF PRIEST TV for the next decode, and join our WhatsApp Channel so you never miss a drop: whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x'+ref;
}
const YT_DISCLOSURE=[
 {id:'realistic-ai',label:'Realistic AI used — declare altered content on upload',
  text:'AI-use disclosure declaration: realistic AI was used (photorealistic AI person/voice/scene) — declare altered content in YouTube Studio on upload; AI label ON.'},
 {id:'no-realistic-ai',label:'No realistic AI — nothing to declare',
  text:'AI-use disclosure declaration: no realistic AI person/voice/scene was used — nothing to declare for altered content; any AI-assisted text/thumbnail is disclosed in this package.'},
 {id:'cloned-own-voice',label:'Cloned own voice — disclosed',
  text:'AI-use disclosure declaration: Harbert\u2019s own cloned voice was used and is disclosed here; declare as required on upload.'}];
function ytDisclosureText(id){
  const d=YT_DISCLOSURE.find(x=>x.id===id)||YT_DISCLOSURE[1]; return d.text;
}
function buildYtPackage(o){
  const format=o.format==='youtube-shorts'?'youtube-shorts':'youtube-long';
  const title=String(o.title||'').trim();
  const description=String(o.description||'').trim();
  const tags=String(o.tags||'').trim();
  const chapters=String(o.chapters||'').trim();
  const emb=embCode(o.destId||'yt-aichiefpriesttv',format,title);
  const kind=o.pinnedKind||'subscribe-whatsapp';
  const pinned=o.pinnedText||ytPinnedText(kind,o.keyword,emb);
  const disclosure=ytDisclosureText(o.disclosure);
  const durationSec=o.durationSec?+o.durationSec:null;
  const lines=['=== EMBASSEY YOUTUBE PACKAGE — approve as ONE exact-text + exact-visual item (counts as 1 in batch 25) ===',
    'Format: '+format+' · '+formatLabel(format),
    'Destination: '+(o.destId||'yt-aichiefpriesttv')+' · AI CHIEF PRIEST TV @AIChiefPriestTV · https://www.youtube.com/@AIChiefPriestTV',
    'Trackable ref: '+emb+' (EMB/UTM attribution token — clicks/leads recorded against this ref)',
    '--- VIDEO TITLE ('+title.length+'/100) ---',title,
    '--- DESCRIPTION ('+description.length+'/5,000) ---',description,
    '--- TAGS ---',tags||'(none yet — add relevant tags, no stuffing)',
    '--- CHAPTERS ---',chapters||(format==='youtube-shorts'?'(Shorts — no chapters)':'00:00 Intro'),
    '--- PINNED COMMENT CTA (bank traffic, Month 1 no selling) ---',pinned,
    '--- AI-USE DISCLOSURE ---',disclosure,
    '--- COMPLIANCE ---',
    'Originality/inauthentic-content: original or meaningfully transformed only; no reused/repetitious mass-produced content; no reused viral words/visuals/music/likeness. No income guarantee. Exact credential titles, provable figures only. Month 1 no selling.'];
  if(format==='youtube-shorts') lines.push('Shorts spec: vertical 9:16, \u22643 minutes'+(durationSec?' · planned duration '+durationSec+'s':' · planned duration not recorded yet')+'.');
  lines.push(mediaSectionText({platform:'youtube',format,destId:o.destId||'yt-aichiefpriesttv',
      destName:'AI CHIEF PRIEST TV',title,main:title+' '+description}),
    '--- PACKAGE RECEIPTS — not posted, filled after upload ---',
    'Upload gate: Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. This new package is draft/package only; approval uploads/publishes/schedules/spends nothing.',
    'Video ID / permalink: pending for this package (private test e83ifr-2aqk is a separate PRIVATE receipt, not this package)',
    'Pinned comment ID: pending · Clicks (trackable ref '+emb+'): not recorded yet · Leads attributed: not recorded yet',
    'Approval: exact-text + exact-visual, batch 25, auto-send OFF.');
  return {body:lines.join('\n'),format,emb,title,description,tags,chapters,pinned,
    pinnedKind:kind,disclosure,durationSec};
}
function parseYtPackage(body){
  const text=String(body||'');
  if(!text.includes('EMBASSEY YOUTUBE PACKAGE')) return null;
  const grab=(start,end)=>{ const i=text.indexOf(start); if(i<0) return '';
    const rest=text.slice(i+start.length); const j=end?rest.indexOf(end):-1;
    return (j<0?rest:rest.slice(0,j)).trim(); };
  const dur=text.match(/planned duration (\d+)s/);
  return {format:(grab('Format: ',' ·')||'youtube-long').trim(),
    destId:'yt-aichiefpriesttv',
    emb:(text.match(/Trackable ref: (EMB-[A-Z0-9-]+)/)||[])[1]||'',
    title:grab('--- VIDEO TITLE','\n--- DESCRIPTION').replace(/^\s*\(\d+\/100\)\s*---\n/,'').trim(),
    description:grab('--- DESCRIPTION','\n--- TAGS').replace(/^\s*\([\d,]+\/5,000\)\s*---\n/,'').trim(),
    tags:grab('--- TAGS ---\n','\n--- CHAPTERS'),
    chapters:grab('--- CHAPTERS ---\n','\n--- PINNED COMMENT'),
    pinned:grab('--- PINNED COMMENT CTA (bank traffic, Month 1 no selling) ---\n','\n--- AI-USE DISCLOSURE'),
    disclosure:grab('--- AI-USE DISCLOSURE ---\n','\n--- COMPLIANCE'),
    durationSec:dur?+dur[1]:null,
    thumbnailPrompt:(text.match(/Image prompt \(stored\): ([^\n]+)/)||[])[1]||null,
    mediaAspect:(text.match(/Media spec: ([^·\n]+)/)||[])[1]?.trim()||null,
    altText:(text.match(/Alt text: ([^\n]+)/)||[])[1]||null};
}
function validateYtPackage(pkg){
  const errs=[];
  if(!pkg||!pkg.title) errs.push('Video title is empty (hard limit 100 characters).');
  if(!pkg||!pkg.description) errs.push('Description is empty (hard limit 5,000 characters).');
  if(pkg&&(!pkg.tags||/^\(none yet/.test(pkg.tags))) errs.push('Tags missing — add relevant tags (no stuffing).');
  if(pkg&&pkg.format==='youtube-long'&&!/^\d{1,2}:\d{2}/m.test(pkg.chapters||''))
    errs.push('Chapters missing — long video needs timestamped chapters starting 00:00.');
  if(pkg&&!pkg.pinned) errs.push('Pinned comment CTA missing — every YouTube package banks traffic (subscribe/WhatsApp Channel/AI Insights, Month 1 no selling).');
  if(pkg&&/^offer-/.test(pkg.pinnedKind||'')) errs.push('Offer CTA is Month 2–3 phase-gated and NOT active in Month 1 (no selling).');
  if(pkg&&!/AI-use disclosure declaration:/.test(pkg.disclosure||''))
    errs.push('AI-use disclosure declaration missing — declare realistic AI or state no realistic AI.');
  if(pkg&&pkg.format==='youtube-shorts'&&pkg.durationSec&&pkg.durationSec>180)
    errs.push('Shorts over 3 minutes ('+pkg.durationSec+'s) — Shorts must be \u2264180s, vertical 9:16.');
  const all=((pkg&&pkg.title)||'')+' '+((pkg&&pkg.description)||'')+' '+((pkg&&pkg.pinned)||'');
  if(/guaranteed income|income guarantee|get rich quick|100%\s*(income|profit|returns?)/i.test(all))
    errs.push('Income-guarantee claim detected — blocked by compliance gate (no income guarantee).');
  return errs;
}
/*/PURE19*/
/*PURE22*/
/* Phase 22 YouTube War Room data — plan only, no guarantee, no bots. */
function warRoomMath(target,days){
  const perDay=Math.ceil(target/days);
  return {target,days,perDay,perHour:Math.ceil(perDay/24),
    viewsPerDayAt1Pct:perDay*100,viewsPerDayAt5Pct:perDay*20};
}
const YT_WAR_ROOM={targetSubs:1000000,days:30,handle:'@AIChiefPriestTV',
  baseline:'Analytics 28d: 3 views · 6 min watched · 2:01 avg · 0 gained/lost. Data API returned 0/0/0 — discrepant returned values only. Private video e83ifr-2aqk PRIVATE.',
  apiAudit:'API audit 29 Dec 2026 afternoon returned 401 — credential refresh issue flagged. Do not reconnect from here; Harbert exact approval + secure route only.',
  pillars:['Decode AI — plain-language AI news/tools decoded for Africa (DECODE AI. UNDERSTAND AFRICA.)',
    'Value Skills — one skill, one project, proof of work; AI does not pay you, value does',
    'Oshodi Builder — building Embassey in public from Oshodi, receipts not hype',
    'Teacher-School — DLPilot/lesson-planning value for teachers and school leaders',
    'Solar-Business — solar load lists, MSME systems, business value (Embassey Energy/Services)'],
  cadence:['2 Shorts/day target (1 hero + 1 repurpose variant), 25–40s, hook ≤3s, captions word-highlight, loop ending, comment question — batch film 7 hooks in one sitting, Harbert real voice/face',
    'Weekly: 1 long-form 8–12min deep decode (Sat 19:00 WAT) + 1 live/Q&A when eligible; daily slots 07:00 + 19:00 WAT test vs 12:00/20:00',
    'Private test e83ifr-2aqk stays PRIVATE until separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)',
    'Month 1 no selling: subscribe + WhatsApp Channel/AI Insights capture only; offers Month 2–3'],
  first7:[
    {title:'2027 No Go Wait For You',format:'Short · visuals/01 thumb 1280x720 + cover 1080x1920',pillar:'Decode AI',hook:'2027 NO GO WAIT! (private Short V2 script; private e83ifr-2aqk, gated)',thumbnail:'2027 NO GO WAIT!',cta:'Pinned: Which one skill + one project before January finish?'},
    {title:'AI NO DEY PAY YOU?',format:'Short · visuals/02',pillar:'Value Skills',hook:'AI no dey pay anybody. Value na im dey pay. Tool without skill na decoration. Skill without project na theory. Project without proof na secret. Learn, build, show. Follow decode AI daily.',thumbnail:'AI NO DEY PAY YOU?',cta:'Pinned: Your skill or your tool — which one dey ahead?'},
    {title:'ONE SKILL ONE PROJECT',format:'Short · visuals/03',pillar:'Value Skills',hook:'Stop collecting certificates of attendance. Pick one skill. Build one small project this week. Ugly version first. Screenshot am. Post am. Proof beats promise.',thumbnail:'ONE SKILL ONE PROJECT',cta:'Pinned: Drop your project idea, I go reply.'},
    {title:'TEACHER, TRY THIS',format:'Short · visuals/04',pillar:'Teacher-School',hook:'Teacher, before objectives, write: By end of lesson, my students will be able to… One sentence. Then activities follow. Structure first, stress last. DLPilot standalone mention only if approved.',thumbnail:'TEACHER, TRY THIS',cta:'Pinned: Subject + class you teach?'},
    {title:'COUNT LOAD FIRST!',format:'Short · visuals/05',pillar:'Solar-Business',hook:'Solar no be guesswork. Count night hours. List load: fan, light, TV, fridge. Then size battery/inverter. Wrong load list, wrong system, wasted money.',thumbnail:'COUNT LOAD FIRST!',cta:'Pinned: How many hours light you need nightly?'},
    {title:'VIBE CODING NO BE MAGIC',format:'Short · visuals/06',pillar:'Decode AI',hook:'Vibe coding na door, engineering na house. Prompt fit start app. Understanding na im go maintain am. Build fast, learn deeper.',thumbnail:'VIBE CODING NO BE MAGIC',cta:'Pinned: You dey build or dey copy prompt?'},
    {title:'OSHODI TO THE WORLD',format:'Short · visuals/07',pillar:'Oshodi Builder',hook:'From Oshodi, we train builders. DLCD classrooms, real learners, real projects. Africa no go only consume AI. Africa go build with AI. Follow builder diary.',thumbnail:'OSHODI TO THE WORLD',cta:'Pinned: Which city you dey build from?'}],
  calendar:['Week1 Foundation: alignment + first7, test hooks A/B thumbnails. Milestone Day7: 30 Shorts banked + first retention winners',
    'Week2 Velocity: 14 Shorts, series numbering, comment replies as Shorts, kill bottom hooks. Day14: double down top 20%',
    'Week3 Authority: long-form SkillStack/DLCD proof, school/teacher series, collab/duet-style originals (no copied assets)',
    'Week4 Scale: remake winners with new angle, playlist binge paths, live, lead capture Month2 bridge. Day30: subscriber/view/lead receipts, reset target from data'],
  alignment:['Banner: corrected 2560x1440 pack (workspace/embassey-profile/brand/youtube-banner/, safe-area clean) — channel untouched pending exact approval; avatar = face logo',
    'About/playlists/sections/trailer 45s/community 3x/week when eligible — exact-approval gated (G1). Playlists: Decode AI Daily; AI No Dey Pay (Value Skills); Oshodi Builder Diary; Teacher & School AI; Solar & Business Systems; DLCD Proof',
    'Trailer: 2027 no go wait for you. I\'m AI Chief Priest, from Oshodi to the world. Here we decode AI for Africa — skills, schools, business, solar, builder proof. No hype. Value first. New Short every day, deep decode every week. Subscribe, make we build.'],
  killScale:['Track per video: viewed-vs-swiped, avg % viewed, loops, subs/1k views, comments, CTR (long-form), traffic source',
    'Scale: top 20% retention → 3 variants. Kill: <40% avg viewed after 48h → new-hook remake once, then park',
    'Experiments one variable/week: hook type, length, posting time, thumbnail face size, Pidgin vs English title. Weekly Moses report receipts only'],
  receipt:'Receipt fields (same both surfaces): surface=Website PWA · phase/version=22-yt-war-room · counts: 5 pillars, 7 first packages, 2 Shorts/day + 1 weekly long-form · audit result: API 401 29Dec pm, do not reconnect · defects: subscriber baseline unverified, banner/trailer not live, monetisation eligibility unverified, no Harbert voice banked for Shorts yet · next gate: G1 alignment pack / G2 private playback + public release / G3 first7 batch exact approval. Neither surface claims publish/change/spend.',
  hookRules:['First 2 seconds = the promise/conflict, face + voice, no logo intro, no greeting delay',
    'Title ≤100 chars, curiosity + keyword; thumbnail ≤4 big words, one face (real Harbert, clean-shaven), one object, high contrast, readable on phone',
    'Thumbnail A/B: two variants per long-form, pick by CTR receipts — never by taste alone',
    'Captions burned in for Shorts; hook text on screen; loop ending back to the opening line',
    'No clickbait the video does not pay off; no income guarantees; no copied viral words/visuals — mechanics only'],
  crossPost:['Every Short → Facebook Reel (7 Pages, varied caption/hook per Page, never identical clones) + TikTok @Embassydigital/@aichiefpriest001 + Instagram/X @aichiefpriest when connected',
    'Every long-form → Facebook thread package + Google Business post + WhatsApp Channel draft-paste + AI Insights (Telegram/WhatsApp), each destination template, exact-approved',
    'Pinned comment on every video banks viewers: subscribe + WhatsApp Channel whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x (Month 1, no selling)',
    'First-comment CTA + UTM receipts: post → permalink → lead → cash; honest zero until receipts exist'],
  experiments:['Exp 1 (Days 1–7): hook style — Pidgin hook vs polished-English hook, same pillar; judge by retention + subs/video',
    'Exp 2 (Days 8–14): thumbnail words 2 vs 4; judge by CTR (long-form) / swipe-away (Shorts)',
    'Exp 3 (Days 15–21): posting time WAT morning vs evening; judge by first-24h views + subs',
    'Exp 4 (Days 22–30): pillar double-down — best pillar by subs/video gets 2× slots; kill/park worst with reason',
    'Weekly scoreboard from Analytics receipts only: views, watch minutes, avg duration, CTR, subs gained/lost per video. Data API zeros never used as totals while discrepant'],
  compliance:['AI-use disclosure declaration on every package (realistic AI / cloned own voice / no realistic AI) — photorealistic AI forces YouTube altered-content label ON',
    'Originality: own voice, own footage, own words; inauthentic/reused content parks at Moses QA',
    'No bots, no bought subs/views, no sub-for-sub, no engagement pods — policy breach + channel death',
    'No income guarantees, no fake testimonials, exact credential titles only, EMBASSEY double-S, Academy never omitted',
    'API audit gate: 401 credential refresh issue flagged 29 Dec afternoon — no reconnect, no upload, no publish until Harbert exact approval via secure route; audit = quota extension only, unverified uploads NOT private-locked'],
  complianceGate:['MOSES PARK 1 Fake engagement: bots, bought views/subs, sub4sub, rewards/coercion for likes/subs, comment spam, repetitive polls, coordinated networks',
    'MOSES PARK 2 Inauthentic/mass-produced: automated/AI churn, high-volume similar videos, same script/music/imagery minimal change, templated slideshow strategy. Each Short: original Harbert angle/voice/face/proof, materially varied hook/visual/script',
    'MOSES PARK 3 Reused/scraped: others clips/music/images without significant original commentary/education/editing + rights. Winners = mechanics only',
    'MOSES PARK 4 AI disclosure missing: realistic AI person/scene/event/music-focus must set AI use=Yes in Studio Attributes + description note. Own-voice clone/production assistance exempt on YouTube, still internal log; never clone others. Disclosure alone does not limit reach/monetisation; consistent non-disclosure risks label/removal/YPP suspension',
    'MOSES PARK 5 Copyright: unlicensed music/footage/logos, Content ID risk unresolved, Shorts >1min claimed content blocked/monetisation ineligible. Original/licensed/open-license with credit ledger only',
    'MOSES PARK 6 Scams/income: get-rich, guaranteed income/subs, fake jobs/support, misleading metadata/thumbnail/title',
    'MOSES PARK 7 Advertiser/monetisation: profanity/adult/violence/hate/drugs/firearms/shocking/controversial sensitive content flagged; self-certify honestly, yellow-icon appeal only if error. YPP thresholds dashboard-verified only',
    'MOSES PARK 8 Community Guidelines: harassment/hate/dangerous/misinformation/privacy/child safety — park + Harbert review',
    'MOSES PARK 9 API: default quota 100 search.list + 100 videos.insert + 10,000 units/day other endpoints. CORRECTION: unverified API uploads are NOT restricted private; public/unlisted within default quota need no audit. Audit required for quota extension + periodic compliance. Still exact approval before public; OAuth verification separate. API 401 defect must resolve before relying on automation',
    'MOSES PARK 10 Cadence guardrail: 2 Shorts/day max in war plan, each materially varied; no flooding/repetitive variants same day. Kill/scale by retention, never artificial engagement',
    'Per-package checklist: original? rights ledger? AI use Yes/No reason? title/thumbnail truthful? advertiser-safe? captions? pinned CTA genuine? duplicate check? exact approval? No system guarantees zero dispute; human exact approval final',
    'Official sources (accessed 29 Dec 2026): support.google.com/youtube/answer/2801973 · /youtubecreatorstudio/answer/1311392 · /youtube/answer/14328491 · /youtube/answer/12504220 · developers.google.com/youtube/data/guides/quota_and_compliance_audits · support.google.com/youtube/answer/10767342'],
  gates:['G3 first7 + Gate 1: Harbert exact-text + exact-visual approval per package (title/description/tags/chapters/pinned comment/thumbnail/disclosure) — batch 25 max, auto-send OFF',
    'Gate 2: Moses QA ≥95 (compliance checklist incl. disclosure + originality) or park with reason',
    'Gate 3: separate exact approval to make e83ifr-2aqk or any video public (audit = quota extension only; unverified uploads NOT private-locked) — approval of a package never publishes it',
    'Gate 4: channel edits (banner/description/community ON) and any spend = Harbert exact word only. Nothing publishes, changes or spends from the War Room']};
/*/PURE22*/


const COMPOSER_BG=[['Embassey navy','#0b1226'],['Petal orange','#7c2d12'],['Petal blue','#1e3a8a'],
  ['Petal purple','#581c87'],['Petal green','#14532d'],['Gold','#713f12']];
function destIcon(groupId,size=36){ return brandIcon(groupId,size); }
function googlePreview(d,f){
  const stars=d.verified?`<span class="g-stars" aria-label="${d.stars} stars, ${d.reviews} reviews">${d.stars} ${'★'.repeat(5)} <small>(${d.reviews} reviews)</small></span>`
    :`<span class="pill bad">Unverified — publish gated · draft/approval only</span>`;
  const dates=(f.start||f.end)?`<p class="g-dates">${esc(f.type||'What’s new')}${f.start?' · '+esc(f.start):''}${f.end?' → '+esc(f.end):''}</p>`:'';
  return `<div class="g-frame"><article class="g-post" aria-label="Google Business post preview for ${esc(d.name)}">
    <header class="g-head">${brandIcon('google',36)}<span><strong>${esc(d.name)}</strong>${stars}</span></header>
    <div class="g-photo"><img alt="Photo area preview" loading="lazy" src="${creativeSvg({title:f.text||d.name},'#0b1226','4:3')}">
      <span class="fb-media-tag">${f.media?'Accompanying photo attached ✓ — approve the exact visual (Moses QA ≥95)':'Accompanying photo: template-rendered preview (zero-budget, not AI-generated) · 4:3 · image prompt stored · Moses QA ≥95 attaches; Drive: 9 shared folders only'}</span></div>
    <div class="g-body">${esc(f.text||'Your Google post text previews here — 150–300 characters recommended, 1,500 hard limit.')}</div>
    ${dates}
    ${f.cta&&f.cta!=='None'?`<p class="g-cta"><span>${esc(f.cta)}</span>${f.url?`<small>${esc(f.url)}</small>`:''}</p>`:''}
    <p class="fb-note">Google preview standard only — approval posts nothing; publishing is a separate gate${d.verified?'':' and this listing is unverified, so publish stays gated until verification'}. Auto-send OFF.</p>
  </article></div>`;
}
function articlePreview(d,f){
  const today=new Date().toLocaleDateString('en-NG',{timeZone:'Africa/Lagos',day:'numeric',month:'long',year:'numeric'});
  return `<div class="a-frame"><article class="a-post" aria-label="Website article preview for ${esc(d.name)}">
    <div class="a-hero"><img alt="Hero image preview" loading="lazy" src="${creativeSvg({title:f.headline||d.name},'#0b1226','16:9')}">
      <span class="fb-media-tag">${f.media?'Accompanying hero attached ✓ — approve the exact visual (Moses QA ≥95)':'Accompanying hero: template-rendered preview (zero-budget, not AI-generated) · 16:9 · image prompt stored · Moses QA ≥95 attaches; Drive: 9 shared folders only'}</span></div>
    <h3 class="a-headline">${esc(f.headline||'Your headline previews here')}</h3>
    <p class="a-byline">By AI CHIEF PRIEST · Embassey · ${today} WAT · ${esc(d.name)}</p>
    <p class="a-slug">/${esc(f.slug||slugify(f.headline))}</p>
    ${f.answer?`<aside class="a-answer"><strong>Quick answer</strong><p>${esc(f.answer)}</p></aside>`:''}
    <div class="a-body">${esc(f.body||'Article body previews here. Write for the reader first, then the search engines.')}</div>
    ${f.facts?`<aside class="a-facts"><strong>Key facts</strong><p>${esc(f.facts)}</p></aside>`:''}
    <p class="fb-note">Website preview only — Vercel/Lovable route is preview-first with a separate publish word${d.route==='netlify-blocked'?'; this Netlify route is BLOCKED (wrong account) — draft/approval only until the right account is connected':''}. Approval publishes nothing. Auto-send OFF.</p>
  </article></div>`;
}
/* Phase 19: YouTube package preview — title/thumbnail/description/pinned
   comment as the channel surface, honest upload gate, no invented stats. */
function youtubePreview(d,f){
  const shorts=f.format==='youtube-shorts';
  return `<div class="yt-frame${shorts?' is-shorts':''}"><article class="yt-post" aria-label="YouTube package preview for AI CHIEF PRIEST TV">
    <div class="yt-thumb"><img alt="Thumbnail preview" loading="lazy" src="${creativeSvg({title:f.title||'AI CHIEF PRIEST TV'},'#0b1226',shorts?'9:16':'16:9')}">
      <span class="yt-play" aria-hidden="true">▶</span>
      <span class="fb-media-tag">${f.media?'Thumbnail attached ✓ — approve the exact visual (Moses QA ≥95)':'Thumbnail: template-rendered preview (zero-budget, not AI-generated) · '+(shorts?'9:16 Shorts cover':'16:9')+' · AI CHIEF PRIEST tag · image prompt stored · Moses QA ≥95 attaches; Drive: 9 shared folders only'}</span></div>
    <h3 class="yt-title">${esc(f.title||'Your video title previews here — 100 characters hard limit')}</h3>
    <p class="yt-channel">${brandIcon('youtube',28)}<span><strong>AI CHIEF PRIEST TV</strong>
    <small>@AIChiefPriestTV · OAuth connected · Analytics 28d: 3 views · 6 min · 2:01 avg · 0 gained/lost (verified 29 Dec 2026) · Private test e83ifr-2aqk PRIVATE, processing at readback 29 Dec 2026 12:36 WAT${shorts?' · Shorts 9:16 · ≤3 min':''}</small></span></p>
    <div class="yt-desc">${esc(f.description||'Description previews here — 5,000 characters hard limit, value + chapters + links up front.')}</div>
    ${f.chapters?`<div class="yt-chapters"><strong>Chapters</strong><p>${esc(f.chapters)}</p></div>`:''}
    ${f.tags?`<p class="yt-tags"><small>Tags: ${esc(f.tags)}</small></p>`:''}
    ${f.pinned?`<div class="yt-pinned"><strong>📌 Pinned comment (bank traffic)</strong><p>${esc(f.pinned)}</p></div>`:''}
    ${f.disclosure?`<p><small>${esc(f.disclosure)}</small></p>`:''}
    <p class="fb-note">YouTube preview standard only — Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. Approval of this preview uploads, publishes and schedules nothing. New packages draft/package only. Auto-send OFF.</p>
  </article></div>`;
}
/* Phase 26: TikTok/X/Telegram/WhatsApp preview — same unified strategy,
   platform aspect, draft/manual gate labelled honestly. */
const SOCIAL_ASPECT={tiktok:'9:16',x:'16:9',telegram:'16:9',whatsapp:'4:5'};
function socialPreview(d,f,platform){
  const aspect=SOCIAL_ASPECT[platform]||'4:5';
  return `<div class="fb-frame${previewWidth==='phone'?' is-phone':''}"><article class="fb-post" aria-label="${esc(d.name)} preview">
    <header class="fb-head"><span class="fb-avatar"><img src="public/icons/icon.svg" alt="" width="40" height="40"></span>
    <span class="fb-who"><strong>${esc(d.name)}</strong><small>${esc(d.sub)}</small></span></header>
    <div class="fb-body">${fbRichText(f.text||'Story hook -> pain -> need -> solution -> proof -> one CTA previews here.')}</div>
    <div class="fb-media"><img alt="Creative preview" loading="lazy" src="${creativeSvg({title:f.text||d.name},'#0b1226',aspect)}">
    <span class="fb-media-tag">${f.media?'Accompanying image attached \u2713 — approve the exact visual (Moses QA \u226595)':'Accompanying image: template-rendered preview (zero-budget, not AI-generated) · '+aspect+' · neon visual storytelling · AI CHIEF cropped-headshot footer tag · image prompt stored · Moses QA \u226595 attaches'}</span></div>
    <p class="fb-note">${esc(d.gated||'Draft/approval only.')} Approval publishes/sends/schedules nothing. Exact-text + exact-visual, batch 25, auto-send OFF.</p>
  </article></div>`;
}
/* Preview renders in the destination template — identical to composer. */
function destinationPreview(p){
  const v=validateGenerated(p), d=v.destination;
  if(v.platform==='google'&&d) return googlePreview(d,{text:googleTextOf(p.body),
    cta:(String(p.body||'').match(/Button: ([^\n—]+)/)||[])[1]?.trim()||'None',
    url:(String(p.body||'').match(/Button: [^—\n]+— (https:\/\/\S+)/)||[])[1]||'',
    media:!!p.media_id});
  if(v.platform==='youtube'&&d){ const pkg=parseYtPackage(p.body);
    return youtubePreview(d,pkg?{format:pkg.format,title:pkg.title,description:pkg.description,
      tags:pkg.tags,chapters:pkg.chapters,pinned:pkg.pinned,disclosure:pkg.disclosure,media:!!p.media_id}
      :{format:'youtube-long',title:p.title,description:stripMediaSection(p.body),media:!!p.media_id}); }
  if(['tiktok','x','telegram','whatsapp'].includes(v.platform)&&d)
    return socialPreview(d,{text:stripMediaSection(p.body),media:!!p.media_id},v.platform);
  if(v.platform==='website'&&d) return articlePreview(d,{headline:p.title,body:stripMediaSection(p.body),
    slug:(String(p.body||'').match(/Slug: \/(\S+)/)||[])[1]||slugify(p.title),
    answer:'',facts:'',media:!!p.media_id});
  return fbPackagePreview(p);
}
/* Phase 18: Facebook package preview — exactly as Facebook: main hook post,
   pinned first-comment CTA, then thread comments numbered 1/N..N/N below.
   Phone frame toggle applies to the whole package. Legacy posts without a
   CTA are labelled honestly, never dressed up. */
function fbPackagePreview(p,bg){
  const pkg=parseFbPackage(p.body);
  if(!pkg) return fbPreview(p,bg)
    +(ctaStateOf(p)==='cta-in-body-no-package'
      ?'<p class="fb-package-note"><span class="pill navy">CTA in post body — no pinned first-comment package yet</span> '
       +'Legacy post: a call to action exists in the body text, but no first-comment CTA package is attached. New generation attaches the capture comment at generation (Month 1: follow / WhatsApp Channel / AI Insights / keyword, no selling). Moses flags it before scheduling.</p>'
      :'<p class="fb-package-note"><span class="pill bad">No first-comment CTA attached yet</span> '
       +'Legacy package with no CTA in the body either — new generation attaches the capture comment at generation (Month 1: follow / WhatsApp Channel / AI Insights / keyword, no selling). Moses flags it before scheduling.</p>');
  const dest=destinationOf(p.channel_id);
  const mainP={...p,body:pkg.main,format:formatLabel(pkg.format)};
  return fbPreview(mainP,bg,fbCommentsHTML(pkg,dest?dest.name:destinationName(p.channel_id)))
    +'<p class="fb-package-note"><span class="pill navy">'+esc(formatLabel(pkg.format))+'</span> '
    +(pkg.format==='thread'?'<span class="pill ok">Thread package — counts as ONE batch item</span> ':'')
    +'<span class="pill ok">First-comment CTA pinned first</span> '
    +'<span class="pill">Ref '+esc(pkg.emb)+'</span><br>'
    +'<small>Approve the whole package as ONE exact text. Publish: main post → CTA comment → '
    +(pkg.comments.length?'thread comments in order':'')+' immediately after main is live — comments cannot be pre-scheduled. '
    +'Pin where Meta API allows, otherwise manual pin. Exact-approval gated, auto-send OFF.</small></p>';
}
function packagePills(p){
  if(platformOf(p.channel_id)==='youtube'){ const y=parseYtPackage(p.body);
    return y?' <span class="pill navy">'+esc(formatLabel(y.format))+'</span>'
      +' <span class="pill bad" title="Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.">Public gated · private test e83ifr-2aqk</span>'
      +' <span class="pill ok">Pinned CTA banks traffic</span>'
      :' <span class="pill bad">No YouTube package yet</span>'; }
  if(['tiktok','x','telegram','whatsapp'].includes(platformOf(p.channel_id)))
    return ' <span class="pill navy">'+esc(formatLabel(formatTagOf(p)))+'</span> <span class="pill bad">Manual/draft-paste gated</span>';
  if(['tiktok','x','telegram','whatsapp'].includes(platformOf(p.channel_id))){
    const d=destinationOf(p.channel_id);
    return '<section class="row"><strong>Manual gate — honest</strong><br><small>'+esc(d&&d.gated?d.gated:'Draft/approval only.')
      +' Approval (exact-text + exact-visual, batch 25) publishes/sends/schedules nothing; Harbert posts/pastes the exact approved package manually, then permalink/receipt is recorded. Auto-send OFF.</small></section>'; }
  if(platformOf(p.channel_id)!=='facebook') return '';
  const pkg=parseFbPackage(p.body);
  if(!pkg) return ctaStateOf(p)==='cta-in-body-no-package'
    ?' <span class="pill navy" title="CTA exists in the legacy body text — attach the pinned first-comment CTA package before scheduling">CTA in body · no pinned package</span>'
    :' <span class="pill bad" title="No CTA in body and no package — attach first-comment CTA before scheduling">No CTA yet</span>';
  return ' <span class="pill navy">'+esc(formatLabel(pkg.format))+'</span>'
    +(pkg.format==='thread'?' <span class="pill ok">Thread · counts as 1</span>':'')
    +' <span class="pill ok">CTA pinned first</span>';
}
function publishSequenceHTML(p){
  if(platformOf(p.channel_id)==='youtube') return '<section class="row"><strong>YouTube public gate — honest</strong><br><small>'
    +'Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here. This package is draft/package only. Approval (exact-text + exact-visual, batch 25) uploads, publishes and schedules nothing. '
    +'Public route only on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only), then upload/release exactly as approved; video ID/permalink/pinned comment ID recorded as receipts. Auto-send OFF.</small></section>';
  if(platformOf(p.channel_id)!=='facebook') return '';
  const pkg=parseFbPackage(p.body);
  if(!pkg) return '<section class="row"><strong>Publish sequence</strong><br><small>'+(ctaStateOf(p)==='cta-in-body-no-package'
    ?'CTA is in the legacy body text, but no pinned first-comment package yet — attach it (and thread comments, if thread format) before scheduling.'
    :'No package and no CTA in the body yet — attach the first-comment CTA (and thread comments, if thread format) before scheduling.')
    +' Comments cannot be pre-scheduled; they drop immediately after the main post is live.</small></section>';
  return '<details class="row publish-sequence"><summary><strong>Publish sequence spec — main → CTA → comments (mock-tested, nothing sent)</strong></summary>'
    +'<ol>'+publishSequence(pkg).map(st=>'<li><strong>'+esc(st.action)+'</strong> · '+esc(st.route)
      +' · '+esc(st.gate)+' · receipt: '+esc(st.receipt)
      +(st.note?'<br><small>'+esc(st.note)+'</small>':'')+'</li>').join('')+'</ol>'
    +'<small>Honest limit: comments cannot be pre-scheduled — they drop immediately after the main post is live. '
    +'Permalink, CTA comment ID and thread comment IDs are receipt fields in the package; clicks/leads attribute to '+esc(pkg.emb)+'. Auto-send OFF.</small></details>';
}
function flagPill(p){
  const v=validateGenerated(p);
  const cls=v.flag==='compliant'?'ok':'bad';
  const label=v.flag==='compliant'?'Template compliant ✓':v.flag==='over-limit'?'Over-limit — park for trim':v.flag==='needs-package-fix'?'Package fix needed':'Needs destination';
  return `<span class="pill ${cls}" title="${esc(v.reason)}">${label}</span>`;
}
function flagCounts(rows){
  const c={compliant:0,'over-limit':0,'needs-destination':0,'needs-package-fix':0};
  rows.forEach(p=>c[validateGenerated(p).flag]++);
  return `<span class="pill ok">${c.compliant} template compliant</span> `
    +`<span class="pill bad">${c['over-limit']} over-limit — park for trim</span> `
    +`<span class="pill bad">${c['needs-package-fix']} package fix needed</span> `
    +`<span class="pill bad">${c['needs-destination']} needs destination</span>`;
}
function openComposer(){
  let draft={}; try{ draft=JSON.parse(localStorage.getItem('edos_composer_draft')||'{}'); }catch{}
  let openGroup=null, selGroup=null, selId=null, liveIds={};
  const row=(icon,label,status,note,control)=>`<div class="composer-row">
    <span class="composer-ic">${toolIcon(icon)}</span>
    <span class="composer-main"><strong>${label}</strong> <span class="pill ${status==='Ready'?'ok':status==='Gated'?'bad':'navy'}">${status}</span>
    <small>${note}</small>${control||''}</span></div>`;
  const toggle=(id,label,on)=>`<label class="switch"><input type="checkbox" id="${id}" ${on?'checked':''}>
    <span aria-hidden="true"></span>${label}</label>`;
  const counter=id=>`<p class="char-count" id="${id}" aria-live="polite"></p>`;
  const mediaRow=label=>row('creative',label,'Preview + secure upload gated',
    'Drop an image/video here or choose a file to test the live local preview. Local preview is not a stored asset and cannot be sent to Approvals until authenticated Storage is enabled.',
    `<div class="media-drop" id="cmp-drop" role="group" aria-label="Media drop zone">
       <label class="media-pick">Choose image or video <input id="cmp-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"></label>
       <span class="media-drop-hint">or drag a file onto this area · image/video · max 25 MB</span>
       <div id="cmp-media-workbench" class="media-workbench" aria-live="polite"><span class="media-empty">No media selected. The destination preview uses its template placeholder.</span></div>
       <div class="media-controls" id="cmp-media-controls" hidden>
         <label>Zoom <input id="cmp-media-zoom" type="range" min="100" max="200" value="100"></label>
         <label>Horizontal <input id="cmp-media-x" type="range" min="0" max="100" value="50"></label>
         <label>Vertical <input id="cmp-media-y" type="range" min="0" max="100" value="50"></label>
         <button type="button" id="cmp-media-reset">Reset crop</button>
         <button type="button" id="cmp-media-remove">Remove media</button>
       </div>
       <label>or choose from private Media Library <select id="cmp-library"><option value="">— none —</option></select></label>
       <label>or hosted media URL (HTTPS) <input id="cmp-link" type="url" placeholder="https://…"></label>
       <span id="cmp-media-note" aria-live="polite"></span>
       <p><button type="button" class="tool" id="cmp-upload-test">Controlled staging upload test — no post created</button></p>
       <span id="cmp-upload-test-out" aria-live="polite"></span>
     </div>`);
  const pickerHTML=()=>{
    if(!selGroup) return `<div class="dest-picker dest-platform-step" role="group" aria-label="Choose a platform">
      <p class="dest-step"><strong>1 · Choose a platform</strong> <small>Choose the channel first. You will only see destinations for that platform.</small></p>
      <div class="dest-platform-grid">${CREATE_GROUPS.map(g=>`<button type="button" class="dest-platform-card" data-dest-group="${g.id}">
        ${brandIcon(g.id,40)}<span><strong>${esc(g.label)}</strong><small>${esc(g.note)}</small></span><span aria-hidden="true">→</span></button>`).join('')}</div></div>`;
    const g=CREATE_GROUPS.find(x=>x.id===selGroup);
    if(selId){ const chosen=g.destinations.find(d=>d.id===selId);
      return `<div class="dest-picker dest-selected-step" role="group" aria-label="Selected destination">
        <p class="dest-step"><strong>2 · Destination selected</strong></p>
        <div class="dest-row is-selected dest-selected-summary">${destIcon(g.id,34)}<span><strong>${esc(chosen.name)}</strong><small>${esc(g.label)} · ${esc(chosen.sub)}</small></span><span class="dest-check" aria-hidden="true">✓</span></div>
        <button type="button" class="tool" data-change-destination>Change destination</button>
      </div>`;
    }
    return `<div class="dest-picker dest-destination-step" role="group" aria-label="Choose a destination">
      <button type="button" class="tool dest-back-platform" data-back-platform>← All platforms</button>
      <p class="dest-step"><strong>2 · Choose a destination</strong> <small>${esc(g.label)} · ${esc(g.note)}</small></p>
      <div class="dest-list dest-list-focused">${g.destinations.map(d=>`<button type="button" class="dest-row ${selId===d.id?'is-selected':''}"
        data-dest="${d.id}" data-dest-of="${g.id}" aria-pressed="${selId===d.id}"
        title="Create for ${esc(d.name)}">${destIcon(g.id,34)}
        <span><strong>${esc(d.name)}</strong><small>${esc(d.sub)}${liveIds[d.id]?' · live channel '+esc(liveIds[d.id]):''}</small></span>
        ${d.badge?`<span class="pill ${d.verified===true||d.route==='vercel'?'ok':d.verified===false||d.route==='netlify-blocked'||d.route==='youtube-api-gated'||d.gated?'bad':'navy'}">${esc(d.badge)}</span>`:''}
        <span class="dest-check" aria-hidden="true">${selId===d.id?'✓':''}</span></button>`).join('')}</div></div>`;
  };
  const templateHTML=()=>{
    const g=CREATE_GROUPS.find(x=>x.id===selGroup);
    if(!selGroup||!selId||!g) return `<section class="composer-step-empty"><strong>3 · Your composer will appear here</strong><p>Select a platform, then one destination. The matching format and editor will load here.</p></section>`;
    const d=g.destinations.find(x=>x.id===selId);
    if(!d) return `<section class="composer-step-empty"><strong>3 · Your composer will appear here</strong><p>Select a platform, then one destination. The matching format and editor will load here.</p></section>`;
    if(selGroup==='facebook') return `<p class="dest-step"><strong>3 · Facebook post — choose format, compose, preview</strong> <small>${esc(d.name)} · media 4:5 portrait / 1.91:1 link / 1:1 / 9:16 reel</small></p>
    <label>Format tag (weekly mix rotation) <select id="cmp-format">${FORMAT_TAGS.filter(f=>['thread','long-authority','single-image-hook','carousel','reel-20s','question','post'].includes(f.id)).map(f=>`<option value="${f.id}" ${(draft.format||'post')===f.id?'selected':''}>${esc(f.label)}</option>`).join('')}</select></label>
    <label class="sr" for="cmp-text">Main post text</label>
    <textarea id="cmp-text" rows="7" placeholder="AI CHIEF PRIEST, what's the value today? Main hook post — approval covers the whole package below as ONE item.">${esc(draft.text||'')}</textarea>
    ${counter('cmp-count')}
    <div id="cmp-thread-wrap" ${(draft.format||'post')==='thread'?'':'hidden'}>
    <label>Thread comments — separate each with ---COMMENT--- (5–10, auto-numbered 1/N..N/N)
    <textarea id="cmp-comments" rows="8" placeholder="First thread point…&#10;---COMMENT---&#10;Second point…">${esc(draft.comments||'')}</textarea></label>
    <p class="char-count" id="cmp-thread-count" aria-live="polite"></p></div>
    <section id="cmp-carousel-wrap" class="carousel-editor" ${(draft.format||'post')==='carousel'?'':'hidden'} aria-label="Carousel slide editor">
      <h3>Carousel slide-by-slide editor</h3>
      <p class="muted">Edit each card independently. Three slides are required in this first editor slice; the cover is slide 1.</p>
      ${[1,2,3].map(n=>`<article class="carousel-slide-edit"><strong>Slide ${n}${n===1?' · Cover':''}</strong><label class="sr" for="cmp-slide-${n}">Slide ${n} copy</label><textarea id="cmp-slide-${n}" data-carousel-slide="${n}" rows="3" maxlength="220" placeholder="${n===1?'Cover hook — concise and clear':'One idea for this slide'}">${esc((draft.carouselSlides||[])[n-1]||'')}</textarea><small class="carousel-slide-count" data-slide-count="${n}">0 / 220</small></article>`).join('')}
      <p id="cmp-carousel-status" class="char-count" aria-live="polite"></p>
    </section>
    <label>First-comment CTA (Month 1) <select id="cmp-cta-kind">
      ${CTA_MONTH1.map(c=>`<option value="${c.id}" ${(draft.ctaKind||ctaRotation(d.id,0))===c.id?'selected':''}>${esc(c.label)}</option>`).join('')}
    </select></label>
    <label>Keyword (keyword CTA → funnel/CRM) <select id="cmp-keyword">${CTA_KEYWORDS.map(k=>`<option ${(draft.keyword||pageKeyword(d.id))===k?'selected':''}>${k}</option>`).join('')}</select></label>
    <p><small>CTA rotation for this Page: ${[0,1,2,3].map(k=>ctaRotation(d.id,k)).join(' → ')}. Month 1: no selling. Month 2–3 sales CTAs remain locked and are intentionally hidden here. Pin where Meta API allows, otherwise manual pin. Trackable EMB ref is attached automatically.</small></p>
    ${previewToggle()}<div id="cmp-preview" aria-live="polite"></div>
    <p><button type="button" class="tool" id="cmp-mock" title="Sandbox mock of main → CTA → comments — publishes nothing">${toolIcon('approve')}<span>Mock publish sequence (sandbox)</span></button>
    <span id="cmp-mock-out" aria-live="polite"></span></p>
    <div class="composer-rows">
    ${mediaRow('Photo / video')}
    <details class="composer-advanced"><summary><strong>Advanced options</strong> — tag, feeling, check-in, live, background, crosspost</summary>
    ${row('comment','Tag people','Gated',
      'Native personal tagging is not available via the Page API. Intent only — mentor naming/tagging only after you confirm the person/handle.',
      `<label>Tag intent (names/handles, for approval pack) <input id="cmp-tags" placeholder="e.g. @handle — confirm before any naming" value="${esc(draft.tags||'')}"></label>`)}
    ${row('like','Feeling / activity','Intent only','Becomes a visible line in the exact copy/preview — nothing more.',
      `<label>Feeling / activity line <input id="cmp-feeling" placeholder="e.g. feeling grateful — building in Oshodi" value="${esc(draft.feeling||'')}"></label>`)}
    ${row('globe','Check in','Intent only','Place line in the exact copy/preview. Native Graph place check-in is unverified — not claimed.',
      `<label>Place <input id="cmp-place" value="${esc(draft.place||'133 Oshodi Road, Oshodi, Lagos')}"></label>
       ${toggle('cmp-place-on','Show place line in copy',draft.placeOn!==false)}`)}
    ${row('creative','Live video','Gated','Live Video API permission deliberately skipped; live is not built. No fake button.',
      `<button type="button" class="tool" id="cmp-live" aria-disabled="true" title="Live video is gated — see note">${toolIcon('hold')}<span>Live video — gated</span></button>`)}
    ${row('creative','Background colour','Preview only','Picks our creative-poster background (Embassey petal/neon palette).',
      `<span class="swatches" role="radiogroup" aria-label="Creative background colour">${COMPOSER_BG.map(([name,hex])=>
        `<button type="button" class="swatch" data-bg="${hex}" role="radio" aria-checked="${(draft.bg||COMPOSER_BG[0][1])===hex}"
          title="${name}" aria-label="${name}" style="background:${hex}"></button>`).join('')}</span>`)}
    ${row('share','Instagram crosspost','Gated','Login/assignment pending. Intent only — never claims posted.',toggle('cmp-ig','Instagram intent',!!draft.ig))}
    ${row('share','Threads crosspost','Gated','Not connected. Intent only — never claims posted.',toggle('cmp-threads','Threads intent',!!draft.threads))}
    </details>
    ${row('approve','AI label','Ready','Disclosure control, default ON. The line is in the exact copy approval covers.',toggle('cmp-ai','AI-generated media disclosure',draft.ai!==false))}
    </div>`;
    if(selGroup==='google') return `<p class="dest-step"><strong>3 · Google post — choose format, compose, preview</strong> <small>${esc(d.name)} · one category, all 4 listings</small></p>
    ${d.verified?'':'<p class="notice" role="note"><strong>Unverified listing — publish gated.</strong> This can be drafted and approved here; it cannot publish until the listing is verified.</p>'}
    <label>Post type <select id="cmp-gtype"><option>What’s new</option><option>Event</option><option>Offer</option></select></label>
    <label class="sr" for="cmp-text">Google post text</label>
    <textarea id="cmp-text" rows="5" placeholder="What’s new at Embassey? 150–300 characters recommended, 1,500 hard limit.">${esc(draft.gtext||'')}</textarea>
    ${counter('cmp-count')}<div id="cmp-preview" aria-live="polite"></div>
    <div class="composer-rows">
    ${mediaRow('Photo')}
    ${row('share','Call-to-action button','Ready','Google button under the post. Call uses the listing phone; the others need a link.',
      `<label>Button <select id="cmp-cta"><option>None</option><option>Learn more</option><option>Call</option><option>Book</option><option>Order</option><option>Sign up</option></select></label>
       <label>Button link (required except Call/None) <input id="cmp-cta-url" type="url" placeholder="https://…"></label>`)}
    ${row('globe','Event / offer dates','Optional','For Event and Offer posts. Dates travel inside the approval pack.',
      `<label>Start <input id="cmp-start" type="date"></label><label>End <input id="cmp-end" type="date"></label>`)}
    </div>`;
    if(selGroup==='youtube') return `<p class="dest-step"><strong>3 · YouTube package — choose format, compose, preview</strong> <small>AI CHIEF PRIEST TV @AIChiefPriestTV · PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)</small></p>
    <p class="notice" role="note"><strong>Public gated — honest.</strong> YouTube OAuth connected, stats verified 29 Dec 2026 (Analytics 28d: 3 views · 6 min · 2:01 avg · 0 gained/lost; Data API returned 0/0/0, discrepancy noted). Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.
    This builds the full package for exact-text + exact-visual approval (batch 25, auto-send OFF); it uploads, publishes and schedules nothing, and spends nothing. No channel edits from here.</p>
    <label>Format <select id="cmp-yt-format">
      <option value="youtube-long" ${(draft.ytFormat||'youtube-long')==='youtube-long'?'selected':''}>Long video — thumbnail 16:9</option>
      <option value="youtube-shorts" ${draft.ytFormat==='youtube-shorts'?'selected':''}>Shorts — 9:16, ≤3 minutes</option></select></label>
    <label>Video title (hard limit 100) <input id="cmp-yt-title" placeholder="Hook + keyword up front — 100 characters max" value="${esc(draft.ytTitle||'')}"></label>
    ${counter('cmp-yt-title-count')}
    <label class="sr" for="cmp-text">Description</label>
    <textarea id="cmp-text" rows="7" placeholder="Description — value first, then chapters, links and credits. 5,000 characters hard limit.">${esc(draft.ytDesc||'')}</textarea>
    ${counter('cmp-count')}
    <label>Tags (comma-separated, relevant only — no stuffing) <input id="cmp-yt-tags" placeholder="AI education Nigeria, Embassey, AI CHIEF PRIEST" value="${esc(draft.ytTags||'')}"></label>
    <label>Chapters (one per line, start 00:00) <textarea id="cmp-yt-chapters" rows="4" placeholder="00:00 Intro&#10;01:30 The problem&#10;04:00 The system">${esc(draft.ytChapters||'00:00 Intro')}</textarea></label>
    <label>Planned duration seconds (Shorts must be ≤180) <input id="cmp-yt-duration" type="number" min="1" max="180" placeholder="e.g. 45" value="${esc(draft.ytDuration||'')}"></label>
    <p class="char-count" id="cmp-yt-duration-count" aria-live="polite"></p>
    <label>Pinned comment CTA — banks traffic, Month 1 no selling <select id="cmp-yt-pinned">
      ${YT_PINNED_CTA.map(c=>`<option value="${c.id}" ${(draft.ytPinned||'subscribe-whatsapp')===c.id?'selected':''}>${esc(c.label)}</option>`).join('')}</select></label>
    <label>AI-use disclosure declaration <select id="cmp-yt-disclosure">
      ${YT_DISCLOSURE.map(c=>`<option value="${c.id}" ${(draft.ytDisclosure||'no-realistic-ai')===c.id?'selected':''}>${esc(c.label)}</option>`).join('')}</select></label>
    <p><small>Compliance gate: originality/inauthentic-content rules, no reused viral words/visuals/music/likeness, NO income guarantee, exact credential titles. Thumbnail 16:9 (Shorts cover 9:16) with AI CHIEF PRIEST tag + stored image prompt ships alongside for exact-visual approval; Moses QA ≥95.</small></p>
    <div id="cmp-preview" aria-live="polite"></div>
    <div class="composer-rows">
    ${mediaRow('Thumbnail / Shorts cover')}
    ${row('approve','AI label','Ready','Disclosure declaration travels inside the exact package approval covers.',toggle('cmp-ai','AI-generated media disclosure',draft.ai!==false))}
    </div>`;
    if(['tiktok','x','telegram','whatsapp'].includes(selGroup)) return `<p class="dest-step"><strong>3 · ${esc(g.label)} post — compose and preview</strong> <small>${esc(d.name)} · unified strategy: story hook → pain → need → solution → proof → one CTA</small></p>
    <p class="notice" role="note"><strong>Manual gate.</strong> ${esc(d.gated||'Draft/approval only.')} This builds the package for exact-text + exact-visual approval (batch 25, auto-send OFF); it publishes/sends/schedules nothing.</p>
    <label class="sr" for="cmp-text">Exact post text</label>
    <textarea id="cmp-text" rows="6" placeholder="Open inside a real moment. Name the pain. Communicate the need. Then the solution, exact proof, one CTA. No generic.">${esc(draft.socialText||'')}</textarea>
    ${counter('cmp-count')}<div id="cmp-preview" aria-live="polite"></div>
    <div class="composer-rows">${mediaRow('Cover / poster image')}
    ${row('approve','AI label','Ready','Realistic AI media labelled in-app; disclosure travels in the exact package.',toggle('cmp-ai','AI-generated media disclosure',draft.ai!==false))}
    </div>`;
    return `<p class="dest-step"><strong>3 · Website article — compose and preview</strong> <small>${esc(d.name)} · ${esc(d.sub)}</small></p>
    ${d.route==='netlify-blocked'?'<p class="notice" role="note"><strong>Netlify route blocked — wrong account.</strong> Draft and approval only here; publishing waits for the right Netlify account. Energy stays on Lovable, never Netlify.</p>':''}
    <label>Headline <input id="cmp-headline" placeholder="The exact headline" value="${esc(draft.headline||'')}"></label>
    <label>Slug (auto from headline, editable) <input id="cmp-slug" placeholder="auto-slug"></label>
    <label class="sr" for="cmp-text">Article body</label>
    <textarea id="cmp-text" rows="8" placeholder="Article body — reader first, search engines second.">${esc(draft.atext||'')}</textarea>
    ${counter('cmp-count')}<div id="cmp-preview" aria-live="polite"></div>
    <div class="composer-rows">
    ${mediaRow('Hero image')}
    ${row('creative','SEO title','Ready','Search-result title, ~60 characters.',
      `<label>SEO title <input id="cmp-seo" placeholder="~60 characters"></label>${counter('cmp-seo-count')}`)}
    ${row('copy','Meta description','Ready','Search-result summary, ~155 characters.',
      `<label>Meta description <textarea id="cmp-meta" rows="2" placeholder="~155 characters"></textarea></label>${counter('cmp-meta-count')}`)}
    ${row('approve','AEO answer block','Ready','One direct answer AI/search can lift verbatim.',
      `<label>Quick answer <textarea id="cmp-answer" rows="2" placeholder="Direct answer in 1–3 sentences"></textarea></label>`)}
    ${row('globe','GEO entity facts','Ready','Named facts: who, where, what — Embassey, Oshodi, Lagos, offers. No invented proof.',
      `<label>Key facts <textarea id="cmp-facts" rows="2" placeholder="e.g. Embassey Digital & Tech Academy · 133 Oshodi Road, Oshodi, Lagos"></textarea></label>`)}
    ${row('share','Internal links + UTM','Intent only','Recorded in the approval pack; wired at publish, preview-first.',
      `<label>Internal links (one per line) <textarea id="cmp-links" rows="2" placeholder="/academy"></textarea></label>
       <label>UTM (source/medium/campaign) <input id="cmp-utm" placeholder="utm_source=website&utm_medium=article&utm_campaign=month1"></label>`)}
    </div>`;
  };
  openSheetHTML('Create post — choose destination', `
    <div class="composer"><div id="cmp-picker">${pickerHTML()}</div>
    <div id="cmp-template">${templateHTML()}</div>
    <p id="cmp-msg" aria-live="polite"></p>
    <nav class="tool-bar tool-bar-end" aria-label="Composer decision">
      <button type="button" class="tool tool-approve btn-primary" id="cmp-send" title="Insert as awaiting approval — posts and schedules nothing">${toolIcon('approve')}<span>Send to Approvals</span></button>
      <button type="button" class="tool" id="cmp-draft" title="Save this draft intent on this device only">${toolIcon('copy')}<span>Save draft</span></button>
      <button type="button" class="tool" id="cmp-hold" title="Hold and go back — draft stays on this device">${toolIcon('hold')}<span>Hold / back</span></button>
    </nav>
    <small>Output lands in Approvals for exact-text + exact-visual review (batch 25, auto-send OFF, dedupe — never re-import).
    Scheduling/publishing is a separate gate after your yes. Month 1: no selling. No Facebook personal login.</small>
    </div>`,
  sh=>{
    const $c=id=>sh.querySelector('#'+id);
    let bg=draft.bg||COMPOSER_BG[0][1], slugTouched=false, selectedMedia=null, mediaObjectUrl=null, mediaCrop={zoom:100,x:50,y:50}, selectedLibraryId=null;
    const dest=()=>CREATE_GROUPS.find(g=>g.id===selGroup).destinations.find(d=>d.id===selId);
    const channelId=()=>liveIds[selId]||selId;
    const val=id=>$c(id)?$c(id).value.trim():'';
    const checked=id=>!!($c(id)&&$c(id).checked);
    const mediaOn=()=>!!(selectedMedia||($c('cmp-file')&&$c('cmp-file').files[0])||val('cmp-link'));
    function fields(){
      if(selGroup==='facebook'){ const lines=[val('cmp-text')];
        if(val('cmp-feeling')) lines.push('— '+val('cmp-feeling'));
        if(checked('cmp-place-on')&&val('cmp-place')) lines.push(val('cmp-place'));
        if(checked('cmp-ai')) lines.push('AI-generated media — disclosed.');
        const main=lines.filter(Boolean).join('\n\n');
        const fmt=val('cmp-format')||'post';
        const comments=fmt==='thread'
          ? val('cmp-comments').split(/---COMMENT---/).map(c=>c.trim()).filter(Boolean) : [];
        const carouselSlides=fmt==='carousel'?[1,2,3].map(n=>val('cmp-slide-'+n)).filter(Boolean):[];
        const pkg=buildFbPackage({main,comments,format:fmt,destId:selId,destName:dest().name,
          ctaKind:val('cmp-cta-kind')||ctaRotation(selId,0),keyword:val('cmp-keyword')||pageKeyword(selId)});
        const carouselBlock=fmt==='carousel'?'\n\n--- CAROUSEL SLIDES (exact approved sequence) ---\n'+carouselSlides.map((x,i)=>(i+1)+'. '+x).join('\n'):'';
        return {body:pkg.body+carouselBlock,pkg,main,title:(val('cmp-text').split('\n')[0]||'Composer post').slice(0,80),
          format:fmt,countKind:'facebook',countLen:main.length,
          threadCount:comments.length,threadOk:fmt!=='thread'||(comments.length>=5&&comments.length<=10),
          carouselSlides,carouselOk:fmt!=='carousel'||carouselSlides.length===3}; }
      if(selGroup==='google'){ const d=dest(), cta=val('cmp-cta')||'None';
        const lines=[val('cmp-text')];
        if(cta!=='None') lines.push('Button: '+cta+(val('cmp-cta-url')?' — '+val('cmp-cta-url'):''));
        if(val('cmp-start')||val('cmp-end')) lines.push((val('cmp-gtype')||'What’s new')+': '+(val('cmp-start')||'…')+' → '+(val('cmp-end')||'…'));
        if(!d.verified) lines.push('UNVERIFIED listing — publish gated, draft/approval only.');
        lines.push(mediaSectionText({platform:'google',format:'post',destId:selId,destName:d.name,main:val('cmp-text')}));
        return {body:lines.filter(Boolean).join('\n\n'),title:(val('cmp-text').split('\n')[0]||'Google post').slice(0,80),
          format:'google-post',countKind:'google',countLen:val('cmp-text').length}; }
      if(selGroup==='youtube'){ const fmt=val('cmp-yt-format')||'youtube-long';
        const pkg=buildYtPackage({format:fmt,title:val('cmp-yt-title'),description:val('cmp-text'),
          tags:val('cmp-yt-tags'),chapters:val('cmp-yt-chapters'),pinnedKind:val('cmp-yt-pinned'),
          disclosure:val('cmp-yt-disclosure'),durationSec:val('cmp-yt-duration')||null,destId:selId});
        return {body:pkg.body,ytPkg:pkg,title:(val('cmp-yt-title')||'YouTube package').slice(0,100),
          format:fmt,countKind:'youtubeDesc',countLen:val('cmp-text').length,
          ytTitleLen:val('cmp-yt-title').length,ytDuration:+val('cmp-yt-duration')||null,
          ytErrs:validateYtPackage(pkg)}; }
      if(['tiktok','x','telegram','whatsapp'].includes(selGroup)){ const d=dest();
        const fmt=selGroup==='tiktok'?'tiktok-video':selGroup+'-post';
        const lines=[val('cmp-text')];
        if(checked('cmp-ai')) lines.push('AI-generated media — disclosed.');
        lines.push(mediaSectionText({platform:selGroup,format:fmt,destId:selId,destName:d.name,main:val('cmp-text')}));
        return {body:lines.filter(Boolean).join('\n\n'),title:(val('cmp-text').split('\n')[0]||d.name).slice(0,80),
          format:fmt,countKind:selGroup,countLen:val('cmp-text').length}; }
      const d=dest(), slug=val('cmp-slug')||slugify(val('cmp-headline'));
      const lines=[val('cmp-headline'),val('cmp-text')];
      if(val('cmp-answer')) lines.push('Quick answer: '+val('cmp-answer'));
      if(val('cmp-facts')) lines.push('Key facts: '+val('cmp-facts'));
      lines.push('Slug: /'+slug);
      if(val('cmp-seo')) lines.push('SEO title: '+val('cmp-seo'));
      if(val('cmp-meta')) lines.push('Meta description: '+val('cmp-meta'));
      if(val('cmp-links')) lines.push('Internal links: '+val('cmp-links').replace(/\n+/g,', '));
      if(val('cmp-utm')) lines.push('UTM: '+val('cmp-utm'));
      if(d.route==='netlify-blocked') lines.push('NETLIFY ROUTE BLOCKED (wrong account) — draft/approval only.');
      lines.push(mediaSectionText({platform:'website',format:'post',destId:selId,destName:d.name,
        title:val('cmp-headline'),main:val('cmp-text')}));
      return {body:lines.filter(Boolean).join('\n\n'),title:(val('cmp-headline')||'Website article').slice(0,80),
        format:'article',countKind:null,countLen:val('cmp-text').length,slug};
    }
    function setCounter(id,kind,len){ const el=$c(id); if(!el) return null;
      const s=charStatus(kind,len); el.textContent=s.msg; el.className='char-count is-'+s.state; return s; }
    function draw(){
      if(!selGroup||!selId) return;
      const f=fields(), d=dest();
      if(!d) return;
      let status=null;
      if(f.countKind) status=setCounter('cmp-count',f.countKind,f.countLen);
      else if($c('cmp-count')){ $c('cmp-count').textContent=f.countLen.toLocaleString()+' characters · no hard platform limit for a website article — quality and the SEO guides below rule.';
        $c('cmp-count').className='char-count is-ok'; }
      let ytStatus=null;
      if(selGroup==='youtube'){ ytStatus=setCounter('cmp-yt-title-count','youtubeTitle',f.ytTitleLen||0);
        const dc=$c('cmp-yt-duration-count');
        if(dc){ const shorts=f.format==='youtube-shorts';
          dc.textContent=!shorts?'Long video — no 3-minute cap. Thumbnail 16:9.'
            :f.ytDuration&&f.ytDuration>180?'Shorts over 3 minutes ('+f.ytDuration+'s) — must be ≤180s. Save to Approvals is blocked.'
            :'Shorts 9:16, ≤3 minutes'+(f.ytDuration?' · planned '+f.ytDuration+'s ✓':' · add planned duration seconds')+'.';
          dc.className='char-count '+((shorts&&f.ytDuration>180)?'is-over':'is-ok'); } }
      if($c('cmp-seo-count')) setCounter('cmp-seo-count','seoTitle',val('cmp-seo').length);
      if($c('cmp-meta-count')) setCounter('cmp-meta-count','metaDesc',val('cmp-meta').length);
      const send=$c('cmp-send');
      const wrap=$c('cmp-thread-wrap');
      if(wrap) wrap.hidden=(val('cmp-format')||'post')!=='thread';
      const tc=$c('cmp-thread-count');
      const carouselWrap=$c('cmp-carousel-wrap');
      if(carouselWrap) carouselWrap.hidden=(val('cmp-format')||'post')!=='carousel';
      if(tc&&f.threadCount!==undefined){ tc.textContent=f.threadOk
          ? f.threadCount+' thread comments — numbered 1/'+f.threadCount+'..'+f.threadCount+'/'+f.threadCount+', package counts as ONE batch item.'
          : f.threadCount+' thread comments — a thread needs 5–10. Add or remove comments; Save to Approvals is blocked.';
        tc.className='char-count '+(f.threadOk?'is-ok':'is-over'); }
      if(carouselWrap){ [1,2,3].forEach(n=>{const c=carouselWrap.querySelector('[data-slide-count="'+n+'"]');if(c)c.textContent=val('cmp-slide-'+n).length+' / 220';});
        const cs=$c('cmp-carousel-status');if(cs){cs.textContent=f.carouselOk?'3 editable slides ready — slide order is fixed and included in the exact approval package.':'Carousel requires three non-empty slides.';cs.className='char-count '+(f.carouselOk?'is-ok':'is-over');}}

      if(selGroup==='youtube'&&((ytStatus&&ytStatus.over)||(status&&status.over)
          ||(f.format==='youtube-shorts'&&f.ytDuration>180))){
        send.disabled=true; send.title='YouTube hard limit exceeded — title ≤100, description ≤5,000, Shorts ≤180s'; }
      else if(status&&status.over){ send.disabled=true; send.title='Over the hard limit — shorten the text to save to Approvals'; }
      else if(f.threadOk===false){ send.disabled=true; send.title='Thread needs 5–10 comments'; }
      else if(f.carouselOk===false){ send.disabled=true; send.title='Carousel needs three non-empty slide cards'; }
      else { send.disabled=false; send.title='Insert as awaiting approval — posts and schedules nothing'; }
      const pv=$c('cmp-preview'); if(!pv) return;
      if(selGroup==='facebook') pv.innerHTML=fbPackagePreview({channel_id:channelId(),
        title:f.title,body:val('cmp-text')?f.body:buildFbPackage({main:'Your exact words will preview here, large and A4-fit.',
          comments:f.pkg?f.pkg.comments:[],format:f.format,destId:selId,destName:d.name,
          ctaKind:f.pkg?f.pkg.ctaKind:undefined,keyword:f.pkg?f.pkg.keyword:undefined}).body,
        format:f.format,originator:'Create post · '+d.name,status:'awaiting',
        media_id:mediaOn()?'pending':null},bg);
      else if(selGroup==='youtube') pv.innerHTML=youtubePreview(d,{format:f.format,
        title:val('cmp-yt-title'),description:val('cmp-text'),tags:val('cmp-yt-tags'),
        chapters:val('cmp-yt-chapters'),pinned:f.ytPkg?f.ytPkg.pinned:'',
        disclosure:f.ytPkg?f.ytPkg.disclosure:'',media:mediaOn()});
      else if(['tiktok','x','telegram','whatsapp'].includes(selGroup)) pv.innerHTML=socialPreview(d,{text:val('cmp-text'),media:mediaOn()},selGroup);
      else if(selGroup==='google') pv.innerHTML=googlePreview(d,{text:val('cmp-text'),cta:val('cmp-cta'),
        url:val('cmp-cta-url'),type:val('cmp-gtype'),start:val('cmp-start'),end:val('cmp-end'),media:mediaOn()});
      else pv.innerHTML=articlePreview(d,{headline:val('cmp-headline'),body:val('cmp-text'),slug:f.slug,
        answer:val('cmp-answer'),facts:val('cmp-facts'),media:mediaOn()});
      const contractPlatform=selGroup==='website'?'website':selGroup;
      const contractFormat=selGroup==='google'?'post':selGroup==='website'?'article':f.format||'post';
      const previewContract=globalThis.EDOS_CREATIVE_REGISTRY?.resolve(contractPlatform,contractFormat);
      pv.insertAdjacentHTML('afterbegin',`<section class="creative-contract" aria-label="Platform format preview contract">
        <div><strong>${esc(d.name)} · ${esc(formatLabel(contractFormat))}</strong><span>${esc(contractPlatform)} / ${esc(contractFormat)} · ${esc(previewContract?.aspect||'unknown')} aspect</span></div>
        <p>Editor: <code>${esc(previewContract?.editor||'unsupported')}</code> · Preview: <code>${esc(previewContract?.preview||'unsupported')}</code></p>
        <small>Format checks: ${esc((previewContract?.checks||[]).join(' · '))}</small>
      </section>`);
      if(selGroup==='facebook'&&f.format==='carousel'){
        pv.insertAdjacentHTML('beforeend',`<section class="carousel-preview" aria-label="Carousel slide preview"><h3>Carousel preview · 3 slides</h3><div class="carousel-preview-track">${f.carouselSlides.map((copy,i)=>`<article class="carousel-preview-card"><small>SLIDE ${i+1} / 3</small><p>${esc(copy)}</p></article>`).join('')}</div></section>`);
      }
      if(selectedMedia && mediaObjectUrl){
        const isVideo=selectedMedia.type.startsWith('video/');
        pv.insertAdjacentHTML('beforeend',isVideo
          ? `<div class="creative-live-slot"><strong>Selected video · local preview</strong><video class="creative-live-media" controls playsinline preload="metadata" src="${mediaObjectUrl}"></video></div>`
          : `<div class="creative-live-slot"><strong>Selected image · destination preview</strong><img class="creative-live-media" alt="Selected image in destination preview" src="${mediaObjectUrl}" style="object-position:${mediaCrop.x}% ${mediaCrop.y}%;transform:scale(${mediaCrop.zoom/100})"></div>`);
      }
      const workbench=$c('cmp-media-workbench'), controls=$c('cmp-media-controls');
      if($c('cmp-media-zoom')) $c('cmp-media-zoom').value=mediaCrop.zoom;
      if($c('cmp-media-x')) $c('cmp-media-x').value=mediaCrop.x;
      if($c('cmp-media-y')) $c('cmp-media-y').value=mediaCrop.y;
      if(workbench){
        if(selectedMedia && mediaObjectUrl){
          const isVideo=selectedMedia.type.startsWith('video/');
          workbench.innerHTML=(isVideo
            ? `<video class="media-live-preview" controls playsinline preload="metadata" src="${mediaObjectUrl}"></video>`
            : `<img class="media-live-preview" alt="Selected media local preview" src="${mediaObjectUrl}" style="object-fit:cover;transform:scale(${mediaCrop.zoom/100});object-position:${mediaCrop.x}% ${mediaCrop.y}%">`)
            +`<small>${esc(selectedMedia.name)} · ${(selectedMedia.size/1048576).toFixed(2)} MB · local preview only · not uploaded</small>`;
          if(controls) controls.hidden=isVideo;
        }else{
          workbench.innerHTML='<span class="media-empty">No media selected. The destination preview uses its template placeholder.</span>';
          if(controls) controls.hidden=true;
        }
      }
    }
    function saveDraft(){ try{ localStorage.setItem('edos_composer_draft',JSON.stringify({
      text:selGroup==='facebook'?val('cmp-text'):draft.text||'',socialText:['tiktok','x','telegram','whatsapp'].includes(selGroup)?val('cmp-text'):draft.socialText||'',gtext:selGroup==='google'?val('cmp-text'):draft.gtext||'',
      atext:selGroup==='website'?val('cmp-text'):draft.atext||'',headline:val('cmp-headline')||draft.headline||'',
      tags:val('cmp-tags'),feeling:val('cmp-feeling'),place:val('cmp-place'),placeOn:checked('cmp-place-on'),
      ig:checked('cmp-ig'),threads:checked('cmp-threads'),ai:$c('cmp-ai')?checked('cmp-ai'):draft.ai!==false,bg,
      format:val('cmp-format')||draft.format||'post',comments:val('cmp-comments')||draft.comments||'',
      carouselSlides:[1,2,3].map(n=>val('cmp-slide-'+n)||((draft.carouselSlides||[])[n-1]||'')),
      ctaKind:val('cmp-cta-kind')||draft.ctaKind||'',keyword:val('cmp-keyword')||draft.keyword||'',
      ytFormat:val('cmp-yt-format')||draft.ytFormat||'youtube-long',ytTitle:val('cmp-yt-title')||draft.ytTitle||'',
      ytDesc:selGroup==='youtube'?val('cmp-text'):draft.ytDesc||'',ytTags:val('cmp-yt-tags')||draft.ytTags||'',
      ytChapters:val('cmp-yt-chapters')||draft.ytChapters||'',ytDuration:val('cmp-yt-duration')||draft.ytDuration||'',
      ytPinned:val('cmp-yt-pinned')||draft.ytPinned||'',ytDisclosure:val('cmp-yt-disclosure')||draft.ytDisclosure||''})); }catch{} }
    function bindTemplate(){
      sh.querySelectorAll('#cmp-template input,#cmp-template textarea,#cmp-template select')
        .forEach(el=>el.addEventListener('input',()=>{ if(el.id==='cmp-slug') slugTouched=true;
          if(el.id==='cmp-headline'&&!slugTouched&&$c('cmp-slug')) $c('cmp-slug').value=slugify(el.value);
          saveDraft(); draw(); }));
      sh.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{ bg=b.dataset.bg;
        sh.querySelectorAll('[data-bg]').forEach(x=>x.setAttribute('aria-checked',x===b)); saveDraft(); draw(); });
      const fileInput=$c('cmp-file'), drop=$c('cmp-drop');
      function chooseLocalMedia(file){
        const note=$c('cmp-media-note');
        if(!file) return;
        const validation=window.EDOS_MEDIA_ASSETS?.validateFile(file);
        if(!validation?.ok){ if(note) note.textContent=validation?.reason||'Media validation is unavailable.'; return; }
        if(mediaObjectUrl) URL.revokeObjectURL(mediaObjectUrl);
        selectedMedia=file; mediaObjectUrl=URL.createObjectURL(file); mediaCrop={zoom:100,x:50,y:50};
        if(note) note.textContent='Local preview ready. The file will be securely uploaded with your authenticated staging session when you submit.';
        draw();
      }
      if(fileInput) fileInput.onchange=()=>chooseLocalMedia(fileInput.files?.[0]);
      const libSel=$c('cmp-library');
      if(libSel&&sbToken()) sbFetch('/rest/v1/media_assets?select=id,original_filename,kind,mime_type&upload_status=eq.uploaded&order=id.desc&limit=100')
        .then(rows=>{ rows.forEach(a=>{ const o=document.createElement('option'); o.value=a.id;
          o.textContent='mediaId '+a.id+' · '+(a.original_filename||a.kind||'media'); libSel.appendChild(o); }); })
        .catch(()=>{});
      if(libSel) libSel.onchange=async()=>{ selectedLibraryId=libSel.value||null;
        const note=$c('cmp-media-note');
        if(!selectedLibraryId){ if(note)note.textContent=''; return; }
        if(note) note.textContent='Library mediaId '+selectedLibraryId+' selected — issuing private preview…';
        try{ const p=await window.EDOS_MEDIA_ASSETS.previewUrl({mediaId:selectedLibraryId,accessToken:sbToken(),config:window.EDOS_CONFIG});
          const wb=$c('cmp-media-workbench');
          if(wb) wb.innerHTML=(String(p.mime||'').startsWith('video/')
            ? '<video class="media-live-preview" controls playsinline preload="metadata" src="'+esc(p.url)+'"></video>'
            : '<img class="media-live-preview" alt="Library media private preview" src="'+esc(p.url)+'">')
            +'<small>Library mediaId '+selectedLibraryId+' · signed preview 60s · will attach on submit</small>';
          if(note) note.textContent='Library mediaId '+selectedLibraryId+' selected ✓ private preview issued (60s).';
        }catch(e){ if(note) note.textContent='Library preview failed: '+e.message; } };
      if($c('cmp-upload-test')) $c('cmp-upload-test').onclick=async()=>{
        const out=$c('cmp-upload-test-out'); const file=selectedMedia||fileInput?.files?.[0];
        const cfg=window.EDOS_CONFIG||{};
        if(cfg.supabaseUrl!=='https://qfwicxhrqrenuxfquxbj.supabase.co'||cfg.storageBucket!=='edos-staging-media'){
          out.textContent='Staging upload test blocked: this build is not bound to the isolated staging project/bucket.'; return; }
        if(!sbToken()){ out.textContent='Login first (More → Owner login). No upload attempted.'; return; }
        if(!file){ out.textContent='Choose a JPEG/PNG/WebP/GIF/MP4/WebM file first. No upload attempted.'; return; }
        out.textContent='Uploading controlled staging test file…';
        try{
          const uploaded=await window.EDOS_MEDIA_ASSETS.upload({file,accessToken:sbToken(),
            config:{...cfg,storageEnabled:true}});
          out.textContent='Staging upload PASS · mediaId '+uploaded.mediaId+' · bucket '+uploaded.bucket
            +' · path '+uploaded.path+' · '+uploaded.mime+' · '+uploaded.size+' bytes · sha256 '+uploaded.sha256
            +' · status '+uploaded.status+' · No post was created, published or scheduled.';
          const note=$c('cmp-media-note'); if(note) note.textContent='Uploaded to private staging bucket '+uploaded.bucket+' · mediaId '+uploaded.mediaId+' · not published or scheduled.';
        }catch(e){ out.textContent='Staging upload FAIL: '+e.message+' · No post was created.'; }
      };
      if(drop){
        drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('is-dragover');});
        drop.addEventListener('dragleave',e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('is-dragover');});
        drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('is-dragover');chooseLocalMedia(e.dataTransfer?.files?.[0]);});
      }
      ['zoom','x','y'].forEach(key=>$c('cmp-media-'+key)?.addEventListener('input',e=>{
        mediaCrop[key==='zoom'?'zoom':key]=Number(e.target.value); draw();
      }));
      if($c('cmp-media-reset')) $c('cmp-media-reset').onclick=()=>{mediaCrop={zoom:100,x:50,y:50};
        ['zoom','x','y'].forEach(k=>{if($c('cmp-media-'+k))$c('cmp-media-'+k).value=mediaCrop[k];});draw();};
      if($c('cmp-media-remove')) $c('cmp-media-remove').onclick=()=>{
        if(mediaObjectUrl) URL.revokeObjectURL(mediaObjectUrl);mediaObjectUrl=null;selectedMedia=null;
        if(fileInput)fileInput.value='';draw();if($c('cmp-media-note'))$c('cmp-media-note').textContent='Media removed from local preview.';
      };
      if($c('cmp-mock')) $c('cmp-mock').onclick=async()=>{ const out=$c('cmp-mock-out');
        const f=fields(); if(!f.pkg){ out.textContent='Facebook packages only.'; return; }
        const errs=validateFbPackage(parseFbPackage(f.body));
        if(errs.length){ out.innerHTML='<span class="pill bad">Package not ready</span> '+esc(errs.join(' ')); return; }
        let seq=0; const api={postMain:async()=>({id:'mock-post',permalink:'mock://permalink (sandbox)'}),
          postComment:async()=>({id:'mock-comment-'+(++seq)}),
          pinComment:async()=>'mock pin ok (sandbox)'};
        const r=await mockPublish(parseFbPackage(f.body),api);
        out.innerHTML='<span class="pill ok">Mock sequence PASS</span> <small>Order: '+esc(r.order.join(' → '))
          +' · receipts: permalink + CTA ID + '+r.threadCommentIds.length+' comment IDs. Sandbox — nothing published.</small>'; };
      if($c('cmp-live')) $c('cmp-live').onclick=()=>toast('Live video gated: permission deliberately skipped, not built. Next step is your permission/App Review decision.','warn');
      draw();
    }
    function renderPicker(){ $c('cmp-picker').innerHTML=pickerHTML();
      sh.querySelectorAll('[data-dest-group]').forEach(b=>b.onclick=()=>{
        selGroup=b.dataset.destGroup; selId=null; openGroup=selGroup;
        renderPicker(); $c('cmp-template').innerHTML=templateHTML(); });
      sh.querySelectorAll('[data-change-destination]').forEach(b=>b.onclick=()=>{
        selId=null; renderPicker(); $c('cmp-template').innerHTML=templateHTML(); });
      sh.querySelectorAll('[data-back-platform]').forEach(b=>b.onclick=()=>{
        selGroup=null; selId=null; openGroup=null; renderPicker();
        $c('cmp-template').innerHTML=templateHTML(); });
      sh.querySelectorAll('[data-dest]').forEach(b=>b.onclick=()=>{
        selGroup=b.dataset.destOf; selId=b.dataset.dest;
        slugTouched=false; renderPicker(); $c('cmp-template').innerHTML=templateHTML(); bindTemplate(); });
    }
    renderPicker(); if(selGroup&&selId) bindTemplate();
    $c('cmp-draft').onclick=()=>{ saveDraft(); toast('Draft saved on this device ✓ — not inserted, nothing posted'); };
    $c('cmp-hold').onclick=()=>{ saveDraft(); closeSheet(); };
    /* Real channel ids where already wired in Supabase; honest canonical
       fallback labels otherwise (shown in the picker when live). */
    if(sbToken()) sbFetch('/rest/v1/pipeline_posts?select=channel_id&limit=500').then(rows=>{
      const chans=[...new Set(rows.map(r=>r.channel_id).filter(Boolean))];
      CREATE_GROUPS.forEach(g=>g.destinations.forEach(d=>{
        const hit=chans.find(c=>c===d.id)||chans.find(c=>d.match.some(m=>c.toLowerCase().includes(m))
          &&platformOf(c)===g.id);
        if(hit) liveIds[d.id]=hit; }));
      renderPicker(); draw();
    }).catch(()=>{});
    $c('cmp-send').onclick=async()=>{
      const msg=$c('cmp-msg'), f=fields(), d=dest(), channel=channelId();
      const contractPlatform=selGroup==='website'?'website':selGroup;
      const contractFormat=selGroup==='google'?'post':selGroup==='website'?'article':f.format||'post';
      const creativeContract=globalThis.EDOS_CREATIVE_REGISTRY?.resolve(contractPlatform,contractFormat);
      if(!creativeContract?.supported){
        msg.innerHTML='<span class="pill bad">Unsupported creative format — blocked</span> '+esc(creativeContract?.reason||'The platform/format registry is unavailable. No generic editor fallback is permitted.');
        return;
      }
      if(f.countKind){ const s=charStatus(f.countKind,f.countLen);
        if(s.over){ msg.innerHTML='<span class="pill bad">Over limit — blocked</span> '+esc(s.msg); return; } }
      if(selGroup==='youtube'){ if(!val('cmp-yt-title')){ msg.textContent='Write the video title first (≤100 characters).'; return; }
        const ts=charStatus('youtubeTitle',val('cmp-yt-title').length);
        if(ts.over){ msg.innerHTML='<span class="pill bad">Title over limit — blocked</span> '+esc(ts.msg); return; }
        if(f.format==='youtube-shorts'&&f.ytDuration>180){
          msg.innerHTML='<span class="pill bad">Shorts blocked</span> Shorts must be ≤3 minutes (180s) — planned '+f.ytDuration+'s.'; return; }
        if(f.ytErrs&&f.ytErrs.length){
          msg.innerHTML='<span class="pill bad">Package not ready</span> '+esc(f.ytErrs.join(' ')); return; } }
      if(selGroup==='website'&&!val('cmp-headline')){ msg.textContent='Write the headline first.'; return; }
      if(!val('cmp-text')){ msg.textContent='Write the exact text first.'; return; }
      if(selGroup==='facebook'&&f.threadOk===false){
        msg.innerHTML='<span class="pill bad">Thread blocked</span> A thread package needs 5–10 numbered comments — this has '+f.threadCount+'.'; return; }
      if(selGroup==='facebook'&&f.carouselOk===false){
        msg.innerHTML='<span class="pill bad">Carousel blocked</span> Add copy to all three slide cards before submitting for review.'; return; }
      if(selGroup==='facebook'&&/^offer-/.test(val('cmp-cta-kind'))){
        msg.innerHTML='<span class="pill bad">Phase-gated</span> Offer CTAs are Month 2–3 only — Month 1 is no selling.'; return; }
      if(selGroup==='google'){ const cta=val('cmp-cta');
        if(cta&&cta!=='None'&&cta!=='Call'&&!/^https:\/\//.test(val('cmp-cta-url'))){
          msg.textContent='Button “'+cta+'” needs an https:// link.'; return; } }
      if(!sbToken()){ saveDraft();
        msg.innerHTML='<span class="pill bad">Login first (More → Owner login)</span> Draft saved on this device — not inserted, nothing faked.';
        return; }
      const link=val('cmp-link'), file=selectedMedia||($c('cmp-file')&&$c('cmp-file').files[0]);
      if(file&&window.EDOS_CONFIG?.storageEnabled!==true){
        msg.textContent='Secure staging media upload is disabled pending authenticated end-to-end verification. No post was inserted.';
        return;
      }
      if(link&&!/^https:\/\//.test(link)){ msg.textContent='Hosted link must start with https://'; return; }
      if(link&&!/^https:\/\//.test(link)){ msg.textContent='Hosted link must start with https://'; return; }
      const intent=['Create post',selGroup,d.name,
        selGroup==='facebook'?('format '+f.format+' · first-comment CTA '+(f.pkg?f.pkg.ctaKind:'')
          +' · ref '+(f.pkg?f.pkg.emb:'')+(f.format==='thread'?' · thread '+f.threadCount+' comments, counts as 1':'')
          +' · AI label '+(checked('cmp-ai')?'on':'off')+' · bg '+bg
          +' · IG intent '+(checked('cmp-ig')?'on (gated)':'off')
          +' · Threads intent '+(checked('cmp-threads')?'on (gated)':'off')
          +(val('cmp-tags')?' · tag intent (gated, unconfirmed): '+val('cmp-tags'):'')):'',
        selGroup==='google'&&!d.verified?'UNVERIFIED — publish gated':'',
        selGroup==='website'&&d.route==='netlify-blocked'?'NETLIFY BLOCKED wrong account':'',
        selGroup==='youtube'?('format '+f.format+' · pinned CTA '+(f.ytPkg?f.ytPkg.pinnedKind:'')
          +' · ref '+(f.ytPkg?f.ytPkg.emb:'')+' · AI-use disclosure declared · PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only); new package draft/package only'):'',
        d.gated?d.gated:'',selGroup==='website'?'preview-first, separate publish word':'']
        .filter(Boolean).join(' · ');
      $c('cmp-send').disabled=true; msg.textContent='Checking duplicates, then inserting awaiting approval…';
      try{
        const existing=await sbFetch('/rest/v1/pipeline_posts?select=channel_id,body&limit=1000');
        const isDup=r=>r.channel_id===channel&&((r.body||'').trim().toLowerCase()===f.body.trim().toLowerCase()
          ||(f.pkg&&parseFbPackage(r.body)&&parseFbPackage(r.body).main.trim().toLowerCase()===f.pkg.main.trim().toLowerCase())
          ||(f.ytPkg&&parseYtPackage(r.body)&&parseYtPackage(r.body).title.trim().toLowerCase()===f.ytPkg.title.trim().toLowerCase()));
        if(existing.some(isDup)){
          msg.innerHTML='<span class="pill bad">Duplicate held out</span> Same exact text already exists for this destination — never re-import.';
          $c('cmp-send').disabled=false; return; }
        let mediaId=null, mediaNote='';
        if(!file&&!link&&selectedLibraryId){ mediaId=Number(selectedLibraryId); mediaNote=' Library media attached, QA pending.'; }
        else if(file){
          const uploaded=await window.EDOS_MEDIA_ASSETS.upload({file,accessToken:sbToken(),config:window.EDOS_CONFIG});
          mediaId=uploaded.mediaId; mediaNote=' Media uploaded first and attached, QA pending.';
        }else if(link){
          const [asset]=await sbFetch('/rest/v1/media_assets',{method:'POST',
            headers:{Prefer:'return=representation'},
            body:JSON.stringify({kind:selGroup==='website'?'hero':selGroup==='youtube'?'thumbnail':'poster',storage_path:link,
              hook:f.title.split(/\s+/).slice(0,6).join(' ')})});
          mediaId=asset.id; mediaNote=' Media attached, QA pending.';
        }
        const [post]=await sbFetch('/rest/v1/pipeline_posts',{method:'POST',
          headers:{Prefer:'return=representation'},
          body:JSON.stringify({channel_id:channel,title:f.title,body:f.body,format:f.format,
            originator:intent,status:'awaiting',...(mediaId?{media_id:mediaId}:{}),
            external_ref:await stableExternalRef(channel,f.title,f.body)})});
        try{ localStorage.removeItem('edos_composer_draft'); }catch{}
        closeSheet(); toast('Create post in Approvals ✓ exact-text + exact-visual review next — nothing posted.'+mediaNote);
        render('approvals',{fromHistory:true,replace:true});
      }catch(e){ saveDraft();
        msg.innerHTML='<span class="pill bad">Insert failed: '+esc(e.message)+'</span> Draft saved on this device — not inserted, nothing faked.';
        $c('cmp-send').disabled=false; }
    };
  });
}
document.addEventListener('click',e=>{
  if(e.target.closest?.('[data-compose]')) openComposer();
});

/* ---------- Feed In: live Facebook preview before import confirm ----------
   Paste/upload parses instantly; each parsed post previews in the identical
   fbPreview component with inline warnings. Duplicate-in-paste and
   already imported-or-scheduled posts are held out — never re-imported.
   Import inserts ONLY fresh posts, awaiting exact approval; posts nothing. */
function parseFeed(text){
  let items=[];
  try{ const j=JSON.parse(text); items=(Array.isArray(j)?j:j.posts||[])
      .map(x=>({title:x.title||'',body:x.body||x.text||''})); }
  catch{ items=String(text||'').split(/---POST---/).map(b=>b.trim()).filter(Boolean).map(b=>{
      const i=b.indexOf('\n'); return {title:(i<0?b:b.slice(0,i)).trim(),
      body:(i<0?'':b.slice(i+1)).trim()}; }); }
  return items.filter(x=>x.title&&x.body);
}
let feedExisting=null, feedTimer=null;
function feedKey(title,body){
  const pkg=parseFbPackage(body);
  const core=pkg?pkg.main+'\n'+pkg.comments.join('\n')
    :String(body||'').replace(/---COMMENT---/g,'\n');
  return (String(title||'')+'|'+core).toLowerCase().replace(/\s+/g,' ').trim();
}
async function stableExternalRef(channel,title,body){
  if(!globalThis.crypto?.subtle) throw new Error('Secure browser cryptography unavailable — import stopped safely.');
  const canonical=[String(channel||'').trim().toLowerCase(),
    String(title||'').trim().toLowerCase().replace(/\\s+/g,' '),
    String(body||'').trim().replace(/\\r\\n/g,'\\n').replace(/[ \\t]+/g,' ').replace(/\\n{3,}/g,'\\n\\n')
  ].join('\\u001f');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical));
  const hex=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  return 'edos-v2:'+hex;
}
async function feedClassify(items){
  const ch=(($('#feed-ch')||{}).value||'').trim();
  const fmtSel=(($('#feed-format')||{}).value||'auto');
  const dest=destinationOf(ch);
  const seen=new Set(), tagged=await Promise.all(items.map(async(x,i)=>{
    const k=feedKey(x.title,x.body);
    const dupInPaste=seen.has(k); seen.add(k);
    let pkgBody=x.body, formatTag='post';
    if(platformOf(ch)==='facebook'&&!parseFbPackage(x.body)){
      const parts=x.body.split(/---COMMENT---/).map(c=>c.trim()).filter(Boolean);
      const isThread=fmtSel==='thread'||(fmtSel==='auto'&&parts.length>1);
      formatTag=isThread?'thread':(fmtSel==='auto'?'post':fmtSel);
      const pkg=buildFbPackage({main:isThread?parts[0]:x.body,
        comments:isThread?parts.slice(1):[],format:formatTag,destId:dest?dest.id:ch,
        destName:dest?dest.name:destinationName(ch),slot:i});
      pkgBody=pkg.body;
    } else if(parseFbPackage(x.body)) formatTag=parseFbPackage(x.body).format;
    else if(parseYtPackage(x.body)) formatTag=parseYtPackage(x.body).format;
    else if(platformOf(ch)==='youtube'){
      formatTag=(fmtSel==='youtube-shorts')?'youtube-shorts':'youtube-long';
      pkgBody=buildYtPackage({format:formatTag,title:x.title,description:x.body,
        tags:'AI education Nigeria, Embassey, AI CHIEF PRIEST',chapters:'00:00 Intro',
        destId:dest?dest.id:ch}).body;
    } else { formatTag=platformOf(ch)==='google'?'google-post':platformOf(ch)==='website'?'article':platformOf(ch)==='tiktok'?'tiktok-video':['x','telegram','whatsapp'].includes(platformOf(ch))?platformOf(ch)+'-post':'post';
      if(platformOf(ch)&&!/Image prompt/.test(x.body))
        pkgBody=x.body+'\n\n'+mediaSectionText({platform:platformOf(ch),format:formatTag,
          destId:dest?dest.id:ch,destName:dest?dest.name:destinationName(ch),
          title:x.title,main:x.body}); }
    const external_ref=await stableExternalRef(ch,x.title,pkgBody);
    return {...x,key:k,dupInPaste,pkgBody,formatTag,external_ref}; }));
  let heldUnknown=!sbToken();
  if(sbToken()&&!feedExisting){
    const rows=await sbFetch('/rest/v1/pipeline_posts?select=title,body&limit=1000');
    feedExisting=new Set(rows.map(r=>feedKey(r.title,r.body))); }
  tagged.forEach(x=>{ x.held=!!feedExisting&&feedExisting.has(x.key);
    x.validation=validateGenerated({channel_id:ch,title:x.title,body:x.pkgBody,format:x.formatTag});
    x.parked=x.validation.flag!=='compliant';
    x.fresh=!x.dupInPaste&&!x.held&&!x.parked; });
  return {tagged,heldUnknown};
}
async function renderFeedPreview(){
  const out=$('#feed-out'); if(!out) return;
  const toggle=$('#feed-toggle'); if(toggle&&!toggle.innerHTML) toggle.innerHTML=previewToggle();
  const items=parseFeed($('#feed-text').value);
  const btn=$('#feed-import');
  if(!items.length){ out.innerHTML='<p><small>Paste or upload posts — the live Facebook preview of each parsed post appears here before import.</small></p>';
    if(btn){ btn.disabled=true; btn.textContent='Import clean posts'; } return; }
  let tagged,heldUnknown;
  try{ ({tagged,heldUnknown}=await feedClassify(items)); }
  catch(err){ out.innerHTML='<small>'+esc(err.message)+'</small>'; return; }
  const fresh=tagged.filter(x=>x.fresh), dup=tagged.filter(x=>x.dupInPaste),
        held=tagged.filter(x=>x.held&&!x.dupInPaste),
        parked=tagged.filter(x=>x.parked&&!x.dupInPaste&&!x.held);
  const ch=$('#feed-ch').value.trim()||'fb-academy'; /* yt-aichiefpriesttv builds a YouTube package */
  const src=$('#feed-src').value.trim()||'Feed In';
  out.innerHTML=`<p><span class="pill ok">${fresh.length} clean — ready to import</span>
    <span class="pill bad">${dup.length} duplicate in paste — held out</span>
    <span class="pill navy">${held.length} already imported/scheduled — held out, never re-imported</span>
    <span class="pill bad">${parked.length} parked by template gate — over-limit/needs-destination, trim and re-paste</span>
    ${heldUnknown?'<span class="pill bad">Login to check already-imported — import stays locked</span>':''}</p>`
    +tagged.slice(0,25).map((x,i)=>`<article class="review-post">
      <strong>Parsed post ${i+1} of ${tagged.length}: ${esc(x.title)}</strong>
      ${x.dupInPaste?'<span class="pill bad">Duplicate in paste — will not import</span>'
        :x.held?'<span class="pill navy">Already imported/scheduled — held out, never re-import</span>'
        :x.parked?`<span class="pill bad">Parked — ${esc(x.validation.reason)}</span>`
        :'<span class="pill ok">Clean + template compliant — imports awaiting exact approval</span>'}
      ${packagePills({channel_id:ch,body:x.pkgBody})}
      ${destinationPreview({channel_id:ch,title:x.title,body:x.pkgBody,format:x.formatTag,
        originator:src,status:'awaiting',media_id:null})}</article>`).join('')
    +(tagged.length>25?`<p><small>Showing first 25 previews of ${tagged.length} parsed — counts above cover all.</small></p>`:'');
  if(btn){ btn.disabled=!fresh.length||!sbToken();
    btn.textContent=sbToken()?`Import ${fresh.length} clean posts (awaiting approval)`:'Login first to import';
    btn.onclick=async()=>{ btn.disabled=true;
      try{ await sbFetch('/rest/v1/pipeline_posts',{method:'POST',headers:{Prefer:'return=minimal'},
          body:JSON.stringify(fresh.map(x=>({channel_id:ch,title:x.title,body:x.pkgBody,
            format:x.formatTag,originator:src+' · format '+x.formatTag,status:'awaiting',
            external_ref:x.external_ref})))});
        feedExisting=null;
        out.innerHTML='<p class="pill ok">Imported awaiting exact approval — nothing scheduled or posted. Review in Approvals.</p>';
        toast(fresh.length+' imported awaiting approval');
      }catch(err){ out.innerHTML='<small>'+esc(err.message)+'</small>'; btn.disabled=false; } }; }
}
document.addEventListener('input',e=>{
  if(!['feed-text','feed-ch','feed-src','feed-format'].includes(e.target.id)) return;
  clearTimeout(feedTimer); feedTimer=setTimeout(renderFeedPreview,350);
});
document.addEventListener('change',async e=>{
  if(e.target.id==='feed-format'){ renderFeedPreview(); return; }
  if(e.target.id!=='feed-file') return;
  const file=e.target.files[0]; if(!file) return;
  $('#feed-text').value=await file.text();
  renderFeedPreview();
});
document.addEventListener('click',e=>{
  if(e.target.id!=='feed-preview') return;
  feedExisting=null; renderFeedPreview();
});

/* ---------- boot: doors, install, service worker update ---------- */
document.querySelectorAll('.doors button').forEach(b=>b.onclick=()=>render(b.dataset.door));
(()=>{ const t=document.querySelector('#nav-toggle'), nav=document.querySelector('.doors');
  if(!t||!nav) return;
  const apply=c=>{ document.body.classList.toggle('nav-collapsed',c);
    t.setAttribute('aria-expanded',String(!c)); t.textContent=c?'Menu':'Hide menu';
    try{localStorage.setItem('edos_nav_collapsed',c?'1':'0');}catch{} };
  let c=false; try{c=localStorage.getItem('edos_nav_collapsed')==='1';}catch{}
  apply(c); t.onclick=()=>apply(!document.body.classList.contains('nav-collapsed')); })();
const brand=document.querySelector('.brand');
if(brand){ brand.setAttribute('role','button'); brand.tabIndex=0;
  brand.setAttribute('aria-label','Distribution OS — Home'); brand.style.cursor='pointer';
  const home=()=>{ stack=[]; forwardStack=[]; render('today',{fromHistory:true,scroll:0}); };
  brand.onclick=home; brand.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); home(); } }; }
const skip=document.querySelector('.skip');
if(skip) skip.onclick=e=>{ e.preventDefault(); view.tabIndex=-1; view.focus();
  view.scrollIntoView({behavior:'smooth'}); };
document.addEventListener('keydown',e=>{
  if(e.altKey && /^[1-5]$/.test(e.key)){ e.preventDefault(); render(DOORS[+e.key-1]); } });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !document.querySelector('.sheet') && stack.length) goBack();
});
let deferredInstall;
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredInstall=e; $('#install').hidden=false; });
$('#install').onclick=async()=>{ if(deferredInstall){ deferredInstall.prompt();
  deferredInstall=null; $('#install').hidden=true; } };
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(reg=>{
    reg.addEventListener('updatefound',()=>{ const nw=reg.installing; if(!nw) return;
      nw.addEventListener('statechange',()=>{ if(nw.state==='installed' && navigator.serviceWorker.controller){
        let box=$('#toasts'); if(!box){box=document.createElement('div');box.id='toasts';
          box.setAttribute('aria-live','polite');document.body.append(box);}
        const t=document.createElement('div'); t.className='toast';
        t.innerHTML='Update available. <button id="sw-update">Reload</button>';
        box.append(t);
        t.querySelector('#sw-update').onclick=()=>{ nw.postMessage('SKIP_WAITING'); location.reload(); };
      }}); });
  }).catch(()=>{});
}
netBanner();
(()=>{ const {door,params}=parseRoute();
  if(params.get('filter')) state.mxFilter=params.get('filter');
  if(params.get('door')) state.inboxDoor=params.get('door');
  const sec=params.get('section');
  render(door,{fromHistory:true,replace:true,focus:false,
    anchor:sec?'#'+sec:null,scroll:sec?null:0}); })();
