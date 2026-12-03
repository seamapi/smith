# Smith

[![npm](https://img.shields.io/npm/v/@seamapi/smith.svg)](https://www.npmjs.com/package/@seamapi/smith)
[![GitHub Actions](https://github.com/seamapi/smith/actions/workflows/check.yml/badge.svg)](https://github.com/seamapi/smith/actions/workflows/check.yml)

Metalsmith wrapper for Seam API code and doc generation.

## Description

TODO

## Installation

Add this as a dependency to your project using [npm] with

```
$ npm install @seamapi/smith
```

[npm]: https://www.npmjs.com/

### Shared ESLint config

To use Smith's defaults, re-export the shared config from `eslint.config.mjs`:

```js
export { default } from '@seamapi/smith/eslint-config'
```

See `peerDependencies.eslint` in [`package.json`](package.json) for the ESLint version range.
For TypeScript ESM, the default resolver maps `.js` specifiers to `.ts` and `.tsx`
sources. If you configure your own Import X resolver, it replaces the default,
so it must handle those aliases if you use them.
The config flags direct self-imports and checks for import cycles without
following external dependencies. It does not ban relative parent imports.

## Development and Testing

### Quickstart

Use the Node.js and npm versions specified in the [Requirements](#requirements).

```
$ git clone https://github.com/seamapi/smith.git
$ cd smith
$ npm install
$ npm run test:watch
```

The test scripts build Smith before starting AVA.

Primary development tasks are defined under `scripts` in `package.json`
and available via `npm run`.
View them with

```
$ npm run
```

### Source code

The [source code] is hosted on GitHub.
Clone the project with

```
$ git clone git@github.com:seamapi/smith.git
```

[source code]: https://github.com/seamapi/smith

### Requirements

Use [Node.js] and [npm] versions that satisfy `devEngines` in [`package.json`](package.json).
You will also need a [Node.js debugging] client.

Install the development dependencies with

```
$ npm install
```

[Node.js]: https://nodejs.org/
[Node.js debugging]: https://nodejs.org/en/docs/guides/debugging-getting-started/
[npm]: https://www.npmjs.com/

### Publishing

#### Automatic

New versions are released automatically with [semantic-release]
as long as commits follow the [Angular Commit Message Conventions].

[Angular Commit Message Conventions]: https://semantic-release.gitbook.io/semantic-release/#commit-message-format
[semantic-release]: https://semantic-release.gitbook.io/

#### Manual

Publish a new version by triggering a [version workflow_dispatch on GitHub Actions].
The `version` input will be passed as the first argument to [npm-version].

This may be done on the web or using the [GitHub CLI] with

```
$ gh workflow run version.yml --raw-field version=<version>
```

[GitHub CLI]: https://cli.github.com/
[npm-version]: https://docs.npmjs.com/cli/version
[version workflow_dispatch on GitHub Actions]: https://github.com/seamapi/smith/actions?query=workflow%3Aversion

## GitHub Actions

_GitHub Actions should already be configured: this section is for reference only._

The following repository secrets must be set on [GitHub Actions]:

- `GH_TOKEN`: A personal access token for the bot user with
  `packages:write` and `contents:write` permission.
- `GIT_USER_NAME`: The GitHub bot user's real name.
- `GIT_USER_EMAIL`: The GitHub bot user's email.
- `GPG_PRIVATE_KEY`: The GitHub bot user's [GPG private key].
- `GPG_PASSPHRASE`: The GitHub bot user's GPG passphrase.

[GitHub Actions]: https://github.com/features/actions
[GPG private key]: https://github.com/marketplace/actions/import-gpg#prerequisites

## Contributing

> If using squash merge, edit and ensure the commit message follows the [Angular Commit Message Conventions] specification.
> Otherwise, each individual commit must follow the [Angular Commit Message Conventions] specification.

1. Create your feature branch (`git checkout -b my-new-feature`).
2. Make changes.
3. Commit your changes (`git commit -am 'Add some feature'`).
4. Push to the branch (`git push origin my-new-feature`).
5. Create a new draft pull request.
6. Ensure all checks pass.
7. Mark your pull request ready for review.
8. Wait for the required approval from the code owners.
9. Merge when ready.

[Angular Commit Message Conventions]: https://semantic-release.gitbook.io/semantic-release/#commit-message-format

## License

This npm package is licensed under the MIT license.

## Warranty

This software is provided by the copyright holders and contributors "as is" and
any express or implied warranties, including, but not limited to, the implied
warranties of merchantability and fitness for a particular purpose are
disclaimed. In no event shall the copyright holder or contributors be liable for
any direct, indirect, incidental, special, exemplary, or consequential damages
(including, but not limited to, procurement of substitute goods or services;
loss of use, data, or profits; or business interruption) however caused and on
any theory of liability, whether in contract, strict liability, or tort
(including negligence or otherwise) arising in any way out of the use of this
software, even if advised of the possibility of such damage.
