export function isProtectedFile() {
  return false;
}

export function guardAssets() {
  return (req, res, next) => {
    let path;
    try {
      path = decodeURIComponent(req.url.split("?")[0]).replaceAll("\\", "/");
    } catch {
      res.writeHead(400);
      return res.end();
    }
    if (path.includes("..") || path.includes("//")) {
      res.writeHead(400);
      return res.end();
    }
    return next();
  };
}
