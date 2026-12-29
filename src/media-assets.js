// Secure media asset primitives. Upload remains disabled until a private
// Supabase Storage bucket and matching RLS policies are provisioned and audited.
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
    const base=String(name||'asset').normalize('NFKC').replace(/\\.\\./g,'-').replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^[.-]+|[.-]+$/g,'').slice(0,100);
    return base||'asset';
  }
  function objectPath(userId,fileName,id){
    if(!/^[A-Za-z0-9_-]{1,128}$/.test(String(userId||''))) throw new Error('A valid authenticated user identity is required.');
    if(!/^[A-Za-z0-9_-]{1,128}$/.test(String(id||''))) throw new Error('A valid unique asset identifier is required.');
    return String(userId)+'/'+String(id)+'/'+safeFilename(fileName);
  }
  async function upload({file,userId,accessToken,config,fetchImpl=fetch,id=crypto.randomUUID()}){
    const check=validateFile(file); if(!check.ok) throw new Error(check.reason);
    const bucket=String(config?.storageBucket||'');
    if(config?.storageEnabled!==true||!bucket) throw new Error('Secure media storage is not enabled. A private bucket and verified RLS policies are required.');
    if(!accessToken) throw new Error('Authenticated session required for media upload.');
    const base=String(config?.supabaseUrl||'').replace(/\/$/,'');
    if(!/^https:\/\//.test(base)) throw new Error('Supabase HTTPS endpoint is not configured.');
    const path=objectPath(userId,file.name,id);
    const response=await fetchImpl(base+'/storage/v1/object/'+encodeURIComponent(bucket)+'/'+path.split('/').map(encodeURIComponent).join('/'),{
      method:'POST',headers:{apikey:String(config.publishableKey||''),Authorization:'Bearer '+accessToken,
        'Content-Type':check.mime,'x-upsert':'false'},body:file
    });
    if(!response.ok) throw new Error('Storage upload failed ('+response.status+').');
    return {bucket,path,kind:check.kind,mime:check.mime,size:check.size,assetId:id};
  }
  root.EDOS_MEDIA_ASSETS=Object.freeze({MAX_BYTES,MIME,validateFile,safeFilename,objectPath,upload});
})(typeof window!=='undefined'?window:globalThis);
