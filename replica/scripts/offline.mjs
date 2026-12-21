import { readFileSync, writeFileSync } from "node:fs";
const file = "dist/client/index.html";
const html = readFileSync(file, "utf8")
  .replace('type="module"', "defer")
  .replaceAll(" crossorigin", "");
writeFileSync(file, html);

// Produce an additional portable copy with the same React tree and compiled styles.
const directory = "dist/client/";
const types = {
  jpg: "image/jpeg",
  webp: "image/webp",
  png: "image/png",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  ttf: "font/ttf",
  woff: "font/woff",
  woff2: "font/woff2",
};
function embed(source) {
  return source.replace(/\.\/(?:media\/[\w.-]+|favicon\.ico)/g, (path) => {
    const type = types[path.split(".").pop()];
    if (!type) throw Error("Unknown file type: " + path);
    return (
      "data:" +
      type +
      ";base64," +
      readFileSync(directory + path).toString("base64")
    );
  });
}
const js = embed(
  readFileSync(
    directory + html.match(/<script defer src="([^"]+)"/)[1],
    "utf8",
  ),
).replace(/<\/script/gi, "<\\/script");
const css = embed(
  readFileSync(
    directory + html.match(/rel="stylesheet" href="([^"]+)"/)[1],
    "utf8",
  ),
);
const standalone = embed(
  html
    .replace(/<script defer.*?<\/script>/, "")
    .replace(/<link rel="stylesheet"[^>]+>/, () => "<style>" + css + "</style>")
    .replace("</body>", () => "<script>" + js + "</script></body>"),
);
writeFileSync("dist/index.html", standalone);
