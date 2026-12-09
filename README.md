# bslint - BrighterScript Lint

[![build status](https://img.shields.io/github/actions/workflow/status/rokucommunity/bslint/build.yml?branch=master&logo=github)](https://github.com/rokucommunity/bslint/actions?query=branch%3Amaster+workflow%3Abuild)
[![security](https://img.shields.io/github/actions/workflow/status/rokucommunity/bslint/security-audit.yml?branch=master&label=security&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PHJlY3QgeD0iMyIgeT0iOCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjciIHJ4PSIxIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik01IDhWNWEzIDMgMCAwIDEgNiAwdjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==)](https://github.com/rokucommunity/bslint/actions/workflows/security-audit.yml)
[![coverage status](https://img.shields.io/coveralls/github/rokucommunity/bslint?logo=coveralls)](https://coveralls.io/github/rokucommunity/bslint?branch=master)
[![monthly downloads](https://img.shields.io/npm/dm/@rokucommunity/bslint.svg?sanitize=true&logo=npm&logoColor=&label=npm)](https://npmcharts.com/compare/@rokucommunity/bslint?minimal=true)
[![npm version](https://img.shields.io/npm/v/@rokucommunity/bslint.svg?logo=npm&label=npm)](https://www.npmjs.com/package/@rokucommunity/bslint)
[![license](https://img.shields.io/github/license/rokucommunity/bslint.svg)](LICENSE)
[![Slack](https://img.shields.io/badge/Slack-RokuCommunity-4A154B?logo=slack)](https://join.slack.com/t/rokudevelopers/shared_invite/zt-4vw7rg6v-NH46oY7hTktpRIBM_zGvwA)

[brighterscript](https://github.com/rokucommunity/brighterscript) is a Roku
BrightScript compiler featuring many diagnostics out of the box: syntax check,
function calls validation, script imports verification...

`bslint` is:

- a CLI tool to lint your code without compiling your project,
- a `brighterscript` plugin offering **additional insights** on your code.

## Installation

You need Node 10+ and `npm` or `yarn`:

```bash
# if you don't have a package.json
npm init -y

# install modules
npm install brighterscript @rokucommunity/bslint
```

**Important**: add the plugin to your `bsconfig.json` file in the root of your project,
or create a minimal `bsconfig.json` like that:

```json
{
    "plugins": [ "@rokucommunity/bslint" ]
}
```

Otherwise, you will only see issues coming from the
[brighterscript](https://github.com/rokucommunity/brighterscript) compiler.

### Command line interface (CLI)

The `bslint` command will run the BrighterScript compiler without publishing
step, only outputting the diagnostics.

*Note: the CLI can be used without adding the `bslint` plugin; you will only
get the default `brighterscript` diagnostics.*

```bash
npx bslint --help

# lint with default options
npx bslint

# lint and fix basic code-style issues (see below)
npx bslint --fix

# lint and attempt to identify unused components and scripts (see below)
npx bslint --checkUsage
```

or add a `npm` script in `package.json`, e.g.:

```json
{
    ...
    "scripts": {
        "lint": "bslint"
    }
    ...
}
```
and call `npm run lint`.

## Plugin configuration

`bslint` can be configured using a `bslint.json` file in the root of your project.

Note: `bslint.json` is not the same file as `bsconfig.json`!

```json
{
    "rules": {},
    "globals": [],
    "ignores": []
}
```

Where each value is optional:

- `rules`: see below
- `globals`: a list of tokens which should always be considered as safe (ex. `_brs_`)
- `ignores`: a list of files or globs of files to omit from linting

If you are using `brighterscript` with the Visual Studio Code plugin, you might want to mention your configuration file in `brighterscript`'s `bsconfig.json` as follow:

```json
{
    "plugins": [ "@rokucommunity/bslint" ],
    "lintConfig": "path/to/bslint.json"
}
```

### Ignores

Unlike `brighterscripts`'s `diagnosticFilter` which hides issues, `bslint` will completely
skip ignored files when running the extra linting rules.

*Note: it won't remove issues reported by the compiler itself!*

Format should follow "glob search" rules, as implemented in
[minimatch](https://www.npmjs.com/package/minimatch) module.

Examples:

- `"lib/**/*"`: ignore everything under any `lib` folder,
- `"**/lib/**/*"`: same with explicit initial wildcard (added automatically if missing)
- `"specific-script.brs"`: ignore specific file name
- `"*.test.brs"`: partial match of file name

## Rules

Linting rules can be set in a `bslint.json` file in the root of your project.

Rules are organised in 3 categories:

- "Code style": how the code should look like for consistency
- "Strictness": requirement to ensure code safety
- "Code flow": tracks the code flow to identify risky patterns

Default rules:

```json
{
    "rules": {
        "inline-if-style": "then",
        "block-if-style": "no-then",
        "condition-style": "no-group",
        "named-function-style": "auto",
        "anon-function-style": "auto",
        "aa-comma-style": "no-dangling",
        "no-print": "off",
        "sorted-imports": "off",
        "no-todo": "off",
        "todo-pattern": "TODO|todo|FIXME",
        "no-stop": "warn",
        "eol-last": "always",

        "type-annotations": "off",

        "color-format": "off",
        "color-case": "off",
        "color-alpha": "off",
        "color-alpha-defaults": "off",
        "color-cert": "off",

        "assign-all-paths": "error",
        "unsafe-path-loop": "error",
        "unsafe-iterators": "error",
        "case-sensitivity": "warn",
        "unused-variable": "warn",
        "unused-parameter": "warn",
        "consistent-return": "error",

        "no-assocarray-component-field-type": "off",
        "no-array-component-field-type": "off",
        "no-regex-duplicates": "off",
        "no-redundant-script-import": "warn",
        "missing-component-extends": "warn",
        "prefer-dot-access": "warn"
    }
}
```

### Code style rules

- `inline-if-style`: validation of inline `if/then` statements.

    - `never`: do not allow,
    - `no-then`: do not use `then` keyword
    - `then`: always use `then` keyword (**default**)
    - `off`: do not validate

- `block-if-style`: validation of regular block `if/then` statements.

    - `no-then`: do not use `then` keyword (**default**)
    - `then`: always use `then` keyword
    - `off`: do not validate

- `condition-style`: validation of `if/while` statements conditions:
  should the condition be wrapped around parenthesis?

    - `no-group`: do not wrap with parenthesis (**default**)
    - `group`: always wrap with parentheses
    - `off`: do not validate

- `named-function-style`, `anon-function-style`: validation of function style (`function/sub`)

    - `no-function`: always use `sub`
    - `no-sub`: always use `function`
    - `auto`: use `sub` for `Void` functions, otherwise use `function` (**default**)
    - `off`: no not validate

- `aa-comma-style`: validation of commas in Associative Array (AA) literals

    - `always`: enforce the presence of commas, always
    - `no-dangling`: enforce the presence of commas but don't leave one dangling (**default**)
    - `never`: enforce that optional commas aren't used
    - `off`: do not validate

- `no-print`: prevent usage of `print` statements in code (`error | warn | info | off`)

- `sorted-imports`: enforce that `import` statements are sorted alphabetically. A blank line between imports starts a new group, sorted independently of the groups around it (`error | warn | info | off`, **default: `off`**)

- `no-todo`: prevent usage of `todo` comments in code (`error | warn | info | off`)

- `todo-pattern`: string regex pattern to determine what a TODO is. default is `TODO|todo|FIXME` (**do not** include surrounding `/` characters).

- `no-stop`: prevent usage of `STOP` statements in the code (`error | warn | info | off`)

- `eol-last`: enforces at least one newline (or absence thereof) at the end of non-empty files

    - `always`: enforces that files end with a newline (**default**)
    - `never` enforces that files do not end with a newline
    - `off`: do not validate

- `color-format`: ensures that all the color values follow the same prefix formatting. Can also use to prevent any colors values from being defined in the code-base (brs or bs files), except for values in a stand-alone file (ie. theme file).

    - `hash-hex`: enforces all color values are type string or template string and use a `#` prefix
    - `quoted-numeric-hex`: enforces all color values are type string or template string and use a `0x` prefix
    - `never`: enforces that no color values can be defined in the code-base (brs or bs files). Useful if you define colors in a separate stand-alone file. To use this option you would list your stand-alone file in the `ignore` list or `diagnosticFilters`.
    - `off`: do not validate (**default**)

- `color-case`: ensures that all color values follow the same case. Requires that `color-format` is set to `hash-hex` or `quoted-numeric-hex`.

    - `lower`: enforces all color values that are type string or template string and all lowercase. ie. `#11bbdd`
    - `upper`: enforces all color values that are type string or template string and all uppercase. ie. `#EEAA44`
    - `off`: do not validate (**default**)

- `color-alpha`: defines the usage of the color alpha value. ie. `#xxxxxxFF`. Requires that `color-format` is set to `hash-hex` or `quoted-numeric-hex`.

    - `always`: enforces all color values that are type string or template string define an alpha value
    - `allowed`: allows color values that are type string or template string to define an alpha value
    - `never`: enforces that none of the color values that are type string or template string define an alpha value
    - `off`: do not validate (**default**)

- `color-alpha-defaults`: enforces default color-alpha values. ie. `#xxxxxxFF` or `#xxxxxx00`. Requires that `color-alpha` is not set to `off` and `color-format` is set to `hash-hex` or `quoted-numeric-hex`.

    - `allowed`: allows both types of defaults to be used
    - `only-hidden`: only allows opacity 0% (hidden) from being used
    - `never`: enforces that no defaults can be used
    - `off`: do not validate (**default**)

- `color-cert`: enforces Roku's [broadcast safe color 6.4 certification requirement](https://developer.roku.com/en-gb/docs/developer-program/certification/certification.md). Requires that `color-format` is set to `hash-hex` or `quoted-numeric-hex`.

    - `always`: ensures all white and black color-format values either match or are darker/ lighter than the minimum recommended values. For white the maximum value is `#EBEBEB` and for black the minimum value is `#161616`
    - `off`: do not validate (**default**)

-   `no-assocarray-component-field-type`: Using 'assocarray' type in component markup can result in inefficient copying of data during transfer to the render thread. Use 'node' field types for more efficient transfer of data between component boundaries by avoiding expensive data cloning (`error | warn | info | off`)

-   `no-array-component-field-type`: Using 'array' type in component markup can result in inefficient copying of data during transfer to the render thread. Use 'node' field types for more efficient transfer of data between component boundaries by avoiding expensive data cloning(`error | warn | info | off`)

-   `no-regex-duplicates`: Avoid creating multiple roRegex objects with the same pattern as it leads to less performant code. (`error | warn | info | off`)

-   `no-redundant-script-import`: flags a `<script>` import that does nothing because the component already gets that script another way. The fix removes the import. Replaces brighterscript's `redundant-import` and `unnecessary-codebehind-script-import` diagnostics, which brighterscript v1 removed (`error | warn | info | off`, **default: `warn`**). It covers two cases:
    -   an ancestor component (via `extends`) already imports the same file, so the component inherits it
    -   the file is the component's codebehind file (e.g. `MyComponent.brs` next to `MyComponent.xml`) and brighterscript's `autoImportComponentScript` option is enabled, so it is imported automatically

    ```xml
    <!-- Parent.xml -->
    <component name="Parent" extends="Group">
        <script type="text/brightscript" uri="pkg:/source/lib.brs" />
    </component>

    <!-- Child.xml -->
    <component name="Child" extends="Parent">
        <script type="text/brightscript" uri="pkg:/source/lib.brs" /> <!-- flagged -->
    </component>
    ```

-   `missing-component-extends`: flags a `<component>` with no `extends` attribute. Roku defaults it to `Group`, but stating it explicitly is clearer. The fix adds `extends="Group"`; the editor also offers `Task` and `ContentNode`. Replaces brighterscript's `missing-extends-attribute` diagnostic, which brighterscript v1 removed (`error | warn | info | off`, **default: `warn`**)

    These rules stay quiet on brighterscript versions that still report these diagnostics themselves, so nothing is reported twice.

-   `prefer-dot-access`: flags bracket access with a string literal key that could be written with a dot, on any type (nodes, associative arrays, etc). Dot access is easier to read, and for typed values brighterscript validates it and offers completions. The fix rewrites `obj["key"]` to `obj.key` (and `obj?["key"]` to `obj?.key`) (`error | warn | info | off`, **default: `warn`**)

    ```brighterscript
    print node["title"]      ' flagged: use node.title
    node["title"] = "Hello"  ' flagged: use node.title = "Hello"
    print node[fieldName]    ' not flagged: the key is a variable
    print aa["my-key"]       ' not flagged: not a valid property name
    aa["camelCase"] = 1      ' not flagged, see below
    ```

    Setting an associative array key with dot access lowercases the key (`aa.camelCase = 1` stores `"camelcase"`), but bracket access keeps its case. So setting a key that has uppercase letters is only flagged when the value is known to be a node, because node field names ignore case.

### Strictness rules

- `type-annotations`: validation of presence of `as` type annotations, for function
  arguments and return values.

    - `all`: enforce both arguments and return type annotations
    - `return`: enforce return type annotations
    - `args`: enforce arguments type annotations
    - `all-allow-implicit`: enforce argument and return type annotations, but allows arguments with default values to not have an annotation
    - `args-allow-implicit`: enforce arguments type annotations, but allows arguments with default values to not have an annotation
    - `off`: do not validate (**default**)

- `name-shadowing`: enforces that no two items have the same name (`error | warn | info | off`)

- `type-reassignment`: enforces that a variable is not used to reference multiple types (`error | warn | info | off`)

### Code flow rules

Valid values for the rules severity are: `error | warn | info | off`.

- `assign-all-paths`: a variable is not assigned in all the possible code paths,

    ```vb
    if a then
        b = "something"
    end if
    print b ' error
    ```

- `unsafe-path-loop`: loops are considered as unsafe code paths: assignment in a
  loop may not happen.

    ```vb
    for i = 0 to n
        b = "something"
    end if
    print b ' b may not have been assigned
    ```

- `unsafe-iterators`: loop iterator variable should not be used outside a loop

    ```vb
    for i = 0 to n
        b = "something"
    end if
    print i ' value could be invalid
    ```

- `case-sensitivity`: inform of inconsistent variable casing

- `unused-variable`: inform of variable being set but never used

- `unused-parameter`: inform of function parameter never being used

- `consistent-return`: verifies consistency of `sub`/`function` returned values
  (missing return, missing value, returned value while function is `as void`,...)

## Automatic fixing (experimental)

Running `bslint` with `--fix` parameter will attempt to fix common code-style issues:

- Using wrong `sub` or `function` keyword,
- Using/missing the optional `then` keyword,
- Using/missing parenthesis around `if/while` conditions.
- Adding/removing Associative Array (AA) literals' commas where needed.
- Case sensitivity (align with first occurrence)
- Adding/removing newlines the end of non-empty files.
- Removing script imports already imported by an ancestor component, or auto-imported as the component's codebehind file.
- Adding a missing `extends="Group"` to components.

## Usage checking (approximative)

Running `bslint` with `--checkUsage` parameter will attempt to identify unused components and scripts:

- Starting from `main.brs` the scripts and components are "walked",
- All the literal strings are matched (case insensitive) with XML component names,
- All the component included scripts are walked,
- All the component's explicit children (under `<children>` tag) are walked,
- Any script/component not walked will produce a warning.

## Accepted security advisories

Dependencies flagged by `npm audit` that we have reviewed and chosen not to upgrade are tracked in [audit-ci.jsonc](https://github.com/RokuCommunity/bslint/blob/master/audit-ci.jsonc). Each entry includes the advisory ID, the date it was added, and the reason it does not apply to this project.

## Changelog
Click [here](CHANGELOG.md) to view the changelog
