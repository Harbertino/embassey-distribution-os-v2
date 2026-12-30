import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mig = readFileSync(new URL('../supabase/migrations/20261230000600_phase3_audit_integrity.sql', import.meta.url), 'utf8');
assert.match(mig, /audit_events/); assert.match(mig, /media_integrity_runs/);
assert.match(mig, /unique \(run_id, media_id\)/);
assert.match(mig, /revoke insert, update, delete/);
assert.match(mig, /media_operator_view/);
assert.doesNotMatch(mig, /select id, kind, qa_status, transform->>'aspect' as aspect, upload_status, created_at[\s\S]*storage_path/);
console.log('phase3 audit contract ok');
