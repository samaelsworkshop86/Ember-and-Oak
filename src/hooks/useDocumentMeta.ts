import { useEffect } from 'react';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
}

export function useDocumentMeta({ title, description, canonicalPath }: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
      if (!element) {
        if (selector.startsWith('link')) {
          element = document.createElement('link');
          element.setAttribute('rel', 'canonical');
        } else {
          element = document.createElement('meta');
          if (selector.includes('property=')) {
            const match = selector.match(/property="([^"]+)"/);
            if (match) element.setAttribute('property', match[1]);
          } else {
            const match = selector.match(/name="([^"]+)"/);
            if (match) element.setAttribute('name', match[1]);
          }
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    const canonicalUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${basePath}${canonicalPath}`
        : `${basePath}${canonicalPath}`;

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', 'content', title);
    updateMeta('meta[name="twitter:description"]', 'content', description);
    updateMeta('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description, canonicalPath]);
}
