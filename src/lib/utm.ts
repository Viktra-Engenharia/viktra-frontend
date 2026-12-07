// Keeps the visitor's campaign (UTM) across pages and tells the team where a WhatsApp lead came from.
// No personal data: only the five standard campaign parameters, sanitised and kept in sessionStorage.

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORE = 'viktra_utm';

type Utm = Partial<Record<(typeof KEYS)[number], string>>;

// Values end up in a WhatsApp message and in the URL: keep them short and plain.
const clean = (value: string) => value.replace(/[^\w.\- +]/g, '').slice(0, 40);

function readStored(): Utm {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? '{}') as Utm;
  } catch {
    return {};
  }
}

/**
 * Stores the UTMs of the landing URL; on later pages without UTMs, puts the stored ones back into the
 * address bar (no reload) so GA4 keeps attributing the whole session to the original campaign.
 * Must run before GTM loads.
 */
export function captureUtm(): void {
  try {
    const params = new URLSearchParams(location.search);
    const found: Utm = {};
    for (const key of KEYS) {
      const value = params.get(key);
      if (value) found[key] = clean(value);
    }
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(STORE, JSON.stringify(found));
      return;
    }
    const stored = readStored();
    if (Object.keys(stored).length === 0) return;
    for (const key of KEYS) {
      const value = stored[key];
      if (value) params.set(key, value);
    }
    history.replaceState(history.state, '', `${location.pathname}?${params.toString()}${location.hash}`);
  } catch {
    // Storage blocked (private mode, in-app browsers): attribution still works on the landing page itself.
  }
}

/** "instagram/bio" style label of the current campaign, or '' when the visit has no UTMs. */
function origin(): string {
  const { utm_source: source, utm_medium: medium } = readStored();
  return [source, medium].filter(Boolean).join('/');
}

/** Appends "(origem: instagram/bio)" to a wa.me link's pre-filled message, once. */
export function tagWhatsAppLink(link: HTMLAnchorElement): void {
  const label = origin();
  if (!label || !link.href.startsWith('https://wa.me/') || !link.href.includes('text=')) return;
  if (link.href.includes(encodeURIComponent('(origem:'))) return;
  link.href += encodeURIComponent(`\n\n(origem: ${label})`);
}
