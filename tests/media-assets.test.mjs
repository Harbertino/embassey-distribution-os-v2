import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../src/media-assets.js',import.meta.url),'utf8');
const root={crypto:{randomUUID:()=> 'test-uuid'},fetch:async()=>{throw new Error('network must not be called')}};
new Function('window','fetch','crypto',source)(root,root.fetch,root.crypto);
const media=root.EDOS_MEDIA_ASSETS;
assert.equal(media.validateFile({type:'image/png',size:1024}).ok,true);
assert.equal(media.validateFile({type:'video/mp4',size:1024}).kind,'video');
assert.equal(media.validateFile({type:'application/pdf',size:1024}).ok,false);
assert.equal(media.validateFile({type:'image/png',size:0}).ok,false);
assert.equal(media.validateFile({type:'image/png',size:media.MAX_BYTES+1}).ok,false);
assert.equal(media.safeFilename('../../unsafe name.png'),'unsafe-name.png');
assert.equal(media.objectPath('user-1','My Image.png','asset-1'),'user-1/asset-1/My-Image.png');
await assert.rejects(()=>media.upload({file:{type:'image/png',size:10,name:'x.png'},userId:'user-1',
 accessToken:'token',config:{storageEnabled:false,storageBucket:null,supabaseUrl:'https://example.supabase.co',publishableKey:'anon'}}),
 /Secure media upload is disabled/);
const uploaded = await media.upload({
 file:{type:'image/png',size:12,name:'portrait.png'}, accessToken:'staging-user-token',
 config:{storageEnabled:true,storageBucket:'edos-staging-media',supabaseUrl:'https://qfwicxhrqrenuxfquxbj.supabase.co',publishableKey:'staging-public-key'},
 fetchImpl:async(url,options)=>{
   assert.equal(url,'https://qfwicxhrqrenuxfquxbj.supabase.co/functions/v1/media-upload');
   assert.equal(options.method,'POST');
   assert.equal(options.headers.Authorization,'Bearer staging-user-token');
   assert.equal(options.headers['x-media-mime'],'image/png');
   assert.equal(options.headers['x-media-filename'],'portrait.png');
   return {ok:true,json:async()=>({mediaId:'asset-123',bucket:'edos-staging-media',path:'user/asset/portrait.png',mime:'image/png',size:12,sha256:'a'.repeat(64),status:'uploaded'})};
 }
});
assert.equal(uploaded.mediaId,'asset-123');
assert.equal(uploaded.status,'uploaded');
await assert.rejects(()=>media.upload({
 file:{type:'image/png',size:12,name:'portrait.png'},accessToken:'token',
 config:{storageEnabled:true,storageBucket:'edos-staging-media',supabaseUrl:'https://qfwicxhrqrenuxfquxbj.supabase.co',publishableKey:'key'},
 fetchImpl:async()=>({ok:false,status:401,json:async()=>({error:'Invalid session'})})
}),/Invalid session/);
console.log('media-assets: validation, fail-closed guard, authenticated Edge Function request and response contract passed');
