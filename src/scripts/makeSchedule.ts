// One-off generator for src/data/schedule.json, kept for the record and for
// appending future cycles. Entries already in the file are NEVER rewritten:
// they are the history players' results, streaks and past puzzles refer to.
//   npx tsx src/scripts/makeSchedule.ts <cycles-to-append>
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { featuredBuildings } from '@/lib/pool';
import { mulberry32, shuffledCycle } from '@/lib/daily';

const FILE = 'src/data/schedule.json';
/** No architect is the answer twice within this many days. */
const ARCHITECT_GAP = 9;
/** No building returns within this many days. */
const BUILDING_GAP = 70;

const pool = featuredBuildings();
const schedule: string[] = existsSync(FILE)
  ? (JSON.parse(readFileSync(FILE, 'utf8')) as string[])
  // The launch cycle, exactly as the original date-seeded shuffle dealt it.
  : shuffledCycle(pool.length, 0).map((i) => pool[i].id);
const architectOf = new Map(pool.map((b) => [b.id, b.architectId]));

function cycle(seed: number): string[] | null {
  const rng = mulberry32(seed);
  const left = [...pool];
  const out = [...schedule];
  while (left.length > 0) {
    const recentArchitects = new Set(out.slice(-ARCHITECT_GAP).map((id) => architectOf.get(id)));
    const recentBuildings = new Set(out.slice(-BUILDING_GAP));
    const remaining = new Map<string, number>();
    for (const b of left) remaining.set(b.architectId, (remaining.get(b.architectId) ?? 0) + 1);
    const options = left.filter((b) => !recentArchitects.has(b.architectId) && !recentBuildings.has(b.id));
    if (options.length === 0) return null;
    // Favour architects with most buildings left, so none bunch up at the end.
    const weight = (id: string) => (remaining.get(id) ?? 0) ** 2;
    let pick = rng() * options.reduce((sum, b) => sum + weight(b.architectId), 0);
    const chosen = options.find((b) => { pick -= weight(b.architectId); return pick <= 0; }) ?? options[0];
    out.push(chosen.id);
    left.splice(left.indexOf(chosen), 1);
  }
  return out.slice(schedule.length);
}

for (let n = Number(process.argv[2] ?? 0); n > 0; n -= 1) {
  let next: string[] | null = null;
  for (let seed = schedule.length; next === null && seed < schedule.length + 5000; seed += 1) next = cycle(seed);
  if (!next) throw new Error('no valid cycle found; relax the gaps');
  schedule.push(...next);
}
writeFileSync(FILE, `${JSON.stringify(schedule, null, 1)}\n`);
console.log(`${schedule.length} puzzles`);
