// Agreeing With Priya, Twice
// (u-silver-gecko-29-1519-the-funniest-one-line-excuse-eac35220)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) a funny one-line excuse for
// falling asleep in a meeting, blurted on waking, (2) a sharp
// twist about waking up caught, (3) sounds like a real worker
// improvising an excuse, (4) fresh, not the tired office cliche,
// (5) clean, short, everyday. Gate: 1-160 characters.
//
// Design (makefun-winning-patterns §0/§1): blind round, so the
// field's canonical motif is executed, not avoided — title
// frequency in the 1,691 listed submissions: "slide" 129,
// "buffering" 108, "forehead" 39, "nod" 59, "snore" 25,
// "action item" 35. One engine (§1.12): the caught sound
// redefined as agreement. The nod/agree motif is canonical; the
// unique detail is Priya, agreed with loudly, twice ("priya" in
// 3 of 1,691 titles, "twice" in 5). The closing question is a
// new fact (§1.4) — the agreement is about to become an action
// item — not an echo of sleeping. Anti-rigidity deviation (§6):
// two one-word fragments ("Loudly. Twice.") as the rhythm, no
// em-dash twist, unlike our previous excuse entries.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE = "That snore was me agreeing with Priya.";
const FRAGMENTS = "Loudly. Twice.";
const CLOSE =
  "Can someone tell me what I just agreed to before it becomes my action item?";

const LINE = `${EXCUSE} ${FRAGMENTS} ${CLOSE}`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
// Revision 1: engine guards — the snore-as-agreement redefinition
// and the named colleague are the whole machine, so refuse to
// ship if a future edit softens either into a generic apology.
if (!EXCUSE.includes("snore was me agreeing with Priya")) {
  throw new Error("excuse must keep the snore redefined as agreeing with Priya");
}
if (FRAGMENTS !== "Loudly. Twice.") {
  throw new Error("fragments must keep the loud, twice escalation");
}
// Revision 2: closing-fact guard — the action item is the new
// fact the line ends on (§1.4); without it the excuse has no
// consequence. The line is blurted speech, not quoted (§1.5
// deviation: bare speech, no wrapping quotes or stage direction).
if (!CLOSE.includes("before it becomes my action item")) {
  throw new Error("close must keep the action item as the new fact");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
// Revision 3: closing-question guard — the line ends on a
// genuine question to the room (he needs the agreement
// explained before it lands on him), so the close must end
// with "?", and the two one-word fragments are the rhythm,
// so each must appear exactly once — a duplicated fragment
// would turn the escalation into a stutter.
if (!CLOSE.endsWith("?")) {
  throw new Error("close must end with a question mark");
}
if (LINE.split("Loudly.").length !== 2 || LINE.split("Twice.").length !== 2) {
  throw new Error("fragments must each appear exactly once");
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
