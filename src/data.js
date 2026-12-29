// Seed structure only — real records migrate from the Space with reconciled counts (docs/ROADMAP.md).
// Nothing here is presented as live proof. Replace via Supabase after Phase 1.
window.EDOS = {
  partitions: [
    { id: 'facebook', label: 'Facebook Pages', icon: 'f', color:'#1877F2', count: 7, note: '7 Pages · Publisher connected' },
    { id: 'google', label: 'Google Business Pages', icon: 'G', color:'#EA4335', count: 4, note: '4 listings, one category · verified badge per listing' },
    { id: 'website', label: 'Website / Blog', icon: '◎', color:'#7C3AED', count: 38, note: 'All projects inside Website · Vercel / Netlify / Lovable' },
    { id: 'youtube', label: 'YouTube', icon: '▶', color:'#FF0000', count: 1, note: 'AI CHIEF PRIEST TV · @AIChiefPriestTV · OAuth connected · Analytics 28d 3 views/6 min/2:01 avg/0 gained-lost verified 29 Dec 2026 · Private test uploaded 29 Dec 2026: “2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV” · video ID e83ifr-2aqk · PRIVATE only · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT. Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) — no publish, schedule or privacy change from here.' },
    { id: 'other', label: 'Other platforms', icon: '…', color:'#0b1226', count: 6, note: 'TikTok (2) · X · Telegram AI Insights · WhatsApp Channels (2) — unified pain-story strategy, draft/manual gated · Instagram/GitHub not destinations yet' },
  ],
  divisions: [
    'Embassey Digital & Tech Academy',
    'Embassey Digital & Technology Services',
    'Embassey Media & Vibes Studio',
    'Embassey Renewable Energy & Solar Systems',
    'Embassey Academic Press',
  ],
  inboxDoors: [
    { id: 'facebook', label: 'Facebook inbox', note: '7 Pages · DMs + comments' },
    { id: 'google', label: 'Google inbox', note: 'Reviews + listing updates · all 4 listings' },
    { id: 'website', label: 'Website inbox', note: 'Articles · link chats · payments' },
    { id: 'youtube', label: 'YouTube inbox', note: 'AI CHIEF PRIEST TV · OAuth connected, stats verified 29 Dec 2026 · PRIVATE test uploaded · video ID e83ifr-2aqk · thumbnail A set · uploadStatus uploaded · processingStatus processing at readback 29 Dec 2026 12:36 WAT · public gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only) · comment sync not implemented · replies draft only' },
  ],
  more: ['Calendar','Feed In','Agent Mailbox','Creative Studio','Drive Library (9 shared folders)',
    'Prompt Library (100 Muse prompts)','Latest AI News','Viral Winners','Intelligence SEO/AEO/GEO','Funnel & Convert','Automate',
    'Governance','Launch QA','Distribution — Rule the Game','Pro Audit','Export App'],
  divisionMeta: [
    {short:'Academy', color:'#F97316', glyph:'cap'},
    {short:'Tech Services', color:'#2563EB', glyph:'code'},
    {short:'Media & Vibes', color:'#9333EA', glyph:'play'},
    {short:'Renewable Energy', color:'#16A34A', glyph:'sun'},
    {short:'Academic Press', color:'#D4A017', glyph:'book'},
  ],
  otherPlatforms: ['TikTok','X','Telegram','WhatsApp'],
  batchSize: 25,
};
