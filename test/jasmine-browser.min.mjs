// Same as jasmine-browser.mjs, but runs the specs against the minified build.
import config from "./jasmine-browser.mjs";

export default {
  ...config,
  srcFiles: config.srcFiles.map((f) =>
    f === "backgrid-paginator.js" ? "backgrid-paginator.min.js" : f
  )
};
