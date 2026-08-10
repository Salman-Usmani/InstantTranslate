export type AppRouteState = {
  detailsQuery?: string;
  isPopup?: boolean;
  selectedText?: string;
};

export function resolveRouteState(rawUrl?: string | null): AppRouteState {
  if (!rawUrl) {
    return {};
  }

  let normalizedUrl = rawUrl;
  const intentIndex = rawUrl.indexOf('#Intent');
  if (intentIndex !== -1) {
    normalizedUrl = rawUrl.substring(0, intentIndex);
  }

  if (normalizedUrl.startsWith('intent://')) {
    normalizedUrl = normalizedUrl.replace(/^intent:.*?\/\//, 'instanttranslate://');
  }

  try {
    const parsed = new URL(normalizedUrl);
    const isDetailsHost = parsed.host === 'details';
    const isDetailsPath = parsed.pathname === '/details' || parsed.pathname === 'details';
    if (isDetailsHost || isDetailsPath) {
      return {
        detailsQuery: parsed.searchParams.get('query') ?? undefined,
      };
    }
  } catch {
    const match = /[?&]query=([^&]+)/.exec(rawUrl);
    if (match) {
      return {
        detailsQuery: decodeURIComponent(match[1]),
      };
    }
  }

  return {};
}
