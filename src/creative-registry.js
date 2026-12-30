// Canonical platform/format contract. Unknown combinations fail closed.
(function(root){
  'use strict';
  const SPECS = Object.freeze({
    facebook: Object.freeze({
      post:{editor:'facebook-post',preview:'facebook-feed',aspect:'4:5',checks:['hook','body','first-comment-cta','page-identity','media-alt-text']},
      thread:{editor:'thread-sequence',preview:'thread-sequence',aspect:'4:5',checks:['main-post','5-10-numbered-comments','first-comment-cta','sequence-order']},
      carousel:{editor:'carousel-slides',preview:'carousel-slides',aspect:'4:5',checks:['slide-order','one-hook-per-slide','readable-type','cover-slide','alt-text']},
      'reel-20s':{editor:'vertical-video',preview:'reel-vertical',aspect:'9:16',checks:['duration','opening-hook','captions','cover','audio-rights']},
      'single-image-hook':{editor:'image-hook',preview:'image-poster',aspect:'4:5',checks:['hook-under-six-words','safe-area','alt-text']},
      'long-authority':{editor:'long-form-post',preview:'facebook-feed',aspect:'4:5',checks:['hook','paragraph-structure','proof','first-comment-cta']},
      question:{editor:'question-post',preview:'facebook-feed',aspect:'4:5',checks:['clear-question','context','capture-cta']}
    }),
    google:{post:{editor:'google-business-post',preview:'google-business',aspect:'4:3',checks:['listing-identity','post-type','cta-link','image-policy']}},
    youtube:{
      'youtube-long':{editor:'youtube-video-metadata',preview:'youtube-watch',aspect:'16:9',checks:['title-100','description-5000','tags','chapters','thumbnail','ai-disclosure','audience-setting']},
      'youtube-shorts':{editor:'youtube-shorts',preview:'youtube-shorts',aspect:'9:16',checks:['duration-180s','title','captions','vertical-video','ai-disclosure']}
    },
    tiktok:{'tiktok-video':{editor:'vertical-video',preview:'tiktok-vertical',aspect:'9:16',checks:['opening-hook','caption-2200','captions','cover','commercial-disclosure']}},
    x:{'x-post':{editor:'x-post',preview:'x-feed',aspect:'16:9',checks:['text-280','media-rights','link-preview']}},
    telegram:{'telegram-post':{editor:'telegram-channel',preview:'telegram-channel',aspect:'16:9',checks:['message-4096','caption-1024','channel-identity','link-preview']}},
    whatsapp:{'whatsapp-post':{editor:'whatsapp-channel',preview:'whatsapp-channel',aspect:'4:5',checks:['channel-identity','opt-in-audience','media-caption','link-preview']}},
    website:{post:{editor:'article-editor',preview:'web-article',aspect:'16:9',checks:['title','slug','headings','links','seo','accessibility']},
      article:{editor:'article-editor',preview:'web-article',aspect:'16:9',checks:['title','slug','headings','links','seo','accessibility']}}
  });
  function resolve(platform,format){
    const p=String(platform||'').toLowerCase(), f=String(format||'post').toLowerCase();
    const spec=SPECS[p]?.[f] || (p==='facebook' && f==='post' ? SPECS.facebook.post : null);
    if(!spec) return {supported:false,platform:p,format:f,reason:'No explicit platform/format contract. Select a supported format; do not fall back to a generic editor or preview.'};
    return {supported:true,platform:p,format:f,...spec,checks:[...spec.checks]};
  }
  root.EDOS_CREATIVE_REGISTRY=Object.freeze({resolve,platforms:Object.keys(SPECS),formats:SPECS});
})(typeof window!=='undefined'?window:globalThis);
