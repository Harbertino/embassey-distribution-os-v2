// Phase 19 YouTube destination invariants — static + pure-logic, no network.
// Run: node tests/youtube.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data.js', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

const pure = app.split('/*PURE17*/')[1].split('/*/PURE17*/')[0]
  + app.split('/*PURE18*/')[1].split('/*/PURE18*/')[0]
  + app.split('/*PURE19*/')[1].split('/*/PURE19*/')[0];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const { CREATE_GROUPS, CREATE_LIMITS, accordionNext, accordionSelect, charStatus,
  platformOf, destinationOf, templateRules, validateGenerated, mosesChecklist,
  generationBrief, mediaSpecFor, YT_CHANNEL, buildYtPackage, parseYtPackage,
  validateYtPackage, ytPinnedText } =
  new Function('esc', pure + '; return {CREATE_GROUPS,CREATE_LIMITS,accordionNext,accordionSelect,charStatus,platformOf,destinationOf,templateRules,validateGenerated,mosesChecklist,generationBrief,mediaSpecFor,YT_CHANNEL,buildYtPackage,parseYtPackage,validateYtPackage,ytPinnedText};')(esc);

// Phase 26: 8-group accordion, one open; YouTube keeps the one verified channel.
assert.deepEqual(CREATE_GROUPS.map(g => g.id), ['facebook', 'google', 'website', 'youtube', 'tiktok', 'x', 'telegram', 'whatsapp']);
const yt = CREATE_GROUPS[3].destinations[0];
assert.equal(yt.id, 'yt-aichiefpriesttv');
assert.equal(yt.name, 'AI CHIEF PRIEST TV');
assert.equal(yt.url, 'https://www.youtube.com/@AIChiefPriestTV');
assert.ok(yt.sub.includes('@AIChiefPriestTV') && yt.sub.includes('OAuth connected') && yt.sub.includes('3 views'));
assert.equal(yt.route, 'youtube-api-gated');
let open = 'facebook';
open = accordionNext(open, 'youtube'); assert.equal(open, 'youtube');
open = accordionSelect(open, 'google'); assert.equal(open, 'google', 'selecting closes YouTube');
assert.equal(platformOf('yt-aichiefpriesttv'), 'youtube');
assert.equal(destinationOf('yt-aichiefpriesttv').name, 'AI CHIEF PRIEST TV');

// Channel facts honest: OAuth connected, verified stats, Data API zeros labelled.
assert.equal(YT_CHANNEL.handle, '@AIChiefPriestTV');
assert.equal(YT_CHANNEL.url, 'https://www.youtube.com/@AIChiefPriestTV');
assert.equal(YT_CHANNEL.channelId, 'UCiJpu__RG7BkCH14RqzrjWA');
assert.equal(YT_CHANNEL.oauthConnected, true);
assert.deepEqual(YT_CHANNEL.analytics28d, {views:3,estimatedMinutesWatched:6,averageViewDurationSec:121,subscribersGained:0,subscribersLost:0});
assert.deepEqual(YT_CHANNEL.dataApiReturned, {subscriberCount:0,viewCount:0,videoCount:0});
assert.ok(YT_CHANNEL.subscribers.includes('returned value only'));
assert.ok(YT_CHANNEL.description.startsWith('Welcome to AI CHIEF PRIEST TV'));

// Hard limits: title 100, description 5,000.
assert.equal(CREATE_LIMITS.youtubeTitle.hard, 100);
assert.equal(CREATE_LIMITS.youtubeDesc.hard, 5000);
assert.equal(charStatus('youtubeTitle', 100).over, false);
assert.equal(charStatus('youtubeTitle', 101).over, true);
assert.equal(charStatus('youtubeDesc', 5000).over, false);
assert.equal(charStatus('youtubeDesc', 5001).over, true);

// Package build/parse round-trip: long video.
const pkg = buildYtPackage({ format: 'youtube-long', destId: 'yt-aichiefpriesttv',
  title: 'AI Does Not Pay You. Value Does.',
  description: 'Five lessons from Oshodi.\n\nSubscribe for the next decode.',
  tags: 'AI education Nigeria, Embassey, AI CHIEF PRIEST',
  chapters: '00:00 Intro\n01:30 Lesson one', pinnedKind: 'subscribe-whatsapp',
  disclosure: 'realistic-ai' });
const parsed = parseYtPackage(pkg.body);
assert.equal(parsed.title, 'AI Does Not Pay You. Value Does.');
assert.ok(parsed.description.includes('Five lessons'));
assert.ok(parsed.tags.includes('Embassey'));
assert.ok(parsed.chapters.includes('00:00'));
assert.ok(parsed.pinned.includes('whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x'));
assert.ok(parsed.disclosure.includes('realistic AI'));
assert.ok(parsed.thumbnailPrompt.includes('16:9 YouTube thumbnail'));
assert.ok(parsed.thumbnailPrompt.includes('AI CHIEF PRIEST'));
assert.ok(pkg.body.includes('counts as 1 in batch 25'));
assert.ok(pkg.body.includes('e83ifr-2aqk') && pkg.body.includes('PRIVATE only'));
assert.ok(pkg.body.includes('approval uploads/publishes/schedules/spends nothing'));
assert.deepEqual(validateYtPackage(parsed), []);
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: pkg.body }).flag, 'compliant');

// Shorts: 9:16, ≤3 min enforced.
const shorts = buildYtPackage({ format: 'youtube-shorts', title: 'One AI skill today',
  description: 'Do this now.', tags: 'AI, Embassey', durationSec: 45,
  pinnedKind: 'subscribe-ai-insights', disclosure: 'no-realistic-ai' });
assert.ok(shorts.body.includes('9:16'));
assert.deepEqual(validateYtPackage(parseYtPackage(shorts.body)), []);
const longShorts = buildYtPackage({ format: 'youtube-shorts', title: 'Too long',
  description: 'x', tags: 'AI', durationSec: 240, disclosure: 'no-realistic-ai' });
assert.ok(validateYtPackage(parseYtPackage(longShorts.body)).join(' ').includes('over 3 minutes'));
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: longShorts.body }).flag,
  'needs-package-fix');

// Over-limit + compliance parks, never truncates.
const bigTitle = buildYtPackage({ title: 'x'.repeat(101), description: 'd', tags: 'AI',
  chapters: '00:00 Intro', disclosure: 'no-realistic-ai' });
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: bigTitle.body }).flag, 'over-limit');
const bigDesc = buildYtPackage({ title: 'T', description: 'x'.repeat(5001), tags: 'AI',
  chapters: '00:00 Intro', disclosure: 'no-realistic-ai' });
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: bigDesc.body }).flag, 'over-limit');
const scam = buildYtPackage({ title: 'Guaranteed income with AI', description: 'd', tags: 'AI',
  chapters: '00:00 Intro', disclosure: 'no-realistic-ai' });
assert.ok(validateYtPackage(parseYtPackage(scam.body)).join(' ').includes('Income-guarantee'));
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: 'plain text, no package' }).flag,
  'needs-package-fix');
const noTags = buildYtPackage({ title: 'T', description: 'd', chapters: '00:00 Intro',
  disclosure: 'no-realistic-ai' });
assert.ok(validateYtPackage(parseYtPackage(noTags.body)).join(' ').includes('Tags missing'));

// Pinned CTA banks traffic, Month 1 no selling, locked links exact.
assert.ok(ytPinnedText('subscribe-whatsapp').includes('Subscribe to AI CHIEF PRIEST TV'));
assert.ok(ytPinnedText('subscribe-ai-insights').includes('t.me/officialaiinsights'));
assert.ok(!/₦|buy|pay now/i.test(ytPinnedText('subscribe-whatsapp')));

// Template rules + briefs: YouTube package alongside others, upload gate honest.
const rules = templateRules('youtube', 'AI CHIEF PRIEST TV');
for (const t of ['100 characters', '5,000', 'chapters', 'pinned comment', '16:9',
  'AI-USE DISCLOSURE', 'inauthentic', 'NO income guarantee', 'OAuth connected',
  'draft/package only', 'never guess'])
  assert.ok(rules.includes(t), 'youtube rules: ' + t);
const brief = generationBrief({ destinationId: 'yt-aichiefpriesttv', source: 'test' });
assert.equal(brief.destination_platform, 'youtube');
assert.equal(brief.format_tag, 'youtube-long');
assert.ok(brief.youtube_package.upload_gate.includes('e83ifr-2aqk'));
assert.ok(brief.youtube_package.upload_gate.includes('separate exact approval'));
assert.ok(brief.youtube_package.upload_gate.includes('NOT private-locked') && brief.youtube_package.upload_gate.includes('quota extension only'));
assert.equal(brief.auto_send, false);
const fbBrief = generationBrief({ destinationId: 'fb-academy', source: 'test' });
assert.ok(fbBrief.youtube_package_alongside.instruction.includes('ALONGSIDE'),
  'briefs produce YouTube package alongside others');
assert.equal(mediaSpecFor('youtube', 'youtube-long', 'yt-aichiefpriesttv').aspect,
  '16:9 YouTube thumbnail');
assert.equal(mediaSpecFor('youtube', 'youtube-shorts', 'yt-aichiefpriesttv').aspect,
  '9:16 YouTube Shorts cover');
assert.ok(mosesChecklist({ channel_id: 'yt-aichiefpriesttv', body: pkg.body })
  .join(' ').includes('YouTube AI-use disclosure'));

// Surfaces wired: dashboard/Other/Matrix/Schedule/Inbox/composer/preview.
for (const t of ['youtubeChannelCardHTML', 'youtubePreview', 'more-youtube', 'mx-youtube',
  'YouTube inbox notice', 'Owner-supplied screenshot 29 Dec 2026', 'DECODE AI. UNDERSTAND AFRICA.',
  'banner safe-area', 'My community OFF', 'subscriptions private ON',
  'No channel edits without Harbert exact approval', 'DLPilot by Embassey — SLA',
  'cmp-yt-title', 'cmp-yt-chapters', 'cmp-yt-disclosure', 'Public gated', 'OAuth connected',
  'Analytics latest 28 days', 'Data API returned', 'discrepancy with Analytics views',
  'exact-text + exact-visual', 'Month 1 no selling', 'EMBASSEY'])
  assert.ok(app.includes(t), 'surface: ' + t);
assert.ok(data.includes("id: 'youtube'") && data.includes('AI CHIEF PRIEST TV'));
assert.ok(data.includes('Other platforms'));
assert.ok(css.includes('.yt-post') && css.includes('data-group="youtube"'));
assert.ok(sw.includes('v29-joyful-journey'));
// Phase 19d private upload receipt synced everywhere, public still gated.
assert.deepEqual(YT_CHANNEL.privateTest, {videoId:'e83ifr-2aqk',
  title:'2027 No Go Wait For You — AI No Dey Pay Anybody | AI Chief Priest TV',
  privacyStatus:'private', thumbnail:'A set', uploadStatus:'uploaded',
  processingStatus:'processing', readback:'29 Dec 2026 12:36 WAT'});
for (const t of ['e83ifr-2aqk','PRIVATE only','thumbnail A set','uploadStatus uploaded',
  'processingStatus processing at readback 29 Dec 2026 12:36 WAT',
  'Public release gated on separate exact approval (API correction: unverified uploads NOT private-locked; audit = quota extension only)',
  'no publish, schedule or privacy change'])
  assert.ok(app.includes(t) && data.includes(t.split(' at readback')[0]) || app.includes(t), 'receipt: '+t);
assert.ok((app.match(/e83ifr-2aqk/g)||[]).length >= 25, 'receipt on cards/inbox/schedule/picker/preview/composer/generation');
assert.ok(data.includes('e83ifr-2aqk'));
for (const stale of ['upload helper not implemented','helper not implemented','no upload yet',
  'nothing uploaded','build upload helper'])
  assert.ok(!app.includes(stale) && !data.includes(stale), 'stale removed: '+stale);
// Guardrails intact.
assert.ok(app.includes('9 shared folders only') && app.includes('auto-send OFF'));
assert.ok(!app.includes('hero-logo'));
assert.ok(!app.includes('audit/quota') && !data.includes('audit/quota'), 'stale audit gate corrected');
const mosesYt = mosesChecklist({ channel_id: 'yt-aichiefpriesttv', body: pkg.body }).join(' ');
for (const t of ['MOSES PARK','fake engagement','rights ledger','AI use Yes','quota extension only','2 Shorts/day'])
  assert.ok(mosesYt.includes(t), 'moses park: '+t);
console.log('youtube.test.mjs PASS');

// Regression (29 Dec fix): exact boundaries + disclosure/pinned blocks.
const edge = buildYtPackage({ title: 't'.repeat(100), description: 'd'.repeat(5000),
  tags: 'AI', chapters: '00:00 Intro', disclosure: 'cloned-own-voice' });
assert.deepEqual(validateYtPackage(parseYtPackage(edge.body)), [],
  'title 100 + description 5000 exactly = compliant');
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: edge.body }).flag, 'compliant');
assert.ok(parseYtPackage(edge.body).disclosure.includes('cloned voice'));
const shorts180 = buildYtPackage({ format: 'youtube-shorts', title: 'S', description: 'd',
  tags: 'AI', durationSec: 180, disclosure: 'no-realistic-ai' });
assert.deepEqual(validateYtPackage(parseYtPackage(shorts180.body)), [], 'Shorts 180s exactly = ok');
const shorts181 = buildYtPackage({ format: 'youtube-shorts', title: 'S', description: 'd',
  tags: 'AI', durationSec: 181, disclosure: 'no-realistic-ai' });
assert.ok(validateYtPackage(parseYtPackage(shorts181.body)).join(' ').includes('over 3 minutes'),
  'Shorts 181s parks');
const noDisclosure = edge.body.replace(/AI-use disclosure declaration:[^\n]*/, 'Disclosure: none');
assert.ok(validateYtPackage(parseYtPackage(noDisclosure)).join(' ')
  .includes('AI-use disclosure declaration missing'), 'tampered disclosure blocks');
assert.equal(validateGenerated({ channel_id: 'yt-aichiefpriesttv', body: noDisclosure }).flag,
  'needs-package-fix');
const noPinned = buildYtPackage({ title: 'T', description: 'd', tags: 'AI',
  chapters: '00:00 Intro', pinnedText: ' ', disclosure: 'realistic-ai' });
assert.ok(validateYtPackage(parseYtPackage(noPinned.body)).join(' ')
  .includes('Pinned comment CTA missing'), 'empty pinned CTA blocks');
for (const id of ['realistic-ai', 'no-realistic-ai', 'cloned-own-voice']) {
  const b = buildYtPackage({ title: 'T', description: 'd', tags: 'AI',
    chapters: '00:00 Intro', disclosure: id });
  assert.deepEqual(validateYtPackage(parseYtPackage(b.body)), [], 'disclosure variant ' + id);
}
console.log('youtube regression additions PASS');
