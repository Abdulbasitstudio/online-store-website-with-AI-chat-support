import assert from "node:assert/strict";
import { bm25, loadChunks, top } from "../lib/rag.ts";
import type { SiteId } from "../lib/sites.ts";

const cases: [SiteId, string, string][] = [
  ["shop", "Can I return a light?", "Return window"],
  ["shop", "How long is delivery to Austria?", "Delivery times and costs"],
];
let failed = 0;
for (const [site, q, want] of cases) {
  const chunks = await loadChunks(site);
  const got = top(chunks, bm25(q, chunks), 3).map(c => c.heading);
  const ok = got.includes(want);
  if (!ok) failed++;
  console.log(ok ? "PASS" : "FAIL", site, q, "->", got.join(" | "));
}
assert.equal(failed, 0);

