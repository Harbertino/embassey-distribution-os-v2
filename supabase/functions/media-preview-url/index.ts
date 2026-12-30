// Owner-only private media preview URL issuer.
// Uses the caller's JWT and RLS; never uses a service-role key.
// Signed URLs expire after 60 seconds and are not persisted.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BUCKET = "edos-staging-media";
const ORIGIN = "https://embassey-distribution-os-staging.pages.dev";
const TTL_SECONDS = 60;

function headers(origin: string | null): HeadersInit {
  const h: Record<string,string> = {
    "Vary":"Origin",
    "Cache-Control":"no-store",
    "Pragma":"no-cache",
    "Access-Control-Allow-Headers":"authorization, apikey, content-type",
    "Access-Control-Allow-Methods":"POST, OPTIONS"
  };
  if (origin === ORIGIN) h["Access-Control-Allow-Origin"] = ORIGIN;
  return h;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("Origin");
  const cors = headers(origin);
  if (origin !== ORIGIN) return Response.json({error:"Origin not allowed"},{status:403,headers:cors});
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

  let input: {mediaId?: unknown};
  try { input = await req.json(); }
  catch { return Response.json({error:"Valid JSON body required"},{status:400,headers:cors}); }
  const mediaId = String(input?.mediaId ?? "").trim();
  if (!/^[0-9]{1,20}$/.test(mediaId)) return Response.json({error:"Valid mediaId required"},{status:400,headers:cors});

  // Explicit owner filter is intentional: operators may read metadata under
  // the current metadata policy, but must not mint another user's Storage URL.
  const {data:asset,error:assetError} = await supabase.from("media_assets")
    .select("id,owner_id,storage_bucket,storage_path,upload_status,mime_type")
    .eq("id",mediaId).eq("owner_id",user.id).maybeSingle();
  if (assetError || !asset || asset.storage_bucket !== BUCKET ||
      asset.upload_status !== "uploaded" || !asset.storage_path ||
      !asset.storage_path.startsWith(user.id + "/")) {
    return Response.json({error:"Media not found or not accessible"},{status:404,headers:cors});
  }

  const {data:signed,error:signedError} = await supabase.storage.from(BUCKET)
    .createSignedUrl(asset.storage_path,TTL_SECONDS);
  if (signedError || !signed?.signedUrl) {
    return Response.json({error:"Private media preview could not be issued"},{status:403,headers:cors});
  }
  return Response.json({
    mediaId:asset.id,
    url:signed.signedUrl,
    expiresIn:TTL_SECONDS,
    mime:asset.mime_type
  },{status:200,headers:cors});
});
