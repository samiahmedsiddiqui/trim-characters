# trim-characters changelog

## 2.1.1 - Dec 29, 2026

### Maintenance

- Requires `trim-php` 2.1.0 or newer.
- CI, releases (npm trusted publishing), Dependabot and community files now come from `trunkcode/npm-package-tools`.

## 2.1.0 - Dec 29, 2026

### Fix

- Words no longer run together when block tags or line breaks sit between them, for example `<p>one</p><p>two</p>`.
- With `breakWord` set to `false`, a first word longer than `charLength` is cut instead of returning only the ending.
- No space is left before the ending, and a cut never lands inside an HTML entity such as `&amp;` or splits an emoji.
- Non-breaking and other Unicode spaces are treated as spaces.
- `charLength` that is zero, negative or not a number falls back to the default of 155; a number given as text is used.
- Missing text returns an empty string, and numbers are converted to text, instead of throwing an error.
- TypeScript: `charLength`, `breakWord` and `more` are optional, as documented.

### Maintenance

- Updated the development tools (ESLint 10, TypeScript 5.9, tsd 0.33), moved the tests to Node.js's built-in test runner and removed the old Travis CI and AppVeyor setup.
- Package details now point to TrunkCode.
- Requires Node.js 18 or newer.

## 2.0.0 - Apr 30, 2021

### Enhancement

- Migrated from `JS` to `TS`

## 1.4.0 - Dec 10, 2019

### Fix

- Replace multiple spaces with single space
- Assign empty string if `text` is not defined

## 1.3.0 - Nov 06, 2019

### Fix

- Multiple New lines issue
- Multiple tabs issue

## 1.2.1 - Nov 04, 2019

### Fix

- Add `runkitExample` file which was missed in `v1.2.0`

## 1.2.0 - Nov 04, 2019

### Fix

- Properly strip `script` and `style` tags

## 1.1.0 - Nov 01, 2019

### Fix

- Removed test and other unused files from npm

## 1.0.0 - Nov 01, 2019

- Initial Release
