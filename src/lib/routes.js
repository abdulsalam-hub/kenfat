export const TAB_ROUTES = Object.freeze({
  home: "/",
  about: "/about",
  academics: "/academics",
  admissions: "/admissions",
  "school-life": "/school-life",
  news: "/news",
  contact: "/contact",
});

export function routeForTab(tab) {
  return TAB_ROUTES[tab] ?? null;
}

export function tabFromPath(pathname) {
  const normalizedPath = pathname.length > 1
    ? pathname.replace(/\\/+$/, "")
    : pathname;

  const entry = Object.entries(TAB_ROUTES).find(([, path]) => path === normalizedPath);
  return entry?.[0] ?? "notFound";
}
