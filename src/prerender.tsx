import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App";

// Used only by scripts/generate-site-files.mjs: renders a route's body to HTML so
// crawlers and link-preview bots see the real text without running JavaScript.
export function renderRoute(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}

export { postEntries } from "./data/posts";
