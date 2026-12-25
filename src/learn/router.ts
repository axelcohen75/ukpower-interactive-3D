import { useEffect, useState } from "react";

export type Route =
  | { name: "home" }
  | { name: "notion"; slug: string }
  | { name: "part"; id: string }
  | { name: "lab"; scenario?: string };

// Hash routing: GitHub Pages serves a single index.html, so path-based routes
// would 404 on refresh. "#/n/efa-day" always lands back on this app.
function parse(hash: string): Route {
  const raw = hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  if (path === "/lab") {
    const scenario = new URLSearchParams(query).get("scenario") ?? undefined;
    return { name: "lab", scenario };
  }
  const notion = path.match(/^\/n\/([a-z0-9-]+)$/);
  if (notion) return { name: "notion", slug: notion[1] };
  const part = path.match(/^\/p\/([a-z0-9-]+)$/);
  if (part) return { name: "part", id: part[1] };
  return { name: "home" };
}

export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return parse(hash);
}

export const partHref = (id: string) => `#/p/${id}`;
export const notionHref = (slug: string) => `#/n/${slug}`;
export const labHref = (scenario?: string) => (scenario ? `#/lab?scenario=${scenario}` : "#/lab");
