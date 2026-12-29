import fs from "node:fs";
for (const page of ["index.html", "cv.html"]) {
  const path = "dist/" + page;
  const html = fs
    .readFileSync(path, "utf8")
    .replace(
      /<script type="module" crossorigin src="([^"]+)"><\/script>/,
      '<script defer src="$1"></script>',
    )
    .replaceAll('rel="stylesheet" crossorigin', 'rel="stylesheet"');
  const script = html.match(/<script defer src="([^"]+)"/)?.[1];
  if (!script || html.includes('rel="modulepreload"'))
    throw Error("Expected an independent script for " + page);
  const asset = "dist/" + script;
  const body =
    '(()=>{"use strict";\n' + fs.readFileSync(asset, "utf8") + "\n})();";
  // Fail the build if Vite produced a module import that cannot run offline.
  new Function(body);
  fs.writeFileSync(asset, body);
  fs.writeFileSync(path, html);
}
