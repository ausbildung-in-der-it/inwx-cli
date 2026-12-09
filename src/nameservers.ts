/** Standard-Nameserver von INWX, wie INWX sie selbst für neue Zonen vergibt. */
export const DEFAULT_INWX_NAMESERVERS = ['ns.inwx.de', 'ns2.inwx.de', 'ns3.inwx.eu'];

/** Alle bekannten INWX-Nameserver (inkl. der optionalen ns4/ns5). */
const INWX_NAMESERVERS = new Set([...DEFAULT_INWX_NAMESERVERS, 'ns4.inwx.com', 'ns5.inwx.net']);

/** Kommaseparierte Liste in normalisierte Nameserver (klein, ohne Leerzeichen und Schlusspunkt). */
export function parseNameservers(list: string | undefined): string[] {
  return (list ?? DEFAULT_INWX_NAMESERVERS.join(','))
    .split(',')
    .map((server) => server.trim().toLowerCase().replace(/\.$/, ''))
    .filter(Boolean);
}

/**
 * true, wenn die Domain ausschließlich an INWX-Nameserver delegiert wird. Dann muss
 * bei INWX eine Zone existieren, sonst antworten die Server mit REFUSED und die
 * Nameserverprüfung der Registry (z. B. DENIC) schlägt fehl.
 */
export function usesOnlyInwxNameservers(ns: string[]): boolean {
  return ns.length > 0 && ns.every((server) => INWX_NAMESERVERS.has(server));
}
