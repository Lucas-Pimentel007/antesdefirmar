const CHECKOUT_HOST_PATTERNS = [
  'pay.hotmart.com',
  'hotmart.com',
  'checkout',
  'kiwify.com',
  'eduzz.com',
  'monetizze.com',
  'braip.com',
  'stripe.com',
  'mercadopago',
];

function isSkippableScheme(rawUrl: string): boolean {
  const trimmed = rawUrl.trim().toLowerCase();
  return (
    !trimmed ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('javascript:')
  );
}

export function isCheckoutUrl(rawUrl: string | null | undefined): boolean {
  if (!rawUrl || isSkippableScheme(rawUrl)) return false;
  const lower = rawUrl.toLowerCase();
  return CHECKOUT_HOST_PATTERNS.some((pattern) => lower.includes(pattern));
}

/**
 * Merges window.location.search into targetUrl while preserving all
 * existing query parameters and hash fragments already present on targetUrl.
 */
export function appendCurrentUrlParams(targetUrl: string): string {
  if (typeof window === 'undefined' || isSkippableScheme(targetUrl)) {
    return targetUrl;
  }

  const incomingSearch = window.location.search;
  if (!incomingSearch || incomingSearch.length <= 1) {
    return targetUrl;
  }

  try {
    const incomingParams = new URLSearchParams(incomingSearch);
    if (Array.from(incomingParams.keys()).length === 0) {
      return targetUrl;
    }

    const destination = new URL(targetUrl, window.location.href);
    const existingKeys = new Set(Array.from(destination.searchParams.keys()));

    // Preserve every existing parameter on destination; only add missing ones from current URL.
    incomingParams.forEach((value, key) => {
      if (!existingKeys.has(key)) {
        destination.searchParams.append(key, value);
      }
    });

    return destination.toString();
  } catch {
    return targetUrl;
  }
}

function patchAnchorElement(anchor: HTMLAnchorElement): void {
  const rawHref = anchor.getAttribute('href');
  if (!rawHref || isSkippableScheme(rawHref)) return;

  if (isCheckoutUrl(rawHref) || anchor.dataset.checkoutLink === 'true') {
    const merged = appendCurrentUrlParams(rawHref);
    if (merged !== rawHref) {
      anchor.setAttribute('href', merged);
    }
    // Ensure external checkout link always opens natively so pixel.js captures IC reliably
    if (anchor.getAttribute('target') !== '_blank') {
      anchor.setAttribute('target', '_blank');
    }
    if (anchor.getAttribute('rel') !== 'noopener noreferrer') {
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  }
}

function patchFormElement(form: HTMLFormElement): void {
  const rawAction = form.getAttribute('action');
  if (!rawAction || !isCheckoutUrl(rawAction)) return;

  const merged = appendCurrentUrlParams(rawAction);
  if (merged !== rawAction) {
    form.setAttribute('action', merged);
  }

  const incomingParams = new URLSearchParams(window.location.search);
  incomingParams.forEach((value, key) => {
    const existingField = form.querySelector(`input[name="${CSS.escape(key)}"]`);
    if (!existingField) {
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = key;
      hidden.value = value;
      hidden.setAttribute('data-url-param-propagated', 'true');
      form.appendChild(hidden);
    }
  });
}

function patchIframeElement(iframe: HTMLIFrameElement): void {
  const rawSrc = iframe.getAttribute('src');
  if (!rawSrc || !isCheckoutUrl(rawSrc)) return;

  const merged = appendCurrentUrlParams(rawSrc);
  if (merged !== rawSrc) {
    iframe.setAttribute('src', merged);
  }
}

function patchInlineOnclickElements(): void {
  const elements = document.querySelectorAll<HTMLElement>('[onclick]');
  elements.forEach((el) => {
    const handler = el.getAttribute('onclick');
    if (!handler || !isCheckoutUrl(handler)) return;

    const updated = handler.replace(/https?:\/\/[^\s'"`)]+/g, (matchedUrl) => {
      if (!isCheckoutUrl(matchedUrl)) return matchedUrl;
      return appendCurrentUrlParams(matchedUrl);
    });

    if (updated !== handler) {
      el.setAttribute('onclick', updated);
    }
  });
}

export function propagateUrlParamsToDOM(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(patchAnchorElement);
  document.querySelectorAll<HTMLFormElement>('form[action]').forEach(patchFormElement);
  document.querySelectorAll<HTMLIFrameElement>('iframe[src]').forEach(patchIframeElement);
  patchInlineOnclickElements();
}

let initialized = false;

/**
 * Keeps all checkout links, forms, iframes, and inline onclick redirects synced
 * with window.location.search without ever blocking native link clicks.
 */
export function initUrlParamPropagation(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || initialized) {
    return;
  }
  initialized = true;

  // Expose helper globally in case external scripts or inline handlers call it
  (window as unknown as Record<string, unknown>).appendCurrentUrlParams = appendCurrentUrlParams;

  const run = () => propagateUrlParamsToDOM();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }

  // Re-sync before a click finishes — never calls preventDefault/stopPropagation
  // so lowtrack.com.br/pixel.js receives the real native <a> click event.
  document.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (anchor) patchAnchorElement(anchor);
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target as HTMLFormElement | null;
      if (form && form.tagName === 'FORM') patchFormElement(form);
    },
    { capture: true, passive: true }
  );

  // Observe dynamically mounted nodes (React updates, injected elements, iframes)
  const observer = new MutationObserver(() => {
    propagateUrlParamsToDOM();
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    });
  }
}
