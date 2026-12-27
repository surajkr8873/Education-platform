export const staticPreview = document.documentElement.hasAttribute(
  "data-edupath-static",
);

export function media(name) {
  return staticPreview
    ? new URL("./edupath-app/" + name, document.baseURI).href
    : "/" + name;
}
export function routeUrl(route) {
  return staticPreview
    ? location.href.split("#")[0] + "#" + route
    : location.origin + route;
}
