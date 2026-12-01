const fs = require("fs");

module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  // academicons excluded: purgecss strips the "\e" escapes from its icon codepoints, hiding the icons
  css: fs
    .readdirSync("_site/assets/css")
    .filter((f) => f.endsWith(".css") && !f.startsWith("academicons"))
    .map((f) => `_site/assets/css/${f}`),
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
