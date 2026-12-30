// Secure media asset primitives. Private uploads and short-lived owner previews.
(function(root){
  'use strict';
  const MAX_BYTES=25*1024*1024;
  const MIME=new Set(['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']);
  function validateFile(file){
    if(!file) return {ok:false,reason:'Choose a file first.'};
    if(!MIME.has(String(file.type||'').toLowerCase())) return {ok:false,reason:'Unsupported media type. Use JPEG, PNG, WebP, GIF, MP4 or WebM.'};
    if(!Number.isFinite(file.size)||file.size<=0) return {ok:false,reason:'The selected file is empty or has an invalid size.'};
    if(file.size>MAX_BYTES) return {ok:false,reason:'Media exceeds the 25 MB upload limit.'};
    return {ok:true,kind:file.type.startsWith('video/')?'video':'image',mime:file.type,size:file.size};
  }
  function safeFilename(name){
    const base=String(name||'asset').normalize('NFKC').replace(/\.\./g,'-').replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^[.-]+|[.-]+$/g,'').slice(0,100);
    return base||'asset';
  }
  function objectPath(userId,fileName,id){
    if(!/^[A-Za-z0-9_-]{1,128}$/.test(String(userId||''))) throw new Error('A valid authenticated user identity is required.');
    if(!/^[A-Za-z0-9_-]{1,128}$/.test(String(id||''))) throw new Error('A valid unique asset identifier is required.');
    return String(userId)+'/'+String(id)+'/'+safeFilename(fileName);
  }
  function endpoint(config,name){
    let base=String(config?.supabaseUrl||'');
    if(base.endsWith('/')) base=base.slice(0,-1);
    if(!base.startsWith('https://')) throw new Error('Supabase HTTPS endpoint is not configured.');
    return base+'/functions/v1/'+name;
  }
  async function upload({file,accessToken,config,fetchImpl=fetch}){
    const check=validateFile(file); if(!check.ok) throw new Error(check.reason);
    if(config?.storageEnabled!==true) throw new Error('Secure media upload is disabled until staging end-to-end verification is approved.');
    if(!accessToken) throw new Error('Authenticated session required for media upload.');
    const response=await fetchImpl(endpoint(config,'media-upload'),{
      method:'POST',headers:{apikey:String(config.publishableKey||''),Authorization:'Bearer '+accessToken,
        'x-media-mime':check.mime,'x-media-filename':safeFilename(file.name)},body:file
    });
    let payload={}; try{payload=await response.json();}catch{}
    if(!response.ok) throw new Error(payload.error||('Authenticated media upload failed ('+response.status+').'));
    if(!payload.mediaId||payload.status!=='uploaded'||payload.bucket!==config.storageBucket)
      throw new Error('Upload response did not satisfy the media metadata contract.');
    return {mediaId:payload.mediaId,bucket:payload.bucket,path:payload.path,kind:check.kind,
      mime:payload.mime,size:payload.size,sha256:payload.sha256,status:payload.status};
  }
  async function previewUrl({mediaId,accessToken,config,fetchImpl=fetch}){
    if(!accessToken) throw new Error('Authenticated session required for media preview.');
    const id=String(mediaId??'').trim();
    if(!/^[0-9]{1,20}$/.test(id)) throw new Error('A valid media ID is required.');
    const response=await fetchImpl(endpoint(config,'media-preview-url'),{
      method:'POST',headers:{apikey:String(config?.publishableKey||''),Authorization:'Bearer '+accessToken,
        'Content-Type':'application/json'},body:JSON.stringify({mediaId:id})
    });
    let payload={}; try{payload=await response.json();}catch{}
    if(!response.ok) throw new Error(payload.error||('Authenticated media preview failed ('+response.status+').'));
    let base=String(config?.supabaseUrl||'');
    if(base.endsWith('/')) base=base.slice(0,-1);
    let parsed;
    try{parsed=new URL(payload.url);}catch{throw new Error('Preview response did not contain a valid URL.');}
    if(parsed.protocol!=='https:'||parsed.origin!==base||!parsed.pathname.includes('/storage/v1/object/sign/'))
      throw new Error('Preview URL failed the private Storage endpoint check.');
    if(Number(payload.expiresIn)!==60) throw new Error('Preview URL expiry did not match the 60-second contract.');
    return {mediaId:payload.mediaId,url:payload.url,expiresIn:60,mime:payload.mime};
  }
  root.EDOS_MEDIA_ASSETS=Object.freeze({MAX_BYTES,MIME,validateFile,safeFilename,objectPath,upload,previewUrl});
})(typeof window!=='undefined'?window:globalThis);
