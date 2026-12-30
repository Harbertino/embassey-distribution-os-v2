// Phase 3 media-rehash: detection-only Storage integrity audit.
// Owner JWT or cron secret. Service-role server-side only, Storage read-only.
// Batch 25, cursor by media id, download_error never mismatch.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const ORIGIN = "https://embassey-distribution-os-staging.pages.dev";
const BUCKET = "edos-staging-media";
function headers(origin: string | null): HeadersInit {
  const h: Record<string,string> = {"Vary":"Origin","Cache-Control":"no-store",
    "Access-Control-Allow-Headers":"authorization, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods":"POST, OPTIONS"};
  if (origin === ORIGIN) h["Access-Control-Allow-Origin"] = ORIGIN;
  return h;
}
async function sha256Hex(buf: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("Origin");
  const cors = headers(origin);
  if (req.method === "OPTIONS") {
    if (origin !== ORIGIN) return Response.json({error:"Origin not allowed"},{status:403,headers:cors});
    return new Response(null,{status:204,headers:cors});
  }
  if (req.method !== "POST") return Response.json({error:"POST required"},{status:405,headers:cors});
  const url = Deno.env.get("SUPABASE_URL") || "";
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const cronSecret = Deno.env.get("EDOS_CRON_SECRET") || "";
  if (!url || !service) return Response.json({error:"Function configuration missing"},{status:503,headers:cors});
  const givenCron = req.headers.get("x-cron-secret") || "";
  let authorised = false;
  if (givenCron) {
    const adminCheck = createClient(url, service);
    const {data:valid} = await adminCheck.rpc("edos_cron_secret_valid", {p_secret: givenCron});
    authorised = valid === true || (!!cronSecret && givenCron === cronSecret);
  }
  if (!authorised) {
    if (origin !== ORIGIN) return Response.json({error:"Origin not allowed"},{status:403,headers:cors});
    const auth = req.headers.get("Authorization") || "";
    if (!auth.startsWith("Bearer ")) return Response.json({error:"Authentication required"},{status:401,headers:cors});
    const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const userClient = createClient(url, anon, {global:{headers:{Authorization:auth}}});
    const {data:{user}} = await userClient.auth.getUser();
    if (!user) return Response.json({error:"Invalid session"},{status:401,headers:cors});
    const {data:profile} = await userClient.from("profiles").select("role").eq("id", user.id).single();
    if (profile?.role !== "owner") return Response.json({error:"Owner only"},{status:403,headers:cors});
    authorised = true;
  }
  let input: {scope?: unknown; cursor?: unknown} = {};
  try { input = await req.json(); } catch { /* defaults */ }
  const scope = input.scope === "daily_approved" ? "daily_approved" : "weekly_full";
  const cursor = Number(input.cursor) || 0;
  const runId = scope + "-" + new Date().toISOString().slice(0,10);
  const admin = createClient(url, service);
  await admin.from("media_integrity_runs").upsert(
    {run_id: runId, scope, status: "running"}, {onConflict: "run_id", ignoreDuplicates: true});
  // Snapshot population once at run initiation; later approval changes do not alter it.
  const {data:existingSnap} = await admin.from("media_integrity_snapshot").select("media_id").eq("run_id",runId).limit(1);
  if (!existingSnap?.length) {
    let popQuery = admin.from("media_assets").select("id,sha256,storage_path,storage_bucket").order("id");
    if (scope === "daily_approved") {
      const {data:posts} = await admin.from("pipeline_posts")
        .select("approved_media_id").eq("status","approved").not("approved_media_id","is",null);
      const ids = [...new Set((posts||[]).map(p=>p.approved_media_id))];
      if (!ids.length) {
        await admin.from("media_integrity_runs").update({status:"completed",completed_at:new Date().toISOString()}).eq("run_id",runId);
        return Response.json({run_id:runId,scope,status:"completed",counts:{},cursor:null},{headers:cors});
      }
      popQuery = admin.from("media_assets").select("id,sha256,storage_path,storage_bucket").in("id",ids).order("id");
    }
    const {data:pop} = await popQuery;
    if (pop?.length) await admin.from("media_integrity_snapshot").upsert(
      pop.map(a=>({run_id:runId,media_id:a.id,expected_sha256:a.sha256,storage_path:a.storage_path,storage_bucket:a.storage_bucket||BUCKET})),
      {onConflict:"run_id,media_id",ignoreDuplicates:true});
  }
  const {data:snap,error} = await admin.from("media_integrity_snapshot")
    .select("media_id,expected_sha256,storage_path,storage_bucket")
    .eq("run_id",runId).gt("media_id",cursor).order("media_id").limit(25);
  const assets = (snap||[]).map(s=>({id:s.media_id,sha256:s.expected_sha256,storage_path:s.storage_path,storage_bucket:s.storage_bucket}));
  if (error) return Response.json({error:"run_incomplete"},{status:500,headers:cors});
  const counts: Record<string,number> = {};
  let lastId = cursor;
  for (const a of assets || []) {
    lastId = a.id;
    let result = "download_error", actual: string|null = null, errorCode: string|null = null;
    for (let attempt=0; attempt<3; attempt++) {
      const {data:blob,error:dlError} = await admin.storage.from(a.storage_bucket||BUCKET).download(a.storage_path);
      if (blob) { actual = await sha256Hex(await blob.arrayBuffer());
        result = actual === a.sha256 ? "match" : "mismatch"; errorCode = null; break; }
      errorCode = dlError?.message?.includes("not found") ? "not_found" : "download_failed";
      result = errorCode === "not_found" ? "not_found" : "download_error";
      if (result === "not_found") break;
      await new Promise(r=>setTimeout(r, attempt===0?2000:8000));
    }
    counts[result] = (counts[result]||0)+1;
    await admin.from("media_integrity_audits").upsert(
      {run_id:runId,media_id:a.id,expected_sha256:a.sha256,actual_sha256:actual,result,error_code:errorCode},
      {onConflict:"run_id,media_id"});
    if (result === "mismatch" || result === "download_error") {
      await admin.from("audit_events").insert({
        event_type: result === "mismatch" ? "integrity_mismatch" : "integrity_download_error",
        actor_type:"cron", actor_id:null, source:"media-rehash", correlation_id:runId,
        media_id:a.id, detail:{result, run_id:runId}});
    }
  }
  const done = (assets||[]).length < 25;
  await admin.from("media_integrity_runs").update({
    status: done ? "completed" : "running",
    completed_at: done ? new Date().toISOString() : null,
    cursor_checkpoint: lastId, result_counts: counts}).eq("run_id",runId);
  return Response.json({run_id:runId,scope,status:done?"completed":"running",counts,cursor:done?null:lastId},{headers:cors});
});
