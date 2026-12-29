// Evidence-backed destination compliance gate. Missing/stale policy evidence fails closed.
(function (root) {
  'use strict';
  const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  const OFFICIAL_HOSTS = Object.freeze({
    facebook: ['facebook.com', 'meta.com'],
    google: ['google.com'],
    youtube: ['youtube.com', 'google.com'],
    tiktok: ['tiktok.com'],
    x: ['x.com'],
    telegram: ['telegram.org'],
    whatsapp: ['whatsapp.com'],
    website: []
  });
  const sha256 = async value => {
    if (!globalThis.crypto?.subtle) throw new Error('Web Crypto unavailable');
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(value || '')));
    return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
  };
  function hostAllowed(url, platform) {
    try {
      const u = new URL(url);
      const hosts = OFFICIAL_HOSTS[platform] || [];
      return u.protocol === 'https:' && hosts.some(h => u.hostname === h || u.hostname.endsWith('.' + h));
    } catch { return false; }
  }
  function platformForChannel(channelId) {
    const c = String(channelId || '').toLowerCase();
    if (/^(fb|facebook)[-_]/.test(c)) return 'facebook';
    if (/^(gbp|google)[-_]/.test(c)) return 'google';
    if (/^(yt|youtube)[-_]/.test(c)) return 'youtube';
    if (/^(web|website)[-_]/.test(c)) return 'website';
    if (/^(tt|tiktok)[-_]/.test(c)) return 'tiktok';
    if (/^x[-_]/.test(c)) return 'x';
    if (/^(tg|telegram)[-_]/.test(c)) return 'telegram';
    if (/^(wa|whatsapp)[-_]/.test(c)) return 'whatsapp';
    return '';
  }
  function assess(post, evidence, now = Date.now()) {
    const platform = String(post?.platform || platformForChannel(post?.channel_id) || '').toLowerCase();
    const destinationId = String(post?.channel_id || '');
    const format = String(post?.format || 'post').toLowerCase();
    const reasons = [];
    if (!platform || !destinationId) reasons.push('Exact platform and destination page/account are required.');
    if (!evidence || typeof evidence !== 'object') {
      reasons.push('No authoritative policy evidence snapshot is attached to this content version.');
      return { status: 'manual_review', pass: false, platform, destinationId, format, reasons,
        checked: 0, passed: 0, evidenceBound: false };
    }
    if (evidence.platform !== platform || evidence.destinationId !== destinationId || evidence.format !== format)
      reasons.push('Policy evidence does not match this exact platform, destination and format.');
    const sourceAllowed = platform === 'website'
      ? (() => { try { const s = new URL(evidence.sourceUrl || ''); const d = new URL(evidence.destinationUrl || ''); return s.protocol === 'https:' && d.protocol === 'https:' && s.hostname === d.hostname; } catch { return false; } })()
      : hostAllowed(evidence.sourceUrl, platform);
    if (!sourceAllowed)
      reasons.push('Policy source is missing or is not on an allowlisted official provider domain / exact website host.');
    const verifiedAt = Date.parse(evidence.verifiedAt || '');
    if (!Number.isFinite(verifiedAt) || verifiedAt > now || now - verifiedAt > MAX_AGE_MS)
      reasons.push('Authoritative policy evidence is missing, future-dated or older than the seven-day freshness window.');
    if (!String(evidence.policyVersion || '').trim())
      reasons.push('Policy version or effective-date identifier is missing.');
    const contentHash = String(evidence.contentHash || '');
    const visualHash = String(evidence.visualHash || '');
    if (!contentHash || contentHash !== String(post?.contentHash || ''))
      reasons.push('Policy evidence is not bound to the exact current content hash.');
    if (!visualHash || visualHash !== String(post?.visualHash || ''))
      reasons.push('Policy evidence is not bound to the exact current visual hash.');
    const checks = Array.isArray(evidence.checks) ? evidence.checks : [];
    if (!checks.length) reasons.push('No applicable mandatory policy checklist results were supplied.');
    checks.forEach((c, i) => {
      if (!c || c.mandatory !== true || c.result !== 'pass' || !String(c.evidence || '').trim())
        reasons.push('Mandatory policy check ' + (i + 1) + ' is failed, unresolved or lacks evidence.');
    });
    const pass = reasons.length === 0;
    return { status: pass ? 'pass' : 'manual_review', pass, platform, destinationId, format,
      sourceUrl: evidence.sourceUrl || null, policyVersion: evidence.policyVersion || null,
      verifiedAt: evidence.verifiedAt || null, checked: checks.length,
      passed: pass ? checks.length : checks.filter(c => c?.mandatory === true && c?.result === 'pass' && String(c?.evidence || '').trim()).length,
      reasons, evidenceBound: pass };
  }
  root.EDOS_PLATFORM_COMPLIANCE = Object.freeze({ MAX_AGE_MS, sha256, assess });
})(typeof window !== 'undefined' ? window : globalThis);
