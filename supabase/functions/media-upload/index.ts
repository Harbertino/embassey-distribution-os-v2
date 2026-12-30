// Authenticated, signature-checked staging media upload.
// Deploy only to an isolated staging Supabase project. Never configure service-role keys.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BUCKET = "edos-staging-media";
const MAX_BYTES = 25 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg","image/png","image/webp","image/gif","video/mp4","video/webm"]);
function corsHeaders(origin: string | null): HeadersInit {
  const allowed = "https://embassey-distribution-os-staging.pages.dev";
  const headers: Record<string,string> = {
    "Vary":"Origin",
    "Access-Control-Allow-Headers":"authorization, apikey, content-type, x-media-mime, x-media-filename",
    "Access-Control-Allow-Methods":"POST, OPTIONS"
  };
  if (origin && allowed && origin === allowed) headers["Access-Control-Allow-Origin"] = allowed;
  return headers;
}
function originAllowed(origin: string | null): boolean {
  const allowed = "https://embassey-distribution-os-staging.pages.dev";
  return !!origin && !!allowed && origin === allowed;
}

function signature(bytes: Uint8Array, mime: string): boolean {
  const b = [...bytes.slice(0,16)];
  if (mime === "image/jpeg") return b[0]===0xff && b[1]===0xd8 && b[2]===0xff;
  if (mime === "image/png") return b.slice(0,8).join(",")==="137,80,78,71,13,10,26,10";
  if (mime === "image/gif") return String.fromCharCode(...b.slice(0,6)).startsWith("GIF8");
  if (mime === "image/webp") return String.fromCharCode(...b.slice(0,4))==="RIFF" && String.fromCharCode(...b.slice(8,12))==="WEBP";
  if (mime === "video/mp4") return String.fromCharCode(...b.slice(4,8))==="ftyp";
  if (mime === "video/webm") return b[0]===0x1a && b[1]===0x45 && b[2]===0xdf && b[3]===0xa3;
  return false;
}
function cleanName(value: string): string {
  const name = value.normalize("NFKC").replace(/\.\./g,"-").replace(/[^A-Za-z0-9._-]+/g,"-").replace(/^[.-]+|[.-]+$/g,"").slice(0,100);
  return name || "asset";
}
Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const cors = corsHeaders(origin);
  if (!originAllowed(origin)) return Response.json({error:"Origin not allowed"},{status:403,headers:cors});
  if (req.method === "OPTIONS") return new Response(null,{status:204,headers:cors});
  if (req.method !== "POST") return Response.json({error:"POST required"},{status:405,headers:cors});
  const auth = req.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return Response.json({error:"Authentication required"},{status:401,headers:cors});
  const url = Deno.env.get("SUPABASE_URL") || "";
  const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!url || !anon) return Response.json({error:"Function configuration missing"},{status:503,headers:cors});
  const supabase = createClient(url,anon,{global:{headers:{Authorization:auth}}});
  const {data:{user},error:userError} = await supabase.auth.getUser();
  if (userError || !user) return Response.json({error:"Invalid session"},{status:401,headers:cors});
  const mime = (req.headers.get("x-media-mime") || "").toLowerCase();
  const filename = cleanName(req.headers.get("x-media-filename") || "asset");
  if (!ALLOWED.has(mime)) return Response.json({error:"Unsupported media MIME"},{status:415,headers:cors});
  const bytes = new Uint8Array(await req.arrayBuffer());
  if (!bytes.length || bytes.length > MAX_BYTES) return Response.json({error:"File size outside allowed range"},{status:413,headers:cors});
  if (!signature(bytes,mime)) return Response.json({error:"File signature does not match declared MIME"},{status:415,headers:cors});
  const assetKey = crypto.randomUUID();
  const objectPath = user.id+"/"+assetKey+"/"+filename;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  const sha256 = [...digest].map(x=>x.toString(16).padStart(2,"0")).join("");
  const {data:stored,error:storageError} = await supabase.storage.from(BUCKET).upload(objectPath,bytes,{contentType:mime,upsert:false});
  if (storageError) return Response.json({error:"Storage rejected upload"},{status:400,headers:cors});
  const kind = mime.startsWith("video/") ? "video" : "photo";
  const {data:asset,error:metadataError} = await supabase.from("media_assets").insert({
    owner_id:user.id,storage_bucket:BUCKET,storage_path:stored.path,mime_type:mime,
    size_bytes:bytes.byteLength,sha256,original_filename:filename,asset_key:assetKey,
    kind,upload_status:"uploaded",source_kind:"direct_upload"
  }).select("id,asset_key,storage_bucket,storage_path,mime_type,size_bytes,sha256,upload_status").single();
  if (metadataError || !asset) {
    await supabase.storage.from(BUCKET).remove([stored.path]);
    return Response.json({error:"Media metadata registration failed; uploaded object was rolled back"},{status:500,headers:cors});
  }
  return Response.json({mediaId:asset.id,assetKey:asset.asset_key,bucket:asset.storage_bucket,
    path:asset.storage_path,mime:asset.mime_type,size:asset.size_bytes,sha256:asset.sha256,
    status:asset.upload_status},{status:201,headers:cors});
});
