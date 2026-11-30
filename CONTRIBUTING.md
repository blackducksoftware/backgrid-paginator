Bug Report
==========

If you are submitting a bug report against a stable release, please check
whether you have the latest release and your bug has been fixed in one of the
newer versions. If it has been fixed, download the latest version and come back
if the issue persists.

You should open a new issue ticket only if the issue has not been reported
before. Please search the issue list, including all the closed bugs before you
submit a new issue ticket. If the issue has been reported before, you should
reopen the old one.

When reporting a new issue, you should use a succinct and concise subject
line. In the body, you should write down the precise steps to reproduce the
issues, and the browser vendor and version you are using.

Basic Email etiquette applies.

Feature Request
===============

Please search the issue list first to see if your feature has already been
requested. All features are tagged with the tag `enhancement`. If there already
is an enchancement ticket, you can vote on it by putting in a +/-1 comment. If
you cannot find the `enhancement` you are looking for, you can open a new issue.

Please prefix the subject line with **[Feature Request]** so your issue will
stand out as a feature request. In the body, please lay out your rationale for
such new feature to aid decision making.

Basic Email etiquette is appreciated.

Building
========

The build uses plain npm scripts: [Terser](https://terser.org) minifies the
JavaScript and [clean-css](https://github.com/clean-css/clean-css) minifies the
CSS. You need [Node.js](https://nodejs.org) 22 or newer and a local install of
Google Chrome (used for the headless test run).

```shell
$ npm install
# Build backgrid-paginator.min.js and backgrid-paginator.min.css, then run the
# tests against both the source and the minified build
$ npm run dist

# Or individually
$ npm run build
$ npm test         # specs against backgrid-paginator.js
$ npm run test:min # specs against backgrid-paginator.min.js
```

Branching
=========

For every issue, there should be a branch for fixing that issue. When you are
happy with your changes, you can file a pull request from your feature branch
against Backgrid's master.


Code Style
==========
If you are filing a pull request, you should follow the guidelines below:

Javascript
----------

Please be aware that Backgrid.js uses 2 spaces for indentation. This project has
a [.jshintrc](.jshintrc) file defined, which is handy if you use
[jshint](http://www.jshint.com). In general, you should follow the
[Google Javascript Style Guide](http://google-styleguide.googlecode.com/svn/trunk/javascriptguide.xml). Backgrid.js's
code follows this coding style extremely closely, with 2 exceptions:

- `else` should be on its own line instead of the same line of the close `}` of
  the previous `if` block.
- " is preferred over ' in string literals because the project owner is cursed
   by C.

Testing
=======

Backgrid.js uses [Jasmine](https://jasmine.github.io) for testing, run in
headless Chrome by
[jasmine-browser-runner](https://jasmine.github.io/setup/browser.html):

```shell
$ npm test
# Or serve the specs at http://localhost:8888 to debug them in a browser
$ npm run test:serve
```

Set `JASMINE_BROWSER=firefox` (or `safari`, `MicrosoftEdge`) to use another
browser.

Commit Messages
===============

This
[Erlang/OTP commit message guideline](https://github.com/erlang/otp/wiki/Writing-good-commit-messages)
says it all. Take one minute to read it. If you are filing a pull request with
commit messages that don't follow this guideline, don't fret, take another
minute to rewrite them.

```shell
git log # find out how many commits you need to go back
git rebase -i HEAD~<number of changes to go back>
git push origin +<branch>:<branch>
```

Documentation
=============

If you make any changes to the documentation, since Backgrid.js uses
[Github Pages](http://pages.github.com), please do so in your `gh-pages` branch
and submit a pull request from that branch.

If you change any Javascript comment documentation, you should rebuild the API
document in `api/`. The API docs were generated with
[JSDuck <= 4.10.4](https://github.com/senchalabs/jsduck), a Ruby tool that is no
longer maintained and is not part of the npm build. Run it by hand if you have it:

```shell
$ jsduck backgrid-paginator.js --output api --title backgrid-paginator \
    --external "Backbone.Model,Backbone.Collection,Backbone.View,Backgrid.Grid,Backgrid.Column" \
    --no-source --categories categories.json --warnings=-no_doc --pretty-json
```

Changes that come with tests are more equal than others.

Pull requests that follow the above guidelines will get merged quicker than
others.

### Note:

Don't forget to keep your tree in sync with upstream before you submit a
pull request. Usage of git-rebase is optional but encouraged.
