// Checks every link on the Resources tab still answers: node scripts/check-resources.mjs
import { ALL_LINKS } from '../js/resources.js';
let bad = 0;
for (const url of [...new Set(ALL_LINKS)]) {
  try {
    const r = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (!r.ok) { bad++; console.log(r.status, url); }
  } catch (e) { bad++; console.log('ERR', url, e.message); }
}
console.log(bad ? `${bad} broken link(s)` : 'All links OK');
process.exit(bad ? 1 : 0);
