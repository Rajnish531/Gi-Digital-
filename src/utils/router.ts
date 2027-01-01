import { useCallback, useEffect, useState } from 'react';

export interface RouteState {
  pathname: string;
  search: string;
  params: URLSearchParams;
}

function readLocation(): RouteState {
  const pathname = window.location.pathname || '/';
  const search = window.location.search || '';
  return {
    pathname: pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname,
    search,
    params: new URLSearchParams(search),
  };
}

export function useAppRouter() {
  const [route, setRoute] = useState<RouteState>(() => readLocation());

  useEffect(() => {
    const onPopState = () => {
      setRoute(readLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://')) {
      window.location.assign(to);
      return;
    }
    const targetUrl = new URL(to, window.location.origin);
    const current = `${window.location.pathname}${window.location.search}`;
    const next = `${targetUrl.pathname}${targetUrl.search}`;
    if (current !== next) {
      window.history.pushState({}, '', next);
    }
    setRoute(readLocation());
    if (targetUrl.hash) {
      const id = targetUrl.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}

export function updatePageMeta(
  title: string,
  description: string,
  canonicalPath?: string,
  options?: { noIndex?: boolean },
) {
  document.title = title;
  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    options?.noIndex ? 'noindex, nofollow' : 'index, follow',
  );

  if (canonicalPath) {
    const absoluteUrl = `${window.location.origin}${canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', absoluteUrl);
    setMeta('meta[property="og:url"]', 'property', 'og:url', absoluteUrl);
  }
}
