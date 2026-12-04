import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { canonicalFor, metaFor, personJsonLd, routes } from "./lib/seo";
export { site } from "./data/site";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </StaticRouter>,
  );
