import { jsx } from 'preact/jsx-runtime';

// node_modules/@quartz-community/utils/dist/path.js
function pathToRoot(slug2) {
  let rootPath = slug2.split("/").filter((x) => x !== "").slice(0, -1).map((_) => "..").join("/");
  if (rootPath.length === 0) {
    rootPath = ".";
  }
  return rootPath;
}
var LATIN_FOLDS = {
  \u0142: "l",
  \u0141: "L",
  \u00F8: "o",
  \u00D8: "O",
  \u0111: "d",
  \u0110: "D",
  \u00F0: "d",
  \u00D0: "D",
  \u0127: "h",
  \u0126: "H",
  \u0167: "t",
  \u0166: "T",
  \u0140: "l",
  \u013F: "L",
  \u0131: "i",
  \u019A: "l",
  \u0180: "b",
  \u0268: "i",
  \u0289: "u",
  \u00DF: "ss",
  "\u1E9E": "SS",
  \u00E6: "ae",
  \u00C6: "AE",
  \u0153: "oe",
  \u0152: "OE",
  \u00FE: "th",
  \u00DE: "Th"
};
new RegExp(`[${Object.keys(LATIN_FOLDS).join("")}]`, "gu");
var Logo = ({ fileData, displayClass }) => {
  const baseDir = pathToRoot(fileData.slug);
  return /* @__PURE__ */ jsx("a", { href: baseDir, class: `site-logo-link ${displayClass ?? ""}`, children: /* @__PURE__ */ jsx("img", { src: `${baseDir}/static/logo.jpg`, alt: "Site Logo", class: "site-logo" }) });
};
Logo.css = `
.site-logo-link {
  display: block;
  text-align: center;
}
.site-logo {
  display: block;
  width: clamp(120px, 25vw, 240px);
  height: auto;
  margin: 0 auto;
}
`;
var Logo_default = (() => Logo);

export { Logo_default as Logo };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map