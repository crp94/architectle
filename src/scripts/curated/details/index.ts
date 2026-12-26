import a from './a.json';
import b from './b.json';
import c from './c.json';
import d from './d.json';
import type { DetailFile } from './shape';

/** Hand-picked details per building id; see `npm run data:details`. */
export const CURATED_DETAILS: DetailFile = { ...a, ...b, ...c, ...d };
