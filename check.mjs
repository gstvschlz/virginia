import assert from 'node:assert/strict';
import { ZONES, countryOf, text, time } from './zones.js';

const names = new Intl.DisplayNames('pt-BR', { type: 'region' });
for (const [country, list] of Object.entries(ZONES)) {
  assert.match(time(country), /^\d\d:\d\d$/, country);
  assert.notEqual(names.of(country), country, `sem nome: ${country}`);
  for (const zone of list.split(' ')) {
    if (country === 'XK') continue; // Kosovo não tem fuso próprio na IANA: o aparelho informa Belgrado
    assert.equal(countryOf(zone), country, zone);
    // o navegador pode informar o nome antigo do fuso
    const reported = new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone;
    assert.equal(countryOf(reported), country, `${zone} -> ${reported}`);
  }
}

const winter = new Date('2026-12-16T18:04:00Z');
const summer = new Date('2026-07-01T23:30:00Z');
assert.equal(text('BR', 'PT', winter), '🇧🇷15:04\n🇵🇹18:04');
assert.equal(text('BR', 'PT', summer), '🇧🇷20:30\n🇵🇹00:30'); // horário de verão e meia-noite
assert.equal(text('IN', 'AU', winter), '🇮🇳23:34\n🇦🇺05:04');
console.log(`ok: ${Object.keys(ZONES).length} países`);
