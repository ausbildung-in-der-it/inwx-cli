import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_INWX_NAMESERVERS, parseNameservers, usesOnlyInwxNameservers } from '../src/nameservers.js';

test('Default-Nameserver enthalten ns3.inwx.eu', () => {
  assert.deepEqual(DEFAULT_INWX_NAMESERVERS, ['ns.inwx.de', 'ns2.inwx.de', 'ns3.inwx.eu']);
  assert.deepEqual(parseNameservers(undefined), DEFAULT_INWX_NAMESERVERS);
});

test('parseNameservers normalisiert Schreibweisen', () => {
  assert.deepEqual(parseNameservers(' NS.inwx.de , ns2.inwx.de. ,,ns3.inwx.eu'), DEFAULT_INWX_NAMESERVERS);
});

test('usesOnlyInwxNameservers: jede Teilmenge der INWX-Server braucht eine Zone', () => {
  // teststark.de, 09.12.2026: drei INWX-Server, aber keine Zone angelegt -> DENIC lehnte ab
  assert.equal(usesOnlyInwxNameservers(['ns.inwx.de', 'ns2.inwx.de', 'ns3.inwx.eu']), true);
  assert.equal(usesOnlyInwxNameservers(['ns.inwx.de', 'ns2.inwx.de']), true);
  assert.equal(usesOnlyInwxNameservers(['ns2.inwx.de', 'ns3.inwx.eu', 'ns4.inwx.com', 'ns5.inwx.net']), true);
});

test('usesOnlyInwxNameservers: fremde Nameserver brauchen keine INWX-Zone', () => {
  assert.equal(usesOnlyInwxNameservers(['ns1.vercel-dns.com', 'ns2.vercel-dns.com']), false);
  assert.equal(usesOnlyInwxNameservers(['ns.inwx.de', 'ns1.example.net']), false);
  assert.equal(usesOnlyInwxNameservers([]), false);
});
