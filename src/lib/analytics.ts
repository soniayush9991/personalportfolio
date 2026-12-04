// Google Analytics loads only when VITE_GA_MEASUREMENT_ID is set at build time.
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const id = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

export function trackPageView(path: string) {
  if (!id) return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id, { send_page_view: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);
  }
  window.gtag("event", "page_view", { page_path: path });
}
