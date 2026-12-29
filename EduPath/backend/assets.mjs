import { currentUser } from "./auth.mjs";

export function isProtectedFile(path) {
  return (
    /(?:^|\/)(private|notes-pdf)(\/|$)/i.test(path) || /\.pdf$/i.test(path)
  );
}

export function guardAssets(db, development = false) {
  return async (req, res, next) => {
    let path;
    try {
      path = decodeURIComponent(req.url.split("?")[0]).replaceAll("\\", "/");
    } catch {
      res.writeHead(400);
      return res.end();
    }
    // Development also exposes Vite's source modules.
    const source =
      development &&
      ((path.startsWith("/@fs/") && !path.includes("/node_modules/")) ||
        (/^\/src\//.test(path) &&
          !/^\/src\/(main\.jsx|Account\.jsx|studio\/(session\.jsx|study-desk\.webp)|styles\/(studio|account)\.css)$/.test(
            path,
          )));
    if (
      !source &&
      !isProtectedFile(path) &&
      !path.includes("..") &&
      !path.includes("//")
    )
      return next();
    res.setHeader("Cache-Control", "private, no-store");
    try {
      if (await currentUser(req, db.statement)) return next();
      res.writeHead(401);
    } catch {
      res.writeHead(503);
    }
    res.end();
  };
}
