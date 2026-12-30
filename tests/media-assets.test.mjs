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
 /Secure media storage is not enabled/);
console.log('media-assets: file validation, safe object paths and fail-closed upload guard passed');
