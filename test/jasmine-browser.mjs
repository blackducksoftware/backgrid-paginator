// Config for jasmine-browser-runner (https://jasmine.github.io/setup/browser.html).
// See jasmine-browser.min.mjs for the variant that tests the minified build.
export default {
  srcDir: ".",
  // Order matters: these are loaded as plain <script> tags, dependencies first.
  // They come from node_modules so the specs run against the exact versions
  // pinned in package.json.
  srcFiles: [
    "node_modules/jquery/dist/jquery.js",
    "node_modules/underscore/underscore.js",
    "node_modules/backbone/backbone.js",
    "node_modules/backgrid/lib/backgrid.js",
    "node_modules/backbone.paginator/lib/backbone.paginator.js",
    "backgrid-paginator.js"
  ],
  specDir: "test",
  specFiles: ["p*.js"],
  env: {
    stopSpecOnExpectationFailure: false,
    random: true
  },
  browser: {
    name: process.env.JASMINE_BROWSER || "headlessChrome"
  }
};
