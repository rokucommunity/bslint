# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).



## [1.0.0-alpha.59](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.58...v1.0.0-alpha.59) - 2026-12-09
### Added
 - Add prefer-dot-access rule ([#246](https://github.com/rokucommunity/bslint/pull/246))
### Changed
 - Upgrade to brighterscript@1.0.0-alpha.59 and merge master ([#252](https://github.com/rokucommunity/bslint/pull/252))
 - Don't flag names declared with an alias statement ([#249](https://github.com/rokucommunity/bslint/pull/249))
 - Security enhancements ([#243](https://github.com/rokucommunity/bslint/pull/243), [#248](https://github.com/rokucommunity/bslint/pull/248))
 - upgrade to [brighterscript@1.0.0-alpha.59](https://github.com/rokucommunity/brighterscript/blob/v1.0.0-alpha.59/CHANGELOG.md#100-alpha59---2026-12-09). Notable changes since 1.0.0-alpha.58:
     - Update doc examples for v1 ([#2026](https://github.com/rokucommunity/brighterscript/pull/2026))
     - Merge master into v1 ([#2025](https://github.com/rokucommunity/brighterscript/pull/2025))
     - Walk interface method params so their types resolve ([#2024](https://github.com/rokucommunity/brighterscript/pull/2024))
     - Support `typecast m.top as <type>` ([#2008](https://github.com/rokucommunity/brighterscript/pull/2008))
     - Security enhancements ([#2012](https://github.com/rokucommunity/brighterscript/pull/2012))
     - Allow calling locals typed as a resolved dynamic reference ([#2005](https://github.com/rokucommunity/brighterscript/pull/2005))
     - Allow calling methods directly on integer literals (`12.toStr()`) ([#2002](https://github.com/rokucommunity/brighterscript/pull/2002))
     - Keep .d.bs extension on imports in emitted typedefs ([#2004](https://github.com/rokucommunity/brighterscript/pull/2004))
     - Scrape doc tables with bold headers, so AnimatedImage gets its fields ([#2000](https://github.com/rokucommunity/brighterscript/pull/2000))
     - Keep pocket table indexes in step with AST edits made after validation ([#1998](https://github.com/rokucommunity/brighterscript/pull/1998))
     - Merge master into v1: the docs website ([#1996](https://github.com/rokucommunity/brighterscript/pull/1996))
     - Fix cross-scope callfunc args with custom types nested in unions and arrays ([#2023](https://github.com/rokucommunity/brighterscript/pull/2023))
     - Fix v1 bsconfig.md deprecated options and links ([#2013](https://github.com/rokucommunity/brighterscript/pull/2013))
### Fixed
 - fix(unused-variable): don't flag a reset in a loop branch that is read on a later pass ([#244](https://github.com/rokucommunity/bslint/pull/244))



## [1.0.0-alpha.58](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.57...v1.0.0-alpha.58) - 2026-11-16
### Added
 - Add no-redundant-script-import and missing-component-extends rules ([#237](https://github.com/rokucommunity/bslint/pull/237))
### Changed
 - Migrate to brighterscript v1 offset-based locations ([#238](https://github.com/rokucommunity/bslint/pull/238))
 - Upgrade to brighterscript@1.0.0-alpha.58 ([#239](https://github.com/rokucommunity/bslint/pull/239))
 - Don't crash type-reassignment on a value with no type ([#240](https://github.com/rokucommunity/bslint/pull/240))
 - Security enhancements ([#235](https://github.com/rokucommunity/bslint/pull/235))
 - Skip var tracking in inactive #if blocks ([#227](https://github.com/rokucommunity/bslint/pull/227))
 - upgrade to [brighterscript@1.0.0-alpha.58](https://github.com/rokucommunity/brighterscript/blob/v1.0.0-alpha.58/CHANGELOG.md#100-alpha58---2026-11-16). Notable changes since 1.0.0-alpha.57:
     - Support optional chaining on callfunc ([#1920](https://github.com/rokucommunity/brighterscript/pull/1920))
     - Support severity-based diagnostic filtering ([#1930](https://github.com/rokucommunity/brighterscript/pull/1930))
     - Add diagnostic for files over the device literal limit ([#1862](https://github.com/rokucommunity/brighterscript/pull/1862))
     - Add diagnostic for functions over the device goto label limit ([#1861](https://github.com/rokucommunity/brighterscript/pull/1861))
     - Warn when assigning to a member of an AA read from a node field ([#1975](https://github.com/rokucommunity/brighterscript/pull/1975))
     - Flag missing observer callbacks ([#1919](https://github.com/rokucommunity/brighterscript/pull/1919))
     - Flag parameters whose type designator conflicts with their `as` type ([#1921](https://github.com/rokucommunity/brighterscript/pull/1921))
     - Validate regex literals ([#1915](https://github.com/rokucommunity/brighterscript/pull/1915))
     - Refactor Location tracking to be an offset-based Locatable model ([#1845](https://github.com/rokucommunity/brighterscript/pull/1845))
     - Run BscPlugin's work in after* hooks so plugins always run first ([#1946](https://github.com/rokucommunity/brighterscript/pull/1946))
     - Link BrsFile symbols in validateFile, validate in afterValidateFile ([#1947](https://github.com/rokucommunity/brighterscript/pull/1947))
     - Let type designators win over conflicting parameter `as` types ([#1965](https://github.com/rokucommunity/brighterscript/pull/1965))
     - Allow same-line annotations inside function bodies ([#1916](https://github.com/rokucommunity/brighterscript/pull/1916))
     - Allow a colon before a single-line `if` ([#1925](https://github.com/rokucommunity/brighterscript/pull/1925))
     - Allow regex literals in return statements ([#1922](https://github.com/rokucommunity/brighterscript/pull/1922))
     - Fix false "cannot find name" caused by a field's type chain ([#1971](https://github.com/rokucommunity/brighterscript/pull/1971))
     - Fix lost cross-scope diagnostics after editing a file shared by multiple scopes ([#1932](https://github.com/rokucommunity/brighterscript/pull/1932))
     - Remove lint-style redundant-import, missing-extends, and unnecessary-codebehind diagnostics ([#1964](https://github.com/rokucommunity/brighterscript/pull/1964))



## [1.0.0-alpha.57](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.56...v1.0.0-alpha.57) - 2026-10-13
### Changed
 - Use BrighterScript v1.0.0-alpha.57 ([#229](https://github.com/rokucommunity/bslint/pull/229))
 - Security enhancements ([#219](https://github.com/rokucommunity/bslint/pull/219), [#222](https://github.com/rokucommunity/bslint/pull/222))
 - upgrade to [brighterscript@1.0.0-alpha.57](https://github.com/rokucommunity/brighterscript/blob/v1.0.0-alpha.57/CHANGELOG.md#100-alpha57---2026-10-13). Notable changes since 1.0.0-alpha.56:
     - Add goto and label diagnostics ([#1893](https://github.com/rokucommunity/brighterscript/pull/1893))
     - Add spread operator support ([#1839](https://github.com/rokucommunity/brighterscript/pull/1839))
     - Add `select case` statement ([#1826](https://github.com/rokucommunity/brighterscript/pull/1826))
     - Add diagnostic for print statements over the device limit ([#1858](https://github.com/rokucommunity/brighterscript/pull/1858))
     - Add diagnostic for functions over the device variable limit ([#1859](https://github.com/rokucommunity/brighterscript/pull/1859))
     - Report control-flow unreachable code ([#1889](https://github.com/rokucommunity/brighterscript/pull/1889))
     - Fade inactive conditional compile branches ([#1887](https://github.com/rokucommunity/brighterscript/pull/1887))
     - Security enhancements ([#1855](https://github.com/rokucommunity/brighterscript/pull/1855), [#1874](https://github.com/rokucommunity/brighterscript/pull/1874), [#1883](https://github.com/rokucommunity/brighterscript/pull/1883), [#1891](https://github.com/rokucommunity/brighterscript/pull/1891))
     - Read namespaceLookup once per linkSymbolTable ([#1877](https://github.com/rokucommunity/brighterscript/pull/1877))
     - Compare callables, not ranges, when relating duplicate functions ([#1869](https://github.com/rokucommunity/brighterscript/pull/1869))
     - Fix conditional compile evaluation ([#1886](https://github.com/rokucommunity/brighterscript/pull/1886))
     - Fix #else if chain at end of file reporting unexpected-token ([#1888](https://github.com/rokucommunity/brighterscript/pull/1888))
     - fix: function doc comment resolution and hover ([#1871](https://github.com/rokucommunity/brighterscript/pull/1871))
     - Fix remaining no-unsafe-argument violations and raise rule to 'error' ([#1849](https://github.com/rokucommunity/brighterscript/pull/1849))
### Removed
 - Remove unreachable-code rule (moving to brighterscript) ([#228](https://github.com/rokucommunity/bslint/pull/228))



## [1.0.0-alpha.56](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.55...v1.0.0-alpha.56) - 2026-09-27
### Changed
 - Upgrade brighterscript to 1.0.0-alpha.56 ([#216](https://github.com/rokucommunity/bslint/pull/216))
 - upgrade to [brighterscript@1.0.0-alpha.56](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha56---2026-09-27). Notable changes since 1.0.0-alpha.55:
     - Revalidate dependents of a removed file ([#1846](https://github.com/rokucommunity/brighterscript/pull/1846))
     - Cache isFileCompletelyFiltered per file ([#1840](https://github.com/rokucommunity/brighterscript/pull/1840))
     - Cache unresolved ReferenceType lookups ([#1837](https://github.com/rokucommunity/brighterscript/pull/1837))
     - Drop Token.leadingWhitespace and share token positions ([#1836](https://github.com/rokucommunity/brighterscript/pull/1836))
     - Back CrossScopeValidator provided symbols with a program-wide index ([#1833](https://github.com/rokucommunity/brighterscript/pull/1833))
     - Cache ReferenceType resolution and skip allocations in getSymbol ([#1831](https://github.com/rokucommunity/brighterscript/pull/1831))
     - Add jellyrock to scenario benchmarks ([#1832](https://github.com/rokucommunity/brighterscript/pull/1832))
     - Add scenario benchmarks and fix ops/sec benchmarks on v1 ([#1830](https://github.com/rokucommunity/brighterscript/pull/1830))



## [1.0.0-alpha.55](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.54...v1.0.0-alpha.55) - 2026-09-18
### Changed
 - Upgrade brighterscript to 1.0.0-alpha.55 ([#213](https://github.com/rokucommunity/bslint/pull/213))
 - upgrade to [brighterscript@1.0.0-alpha.55](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha55---2026-09-18). Notable changes since 1.0.0-alpha.54:
     - Support conditional compilation (`#if`) inside class bodies ([#1744](https://github.com/rokucommunity/brighterscript/pull/1744))
     - Lazily allocate SymbolTable siblings/complementsTables ([#1822](https://github.com/rokucommunity/brighterscript/pull/1822))
     - Skip per-token toLowerCase+Set lookup for Token.isReserved ([#1820](https://github.com/rokucommunity/brighterscript/pull/1820))
     - Fix quadratic clearByFilter cost during validation ([#1819](https://github.com/rokucommunity/brighterscript/pull/1819))
     - Fix Array<Interface> callfunc argument false-positive across component scopes ([#1817](https://github.com/rokucommunity/brighterscript/pull/1817))



## [1.0.0-alpha.54](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.53...v1.0.0-alpha.54) - 2026-09-11
### Changed
 - Merge master, upgrade brighterscript to alpha.54 ([#210](https://github.com/rokucommunity/bslint/pull/210))
 - upgrade to [brighterscript@1.0.0-alpha.54](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha54---2026-09-11). Notable changes since 1.0.0-alpha.53:
     - Merge master into v1 ([#1814](https://github.com/rokucommunity/brighterscript/pull/1814))
     - Fix binary op false positive on enum unions of the same type ([#1811](https://github.com/rokucommunity/brighterscript/pull/1811))
     - Fix crash on files added to the build after the prepare phase ([#1810](https://github.com/rokucommunity/brighterscript/pull/1810))



## [1.0.0-alpha.53](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.52...v1.0.0-alpha.53) - 2026-09-10
### Changed
 - Upgraded to Brighterscript v1.0.0-alpha.53 ([#207](https://github.com/rokucommunity/bslint/pull/207))
 - Merge/master to v1 sep 2026 ([#205](https://github.com/rokucommunity/bslint/pull/205))
 - Security enhancements ([#200](https://github.com/rokucommunity/bslint/pull/200))
 - Changes Diagnostics to use human-readable codes ([#194](https://github.com/rokucommunity/bslint/pull/194))
 - upgrade to [brighterscript@1.0.0-alpha.53](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha53---2026-09-09). Notable changes since 1.0.0-alpha.52:
     - Fix crash validating a return statement whose value has no type ([#1801](https://github.com/rokucommunity/brighterscript/pull/1801))
     - Cover untested v1 type-system files ([#1800](https://github.com/rokucommunity/brighterscript/pull/1800))
     - Merge master into v1 ([#1739](https://github.com/rokucommunity/brighterscript/pull/1739), [#1784](https://github.com/rokucommunity/brighterscript/pull/1784), [#1795](https://github.com/rokucommunity/brighterscript/pull/1795))
     - Report and correct mismatched XML element pairs (v1) ([#1780](https://github.com/rokucommunity/brighterscript/pull/1780))
     - Fix for transpile issue with typecast statement with intersection and inline interface ([#1652](https://github.com/rokucommunity/brighterscript/pull/1652))
     - Add `compilerOptions` group to bsconfig.json ([#1750](https://github.com/rokucommunity/brighterscript/pull/1750))
     - Security enhancements ([#1778](https://github.com/rokucommunity/brighterscript/pull/1778))
     - Ensure every plugin event has before/action/after variants ([#1711](https://github.com/rokucommunity/brighterscript/pull/1711))
     - Flag path-like codes in diagnosticFilters ([#1753](https://github.com/rokucommunity/brighterscript/pull/1753))
     - Never report diagnostics for .d.bs typedef files ([#1759](https://github.com/rokucommunity/brighterscript/pull/1759))
     - Fix transpile crash synthesizing implicit constructor with a class-typed param ([#1769](https://github.com/rokucommunity/brighterscript/pull/1769))
     - Validate binary operators against each type in a union operand ([#1768](https://github.com/rokucommunity/brighterscript/pull/1768))
     - Resolve high-severity npm audit findings on v1 ([#1762](https://github.com/rokucommunity/brighterscript/pull/1762))
     - Fix .d.bs typedef emission for namespaced classes/enums and type aliases ([#1760](https://github.com/rokucommunity/brighterscript/pull/1760))
     - Guard unset getLookupTable in BuiltInInterfaceAdder interface loop ([#1756](https://github.com/rokucommunity/brighterscript/pull/1756))
     - Reduce allocations in hot SymbolTable/ReferenceType lookup paths ([#1755](https://github.com/rokucommunity/brighterscript/pull/1755))
     - Fix broken benchmark harness targets ([#1754](https://github.com/rokucommunity/brighterscript/pull/1754))
     - Honor deprecated staging options loaded from bsconfig files ([#1747](https://github.com/rokucommunity/brighterscript/pull/1747))
     - Merge branch 'master' into v1 ([61ec47ad](https://github.com/rokucommunity/brighterscript/commit/61ec47ad))
     - Adds `strict` mode. ([#1732](https://github.com/rokucommunity/brighterscript/pull/1732))
     - First Validation performance improvements ([#1729](https://github.com/rokucommunity/brighterscript/pull/1729))
     - Do not scope validate files that are marked in the diagnosticFilters ([#1730](https://github.com/rokucommunity/brighterscript/pull/1730))



## [1.0.0-alpha.52](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.51...v1.0.0-alpha.52) - 2026-06-01
### Changed
 - Updated to Brighterscript-v1.0.0.alpha-52 ([#192](https://github.com/rokucommunity/bslint/pull/192))
 - upgrade to [brighterscript@1.0.0-alpha.52](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha52---2026-06-01). Notable changes since 1.0.0-alpha.51:
     - Guard transpileComments against undefined trivia tokens ([#1725](https://github.com/rokucommunity/brighterscript/pull/1725))
     - Merge master into v1 ([#1726](https://github.com/rokucommunity/brighterscript/pull/1726))



## [1.0.0-alpha.51](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.50...v1.0.0-alpha.51) - 2026-05-20
### Changed
 - Update to latest from master and Brighterscript-1.0.0-alpha.51 ([#187](https://github.com/rokucommunity/bslint/pull/187))
 - Merges v0.8.43 into V1 ([#185](https://github.com/rokucommunity/bslint/pull/185))
 - Make sure scope-based diagnostics are cleared when needed ([#183](https://github.com/rokucommunity/bslint/pull/183))
 - upgrade to [brighterscript@1.0.0-alpha.51](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha51---2026-05-20). Notable changes since 1.0.0-alpha.50:
     - Merges latest v0.72.2 into v1 ([#1717](https://github.com/rokucommunity/brighterscript/pull/1717))
     - Token leadingTrivia handling and reduce memory retention in long-lived compiler/LSP caches ([#1705](https://github.com/rokucommunity/brighterscript/pull/1705))
     - Merge/master 0.72.0 ([#1702](https://github.com/rokucommunity/brighterscript/pull/1702))
     - Fix for each validation error ([#1646](https://github.com/rokucommunity/brighterscript/pull/1646))
     - Allow typed functions in type expressions ([#1620](https://github.com/rokucommunity/brighterscript/pull/1620))
     - Fixes issue with forEach iterating over a union of iterables ([#1629](https://github.com/rokucommunity/brighterscript/pull/1629))
     - Allow typecast statement on all variables ([#1622](https://github.com/rokucommunity/brighterscript/pull/1622))
     - Documentation updates ([#1616](https://github.com/rokucommunity/brighterscript/pull/1616))



## [1.0.0-alpha.50](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.49...v1.0.0-alpha.50) - 2026-01-28
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.50](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha50---2026-01-28). Notable changes since 1.0.0-alpha.49:
     - Adds ability to declare type on "For Each" loop item ([#1614](https://github.com/rokucommunity/brighterscript/pull/1614))
     - Intersection Type ([#1603](https://github.com/rokucommunity/brighterscript/pull/1603))
     - Re-ran Doc scraper ([#1609](https://github.com/rokucommunity/brighterscript/pull/1609))
     - #1397 Align event names ([#1557](https://github.com/rokucommunity/brighterscript/pull/1557))
     - Fix bug with stagingDir fallback not working ([#1606](https://github.com/rokucommunity/brighterscript/pull/1606))
     - Fix bug with normalizing `virtual:/` path scheme ([#1607](https://github.com/rokucommunity/brighterscript/pull/1607))
     - Fixes getting types from pocket tables in Try/Catch ([#1602](https://github.com/rokucommunity/brighterscript/pull/1602))



## [1.0.0-alpha.49](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.48...v1.0.0-alpha.49) - 2025-12-11
### Changed
 - Update for brighterscript `v1.0.0-alpha.49` ([#169](https://github.com/rokucommunity/bslint/pull/169))
 - upgrade to [brighterscript@1.0.0-alpha.49](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha49---2025-12-10). Notable changes since 1.0.0-alpha.48:
     - Adds TypeStatement for declaring new types ([#1597](https://github.com/rokucommunity/brighterscript/pull/1597))
     - Adds Inline interfaces ([#1591](https://github.com/rokucommunity/brighterscript/pull/1591))
     - Make Invalid compatible with typed arrays ([#1596](https://github.com/rokucommunity/brighterscript/pull/1596))
     - Limit scope Validation ([#1586](https://github.com/rokucommunity/brighterscript/pull/1586))
     - Interface extending node includes callfuncs ([#1585](https://github.com/rokucommunity/brighterscript/pull/1585))
     - Fix validation exception when calling roFunction ([#1588](https://github.com/rokucommunity/brighterscript/pull/1588))
     - Remove unused util functions ([#1565](https://github.com/rokucommunity/brighterscript/pull/1565))
     - Remove zip and sideload ([#1562](https://github.com/rokucommunity/brighterscript/pull/1562))
     - Fix `MaskGroup.maskUri` type ([#1559](https://github.com/rokucommunity/brighterscript/pull/1559))



## [1.0.0-alpha.48](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.47...v1.0.0-alpha.48) - 2025-07-16
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.48](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha48---2025-07-16). Notable changes since 1.0.0-alpha.47:
     - Union Return type consistency ([#1508](https://github.com/rokucommunity/bslint/pull/1508))
     - Fix issues with undefined/null trivia items ([#1531](https://github.com/rokucommunity/bslint/pull/1531))
     - Fix ForEach variable typing issues ([#1498](https://github.com/rokucommunity/bslint/pull/1498))
     - `Dynamic` and `Function` do not need semantic tokens in Type expressions ([#1500](https://github.com/rokucommunity/bslint/pull/1500))



## [1.0.0-alpha.47](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.46...v1.0.0-alpha.47) - 2025-06-03
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.47](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#100-alpha47---2025-05-22). Notable changes since 1.0.0-alpha.46:
     - Type Tracking within a Function ([#1468](https://github.com/rokucommunity/bslint/pull/1468))
     - Better Support for Union of Functions and CallFuncs ([#1485](https://github.com/rokucommunity/bslint/pull/1485))
     - Better diagnostic null location handling ([#1491](https://github.com/rokucommunity/bslint/pull/1491))
     - bsc1 cli binary ([#1492](https://github.com/rokucommunity/bslint/pull/1492))
     - Merge branch 'master' of https://github.com/rokucommunity/brighterscript into v1 ([31e93246](https://github.com/rokucommunity/bslint/commit/31e93246))



## [1.0.0-alpha.46](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.45...v1.0.0-alpha.46) - 2025-04-24
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.46](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha46---2025-04-24). Notable changes since 1.0.0-alpha.45:
   - Add missing content node fields ([#1481](https://github.com/rokucommunity/brighterscript/pull/1481))
   - Add `DialogBase` to types ([#1470](https://github.com/rokucommunity/brighterscript/pull/1470))
   - Do not validate typedef files for return type mismatch ([#1459](https://github.com/rokucommunity/brighterscript/pull/1459))
   - Fix erroneous diagnostic for component name on first validation ([#1477](https://github.com/rokucommunity/brighterscript/pull/1477))
   - Fix ScopeValidator crash ([#1465](https://github.com/rokucommunity/brighterscript/pull/1465))
   - Import `performance` from `perf_hooks` to work on node <16 ([#1462](https://github.com/rokucommunity/brighterscript/pull/1462))
   - Change type of 'version' parameter from String to Integer in the Type ([#1453](https://github.com/rokucommunity/brighterscript/pull/1453))
 - Elevate brighterscript to a prod dependency. ([8763ee1](https://github.com/rokucommunity/bslint/commit/8763ee1))



## [1.0.0-alpha.45](https://github.com/rokucommunity/bslint/compare/1.0.0-alpha.44...v1.0.0-alpha.45) - 2025-04-04
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.45](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha45---2025-04-04). Notable changes since 1.0.0-alpha.44:
   - new `diagnosticFiltersV0Compatibility` bsconfig.json option ([#1424](https://github.com/rokucommunity/brighterscript/pull/1424))
   - Merge latest `master` which includes the language server rewrite ([#1428](https://github.com/rokucommunity/brighterscript/pull/1428))
   - reduce `BscType` creation ([#1417](https://github.com/rokucommunity/brighterscript/pull/1417))
   - add lookup tables to `DiagnosticsManager` to speed up diagnostic clearing ([#1411](https://github.com/rokucommunity/brighterscript/pull/1411))



## [1.0.0-alpha.44](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.43...v1.0.0-alpha.44) - 2024-02-06
### Fixed
 - issue if `getSymbol()` returns undefined ([#141](https://github.com/rokucommunity/bslint/pull/141))



## [1.0.0-alpha.43](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.42...v1.0.0-alpha.43) - 2024-02-03
### Added
 - diagnostic for when a variables type changes ([#130](https://github.com/rokucommunity/bslint/pull/130))



## [1.0.0-alpha.42](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.41...v1.0.0-alpha.42) - 2024-01-21
### Added
 - Adds `allow-implicit` for type annotations ([#133](https://github.com/rokucommunity/bslint/pull/133))
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.42](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha42---2025-01-17)
### Fixed
 - Actually add name property to plugin classes ([#137](https://github.com/rokucommunity/bslint/pull/137))



## [1.0.0-alpha.41](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.40...v1.0.0-alpha.41) - 2024-10-20
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.41](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha41---2024-10-20)



## [1.0.0-alpha.40](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.39...v1.0.0-alpha.40) - 2024-10-20
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.40](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha40---2024-10-19)



## [1.0.0-alpha.39](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.38...v1.0.0-alpha.39) - 2024-10-03
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.39](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha39---2024-10-03)



## [1.0.0-alpha.38](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.37...v1.0.0-alpha.38) - 2024-10-01
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.38](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha38---2024-10-01)
### Fixed
 - crash when comment is missing trivia array ([#134](https://github.com/rokucommunity/bslint/pull/134))



## [1.0.0-alpha.37](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.36...v1.0.0-alpha.37) - 2024-09-25
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.37](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha37---2024-09-25)
### Fixed
 - Conditional compile code flow - var tracking ([#132](https://github.com/rokucommunity/bslint/pull/132))



## [1.0.0-alpha.36](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.35...v1.0.0-alpha.36) - 2024-08-09
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.36](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha36---2024-08-09)
 - Removed brighterscript as a peer-dependency because it keeps causing issues with the alpha releases ([#126](https://github.com/rokucommunity/bslint/pull/126))



## [1.0.0-alpha.35](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.34...v1.0.0-alpha.35) - 2024-08-01
### Added
 - name shadowing lint rule ([#124](https://github.com/rokucommunity/bslint/pull/124))
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.35](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha35---2024-07-31)
### Fixed
 - check if in `TypeExpression` before doing `VariableExpression` checks ([#122](https://github.com/rokucommunity/bslint/pull/122))



## [1.0.0-alpha.34](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.33...v1.0.0-alpha.34) - 2024-07-24
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.34](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha34---2024-07-24)
### Fixed
 - fix bugs with new conditional compile blocks ([#114](https://github.com/rokucommunity/bslint/pull/114))



## [1.0.0-alpha.33](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.32...v1.0.0-alpha.33) - 2024-06-21
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.33](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha33---2024-06-14)



## [1.0.0-alpha.32](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.31...v1.0.0-alpha.32) - 2024-06-05
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.32](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha32---2024-06-05)



## [1.0.0-alpha.31](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.30...v1.0.0-alpha.31) - 2024-06-04
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.31](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha31---2024-06-04)



## [1.0.0-alpha.30](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.27...v1.0.0-alpha.30) - 2024-05-16
Skipped a few brighterscript releases because there were some bugs we couldn't mitigate. This release tracks bsc@1.0.0-alpha.30
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.30](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha30---2024-05-16)



## [1.0.0-alpha.27](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.26...v1.0.0-alpha.27) - 2024-02-01
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.27](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha27---2024-02-27)



## [1.0.0-alpha.26](https://github.com/rokucommunity/bslint/compare/v1.0.0-alpha.25...v1.0.0-alpha.26) - 2024-02-01
### Changed
 - upgrade to [brighterscript@1.0.0-alpha.26](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha26---2024-02-01)



## [1.0.0-alpha.25](https://github.com/rokucommunity/bslint/compare/v0.9.0-alpha.1...v1.0.0-alpha.25) - 2024-02-01
### Changed
 - Align with the brighterscript alpha prerelease numbers
 - upgrade to [brighterscript@1.0.0-alpha.25](https://github.com/rokucommunity/brighterscript/blob/release-1.0.0/CHANGELOG.md#100-alpha25---2024-01-25)



## [0.9.0-alpha.1](https://github.com/rokucommunity/bslint/compare/v0.9.0-alpha.0...v0.9.0-alpha.1) - 2023-09-21
### Changed
- fixes for brighterscript v0.66.0-alpha.5 through v0.66.0-alpha.6


## [0.8.46](https://github.com/rokucommunity/bslint/compare/0.8.45...v0.8.46) - 2026-09-09
### Added
 - Add sorted-imports rule ([#202](https://github.com/rokucommunity/bslint/pull/202))
### Changed
 - Security enhancements ([#203](https://github.com/rokucommunity/bslint/pull/203))
 - upgrade to [brighterscript@0.73.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0733---2026-09-09). Notable changes since 0.73.1:
     - Security enhancements ([#1796](https://github.com/rokucommunity/brighterscript/pull/1796))
     - Better error message for wrong-cased XML tags ([#1793](https://github.com/rokucommunity/brighterscript/pull/1793))
     - Add `isTerminal` and `previousInChain` getters to AstNode ([#1788](https://github.com/rokucommunity/brighterscript/pull/1788))
     - Fix nested curly braces in template strings ([#1539](https://github.com/rokucommunity/brighterscript/pull/1539))
     - Recognize regex literals after `${` and `,` ([#1789](https://github.com/rokucommunity/brighterscript/pull/1789))
     - Infer node type from findAncestor type-guard matchers ([#1787](https://github.com/rokucommunity/brighterscript/pull/1787))
     - Reduce per-Token lexer allocation to cut GC pressure while editing ([#1712](https://github.com/rokucommunity/brighterscript/pull/1712))



## [0.8.45](https://github.com/rokucommunity/bslint/compare/0.8.44...v0.8.45) - 2026-09-02
### Changed
 - Security enhancements ([#196](https://github.com/rokucommunity/bslint/pull/196), [#198](https://github.com/rokucommunity/bslint/pull/198))
 - upgrade to [brighterscript@0.73.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0731---2026-09-02). Notable changes since 0.72.5:
     - Report mismatched XML element pairs ([#1746](https://github.com/rokucommunity/brighterscript/pull/1746))
     - Add warning for function names that exceed the truncation limit ([#1777](https://github.com/rokucommunity/brighterscript/pull/1777))
     - Validate eval/rsg_version against firmware lifecycle ([#1698](https://github.com/rokucommunity/brighterscript/pull/1698))
     - Remove more prod deps: (drop array-flat-polyfill/readline, consolidate minimatch into micromatch) ([#1737](https://github.com/rokucommunity/brighterscript/pull/1737))
### Fixed
 - fix: restrict CreateObject component usage detection ([#197](https://github.com/rokucommunity/bslint/pull/197))



## [0.8.44](https://github.com/rokucommunity/bslint/compare/0.8.43...v0.8.44) - 2026-06-10
### Changed
 - Security enhancements ([#186](https://github.com/rokucommunity/bslint/pull/186), [#191](https://github.com/rokucommunity/bslint/pull/191), [#190](https://github.com/rokucommunity/bslint/pull/190), [#189](https://github.com/rokucommunity/bslint/pull/189))
 - upgrade to [brighterscript@0.72.5](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0725---2026-06-10). Notable changes since 0.72.1:
     - Security enhancements ([#1703](https://github.com/rokucommunity/brighterscript/pull/1703), [#1723](https://github.com/rokucommunity/brighterscript/pull/1723), [#1722](https://github.com/rokucommunity/brighterscript/pull/1722), [#1720](https://github.com/rokucommunity/brighterscript/pull/1720), [#1718](https://github.com/rokucommunity/brighterscript/pull/1718), [#1714](https://github.com/rokucommunity/brighterscript/pull/1714))


## [0.8.43](https://github.com/rokucommunity/bslint/compare/0.8.42...v0.8.43) - 2026-05-11
### Added
 - Add for-terminator-style rule ([#182](https://github.com/rokucommunity/bslint/pull/182))
### Changed
 - upgrade to [brighterscript@0.72.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0721---2026-05-11). Notable changes since 0.72.0:
     - Recover from mismatched loop terminators with quick fixes ([#1696](https://github.com/rokucommunity/brighterscript/pull/1696))
     - Add diagnosticReporter config option ([#1701](https://github.com/rokucommunity/brighterscript/pull/1701))
     - Diagnose reserved BrightScript builtins used as values ([#1697](https://github.com/rokucommunity/brighterscript/pull/1697))
     - Add bs:disable / bs:enable block directives and diagnostic suppression quick fixes ([#1699](https://github.com/rokucommunity/brighterscript/pull/1699))
     - feat: add `validate` bsconfig flag to skip validation phase ([#1687](https://github.com/rokucommunity/brighterscript/pull/1687))
     - feat: allow line continuation in .brs files when minFirmwareVersion >= 15.3 ([#1693](https://github.com/rokucommunity/brighterscript/pull/1693))
     - Reload projects when manifest file changes ([#1700](https://github.com/rokucommunity/brighterscript/pull/1700))
     - Set up Copilot coding agent instructions ([#1695](https://github.com/rokucommunity/brighterscript/pull/1695))



## [0.8.42](https://github.com/rokucommunity/bslint/compare/0.8.41...v0.8.42) - 2026-05-01
### Changed
 - upgrade to [brighterscript@0.72.0](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0720---2026-04-30). Notable changes since 0.70.4:
     - Support minFirmwareVersion in bsconfig.json ([#1678](https://github.com/rokucommunity/brighterscript/pull/1678))
     - perf: Share per-file namespace data via lazy ScopeNamespaceLookup view ([#1684](https://github.com/rokucommunity/brighterscript/pull/1684))
     - perf: Lazy-allocate NamespaceContainer's optional fields ([#1683](https://github.com/rokucommunity/brighterscript/pull/1683))
     - perf: Share BscSymbol references in SymbolTable.mergeSymbolTable ([#1682](https://github.com/rokucommunity/brighterscript/pull/1682))
     - Report const cycle diagnostic per node to match class convention ([#1681](https://github.com/rokucommunity/brighterscript/pull/1681))
     - Support line continuation ([#1667](https://github.com/rokucommunity/brighterscript/pull/1667))
     - Fix cross-file const inlining and flag const cycles ([#1680](https://github.com/rokucommunity/brighterscript/pull/1680))
     - bugfix/small perf improvements ([#1663](https://github.com/rokucommunity/brighterscript/pull/1663))
     - Add computed property names (compile-time support only) ([#1658](https://github.com/rokucommunity/brighterscript/pull/1658))



## [0.8.41](https://github.com/rokucommunity/bslint/compare/0.8.40...v0.8.41) - 2026-03-25
### Added
 - Add support for "fix all" to most code actions ([#178](https://github.com/rokucommunity/bslint/pull/178))



## [0.8.40](https://github.com/rokucommunity/bslint/compare/0.8.39...v0.8.40) - 2026-03-24
### Changed
 - upgrade to [brighterscript@0.70.4](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0704---2026-03-24). Notable changes since 0.70.3:
     - Typedef namespace param fix ([#1641](https://github.com/rokucommunity/brighterscript/pull/1641))
     - Backport V1 Typed function type syntax to v0 ([#1623](https://github.com/rokucommunity/brighterscript/pull/1623))
     - Backport `for each` type syntax from V1 -> V0 ([#1617](https://github.com/rokucommunity/brighterscript/pull/1617))
     - Backport intersection type and grouped type expressions ([#1608](https://github.com/rokucommunity/brighterscript/pull/1608))
     - Backports TypeStatement syntax from v1 to v0 ([#1600](https://github.com/rokucommunity/brighterscript/pull/1600))
     - Backported v1 inline interface syntax ([#1592](https://github.com/rokucommunity/brighterscript/pull/1592))
     - Fix confusing diagnostic when dottedGet follows function call in ExpressionStatement ([#1598](https://github.com/rokucommunity/brighterscript/pull/1598))



## [0.8.39](https://github.com/rokucommunity/bslint/compare/0.8.38...v0.8.39) - 2026-03-19
### Fixed
 - Fix parameters not getting flagged as unused ([#174](https://github.com/rokucommunity/bslint/pull/174))
 - chore: Fixes issue with running tests on newer node versions ([#175](https://github.com/rokucommunity/bslint/pull/175))



## [0.8.38](https://github.com/rokucommunity/bslint/compare/0.8.37...v0.8.38) - 2025-10-31
### Changed
 - upgrade to [brighterscript@0.70.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0703---2025-10-31). Notable changes since 0.70.2:
     - Fix crash when bsc plugin in worker loads another version of bsc ([#1579](https://github.com/rokucommunity/bslint/pull/1579))
     - Fix recursive const and enum resolution during transpilation ([#1578](https://github.com/rokucommunity/bslint/pull/1578))



## [0.8.37](https://github.com/rokucommunity/bslint/compare/0.8.36...v0.8.37) - 2025-10-16
### Changed
 - Ignore unused parameters if they begin with leading underscore ([#165](https://github.com/rokucommunity/bslint/pull/165))



## [0.8.36](https://github.com/rokucommunity/bslint/compare/0.8.35...v0.8.36) - 2025-10-10
### Added
 - Identify unused function parameters ([#163](https://github.com/rokucommunity/bslint/pull/163))
### Changed
 - upgrade to [brighterscript@0.70.2](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0702---2025-10-10). Notable changes since 0.70.1:
     - Add manual entries for roUtils and roRenderThreadQueue ([#1574](https://github.com/rokucommunity/bslint/pull/1574))
     - Roku sdk updates ([#1573](https://github.com/rokucommunity/bslint/pull/1573))



## [0.8.35](https://github.com/rokucommunity/bslint/compare/0.8.34...v0.8.35) - 2025-09-12
### Changed
 - upgrade to [brighterscript@0.70.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0701---2025-09-11). Notable changes since 0.69.13:
     - Flag param names that are reserved words ([#1556](https://github.com/rokucommunity/bslint/pull/1556))



## [0.8.34](https://github.com/rokucommunity/bslint/compare/0.8.33...v0.8.34) - 2025-08-04
### Changed
 - upgrade to [brighterscript@0.69.13](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06913---2025-08-04). Notable changes since 0.69.11:



## [0.8.33](https://github.com/rokucommunity/bslint/compare/0.8.32...v0.8.33) - 2025-07-03
### Changed
 - upgrade to [brighterscript@0.69.11](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06911---2025-07-03). Notable changes since 0.69.10:



## [0.8.32](https://github.com/rokucommunity/bslint/compare/0.8.31...v0.8.32) - 2025-06-03
### Added
 - added [brighterscript@0.69.10](https://github.com/rokucommunity/brighterscript) as a dependency instead of a devDependency



## [0.8.31](https://github.com/rokucommunity/bslint/compare/0.8.30...v0.8.31) - 2025-05-12
### Changed
 - upgrade to [brighterscript@0.69.9](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0699---2025-05-09). Notable changes since 0.69.8:
     - removed no-throw-literal lint rule ([brighterscript#1489](https://github.com/rokucommunity/brighterscript/pull/1489))
     - Add `bsc0` cli binary name ([brighterscript#1490](https://github.com/rokucommunity/brighterscript/pull/1490))



## [0.8.30](https://github.com/rokucommunity/bslint/compare/0.8.29...v0.8.30) - 2025-05-06
### Changed
 - upgrade to [brighterscript@0.69.8](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0698---2025-05-05). Notable changes since 0.69.7:



## [0.8.29](https://github.com/rokucommunity/bslint/compare/0.8.28...v0.8.29) - 2025-04-24
### Changed
 - Migrate to Shared CI ([#144](https://github.com/rokucommunity/bslint/pull/144))
 - upgrade to [brighterscript@0.69.7](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0697---2025-04-23). Notable changes since 0.68.3:
     - Prevent runtime crash for non-referencable funcs in ternary and null coalescing ([brighterscript#1474](https://github.com/rokucommunity/brighterscript/pull/1474))
     - Fix `removeParameterTypes` compile errors for return types ([brighterscript#1414](https://github.com/rokucommunity/brighterscript/pull/1414))
     - Flag incorrect return statements in functions and subs ([brighterscript#1463](https://github.com/rokucommunity/brighterscript/pull/1463))
     - Updated the type definition of the `InStr` global callable ([brighterscript#1456](https://github.com/rokucommunity/brighterscript/pull/1456))
     - Support plugin factory detecting brighterscript version ([brighterscript#1438](https://github.com/rokucommunity/brighterscript/pull/1438))
     - Fixed getClosestExpression bug to return undefined when position not found ([brighterscript#1433](https://github.com/rokucommunity/brighterscript/pull/1433))
     - Adds Alias statement syntax from v1 to v0 ([brighterscript#1430](https://github.com/rokucommunity/brighterscript/pull/1430))
     - Significantly improve the performance of standardizePath ([brighterscript#1425](https://github.com/rokucommunity/brighterscript/pull/1425))
     - Backport v1 typecast syntax to v0 ([brighterscript#1421](https://github.com/rokucommunity/brighterscript/pull/1421))
     - Prevent running the lsp project in a worker thread ([brighterscript#1423](https://github.com/rokucommunity/brighterscript/pull/1423))



## [0.8.28](https://github.com/rokucommunity/bslint/compare/v0.8.27...v0.8.28) - 2025-01-13
### Changed
 - upgrade to [brighterscript@0.68.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0683---2025-01-13). Notable changes since 0.68.2:
     - Fix class transpile issue with child class constructor not inherriting parent params ([brighterscript#1390](https://github.com/rokucommunity/brighterscript/pull/1390))
     - Export more items ([brighterscript#1394](https://github.com/rokucommunity/brighterscript/pull/1394))



## [0.8.27](https://github.com/rokucommunity/bslint/compare/v0.8.26...v0.8.27) - 2024-12-20
### Changed
 - upgrade to [brighterscript@0.68.2](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0682---2024-12-06). Notable changes since 0.67.8:
     - Add Namespace Source Literals ([brighterscript#1353](https://github.com/rokucommunity/brighterscript/pull/1353))
     - Enhance lexer to support long numeric literals with type designators ([brighterscript#1351](https://github.com/rokucommunity/brighterscript/pull/1351))
     - Fix issues with the ast walkArray function ([brighterscript#1347](https://github.com/rokucommunity/brighterscript/pull/1347))
     - Optimize ternary transpilation for assignments ([brighterscript#1341](https://github.com/rokucommunity/brighterscript/pull/1341))



## [0.8.26](https://github.com/rokucommunity/bslint/compare/v0.8.25...0.8.26) - 2024-10-18
### Changed
 - upgrade to [brighterscript@0.67.8](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0678---2024-10-18). Notable changes since 0.67.7:
     - Fix namespace-relative transpile bug for standalone file ([brighterscript#1324](https://github.com/rokucommunity/brighterscript/pull/1324))
     - Prevent crash when ProgramBuilder.run called with no options ([brighterscript#1316](https://github.com/rokucommunity/brighterscript/pull/1316))



## [0.8.25](https://github.com/rokucommunity/bslint/compare/v0.8.24...v0.8.25) - 2024-09-26
### Changed
 - upgrade to [brighterscript@0.67.7](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0677---2024-09-25). Notable changes since 0.67.5:
     - Ast node clone ([brighterscript#1281](https://github.com/rokucommunity/brighterscript/pull/1281))
     - Add support for resolving sourceRoot at time of config load ([brighterscript#1290](https://github.com/rokucommunity/brighterscript/pull/1290))
     - Add support for roIntrinsicDouble ([brighterscript#1291](https://github.com/rokucommunity/brighterscript/pull/1291))
     - Add plugin naming convention ([brighterscript#1284](https://github.com/rokucommunity/brighterscript/pull/1284))



## [0.8.24](https://github.com/rokucommunity/bslint/compare/v0.8.23...v0.8.24) - 2024-08-23
### Fixed
 - bug where LINT3024 and LINT3025 were doing a case-sensitive check when they should be checking case-insensitive. ([#129](https://github.com/rokucommunity/bslint/pull/129))



## [0.8.23](https://github.com/rokucommunity/bslint/compare/v0.8.22...v0.8.23) - 2024-08-22
### Added
 - add rule for roRegex duplicates ([#119](https://github.com/rokucommunity/bslint/pull/119))
### Changed
 - upgrade to [brighterscript@0.67.5](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0675---2024-07-31). Notable changes since 0.67.4:
     - Add templatestring support for annotation.getArguments() ([brighterscript#1264](https://github.com/rokucommunity/brighterscript/pull/1264))



## [0.8.22](https://github.com/rokucommunity/bslint/compare/v0.8.21...0.8.22) - 2024-07-24
### Changed
 - add rule to prevent use of `assocarray` and `array` component fields in xml ([#115](https://github.com/rokucommunity/bslint/pull/115))
 - upgrade to [brighterscript@0.67.4](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0674---2024-07-24). Notable changes since 0.67.1:
     - Fix crash with missing scope ([brighterscript#1234](https://github.com/rokucommunity/brighterscript/pull/1234))
     - fix: conform bsconfig.schema.json to strict types ([brighterscript#1205](https://github.com/rokucommunity/brighterscript/pull/1205))
     - Flag using devDependency in production code ([brighterscript#1222](https://github.com/rokucommunity/brighterscript/pull/1222))



## [0.8.21](https://github.com/rokucommunity/bslint/compare/v0.8.20...v0.8.21) - 2024-05-17
### Changed
 - fix node14 ([#106](https://github.com/rokucommunity/bslint/pull/106))
 - upgrade to [brighterscript@0.67.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0671---2024-05-16). Notable changes since 0.65.27:
     - Fix crash when diagnostic is missing range ([brighterscript#1174](https://github.com/rokucommunity/brighterscript/pull/1174))
     - Move function calls to separate diagnostic ([brighterscript#1169](https://github.com/rokucommunity/brighterscript/pull/1169))
     - resolve the stagingDir option relative to the bsconfig.json file ([brighterscript#1148](https://github.com/rokucommunity/brighterscript/pull/1148))
     - Upgrade to @rokucommunity/logger ([brighterscript#1137](https://github.com/rokucommunity/brighterscript/pull/1137))



## [0.8.20](https://github.com/rokucommunity/bslint/compare/v0.8.19...v0.8.20) - 2024-03-27
### Changed
 - upgrade to [brighterscript@0.65.27](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06527---2024-03-27). Notable changes since 0.65.25:
     - Improve workspace/document symbol handling ([brighterscript#1120](https://github.com/rokucommunity/brighterscript/pull/1120))
     - Plugin hook provide workspace symbol ([brighterscript#1118](https://github.com/rokucommunity/brighterscript/pull/1118))
     - Upgade LSP packages ([brighterscript#1117](https://github.com/rokucommunity/brighterscript/pull/1117))
     - Add plugin hook for documentSymbol ([brighterscript#1116](https://github.com/rokucommunity/brighterscript/pull/1116))
     - Increase max param count to 63 ([brighterscript#1112](https://github.com/rokucommunity/brighterscript/pull/1112))
     - Prevent unused variable warnings on ternary and null coalescence expressions ([brighterscript#1101](https://github.com/rokucommunity/brighterscript/pull/1101))
### Fixed
 - Fix npm audit issues ([#98](https://github.com/rokucommunity/bslint/pull/98))
 - Fix safe colors ([#101](https://github.com/rokucommunity/bslint/pull/101))


## [0.8.19](https://github.com/rokucommunity/bslint/compare/v0.8.18...v0.8.19) - 2024-03-07
### Changed
 - upgrade to [brighterscript@0.65.25](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06525---2024-03-07). Notable changes since 0.65.23:
     - Support when tokens have null ranges ([brighterscript#1072](https://github.com/rokucommunity/brighterscript/pull/1072))
     - Support whitespace in conditional compile keywords ([brighterscript#1090](https://github.com/rokucommunity/brighterscript/pull/1090))
     - Allow negative patterns in diagnostic filters ([brighterscript#1078](https://github.com/rokucommunity/brighterscript/pull/1078))



## [0.8.18](https://github.com/rokucommunity/bslint/compare/v0.8.17...v0.8.18) - 2024-02-29
### Changed
 - upgrade to [brighterscript@0.65.23](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06523---2024-02-29). Notable changes since 0.65.19:
     - empty interfaces break the parser ([brighterscript#1082](https://github.com/rokucommunity/brighterscript/pull/1082))
     - Allow v1 syntax: built-in types for class member types and type declarations on lhs ([brighterscript#1059](https://github.com/rokucommunity/brighterscript/pull/1059))
     - Move `coveralls-next` to a devDependency since it's not needed at runtime ([brighterscript#1051](https://github.com/rokucommunity/brighterscript/pull/1051))
     - Fix parsing issues with multi-index IndexedSet and IndexedGet ([brighterscript#1050](https://github.com/rokucommunity/brighterscript/pull/1050))



## [0.8.17](https://github.com/rokucommunity/bslint/compare/v0.8.16...v0.8.17) - 2024-01-30
### Changed
 - upgrade to [brighterscript@0.65.19](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06519---2024-01-30). Notable changes since 0.65.18:
     - Backport v1 syntax changes ([brighterscript#1034](https://github.com/rokucommunity/brighterscript/pull/1034))



## [0.8.16](https://github.com/rokucommunity/bslint/compare/v0.8.15...v0.8.16) - 2024-01-25
### Changed
 - upgrade to [brighterscript@0.65.18](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06518---2024-01-25). Notable changes since 0.65.17:
     - Prevent overwriting the Program._manifest if already set on startup ([brighterscript#1027](https://github.com/rokucommunity/brighterscript/pull/1027))
     - Improving null safety: Add FinalizedBsConfig and tweak plugin events ([brighterscript#1000](https://github.com/rokucommunity/brighterscript/pull/1000))



## [0.8.15](https://github.com/rokucommunity/bslint/compare/v0.8.14...v0.8.15) - 2024-01-16
### Changed
 - upgrade to [brighterscript@0.65.17](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06517---2024-01-16). Notable changes since 0.65.16:
     - adds support for libpkg prefix ([brighterscript#1017](https://github.com/rokucommunity/brighterscript/pull/1017))
     - Assign .program to the builder BEFORE calling afterProgram ([brighterscript#1011](https://github.com/rokucommunity/brighterscript/pull/1011))



## [0.8.14](https://github.com/rokucommunity/bslint/compare/v0.8.13...v0.8.14) - 2024-01-08
### Changed
 - upgrade to [brighterscript@0.65.16](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06516---2024-01-08). Notable changes since 0.65.12:
     - Prevent publishing of empty files ([brighterscript#997](https://github.com/rokucommunity/brighterscript/pull/997))
     - Improve null safety ([brighterscript#996](https://github.com/rokucommunity/brighterscript/pull/996))
     - Prevent errors when using enums in a file that's not included in any scopes ([brighterscript#995](https://github.com/rokucommunity/brighterscript/pull/995))
     - Fix multi-namespace class inheritance transpile bug ([brighterscript#990](https://github.com/rokucommunity/brighterscript/pull/990))
     - Add check for onChange function ([brighterscript#941](https://github.com/rokucommunity/brighterscript/pull/941))
     - Fix broken enum transpiling ([brighterscript#985](https://github.com/rokucommunity/brighterscript/pull/985))



## [0.8.13](https://github.com/rokucommunity/bslint/compare/v0.8.12...v0.8.13) - 2023-12-07
### Changed
 - upgrade to [brighterscript@0.65.12](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#06512---2023-12-07). Notable changes since 0.65.9:
     - Add `optional` modifier for interface and class members ([brighterscript#955](https://github.com/rokucommunity/brighterscript/pull/955))
     - Use regex for faster manifest/typedef detection ([brighterscript#976](https://github.com/rokucommunity/brighterscript/pull/976))
     - fix the create-package script ([brighterscript#974](https://github.com/rokucommunity/brighterscript/pull/974))
     - Correct RANGE in template string when dealing with quotes in annotations ([brighterscript#975](https://github.com/rokucommunity/brighterscript/pull/975))
     - Add manifest loading from files ([brighterscript#942](https://github.com/rokucommunity/brighterscript/pull/942))
     - Enums as class initial values ([brighterscript#950](https://github.com/rokucommunity/brighterscript/pull/950))



## [0.8.12](https://github.com/rokucommunity/bslint/compare/v0.8.11...v0.8.12) - 2023-11-08
### Changed
 - upgrade to [brighterscript@0.65.9](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0659---2023-11-06). Notable changes since 0.65.8:
     - Fix issue with unary expression parsing ([brighterscript#938](https://github.com/rokucommunity/brighterscript/pull/938))



## [0.8.11](https://github.com/rokucommunity/bslint/compare/v0.8.10...v0.8.11) - 2023-10-08
### Added
 - color format checking for bslint ([#94](https://github.com/rokucommunity/bslint/pull/94))
### Changed
 - chore: copy expectDiagnostics from brighterscript for tests ([#95](https://github.com/rokucommunity/bslint/pull/95))
 - upgrade to [brighterscript@0.65.8](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0658---2023-10-06). Notable changes since 0.65.5:
     - Bump postcss from 8.2.15 to 8.4.31 ([brighterscript#928](https://github.com/rokucommunity/brighterscript/pull/928))
     - Add interface parameter support ([brighterscript#924](https://github.com/rokucommunity/brighterscript/pull/924))
     - chore: better typing for `Deferred` ([brighterscript#923](https://github.com/rokucommunity/brighterscript/pull/923))
     - chore: add missing emitDefinitions to docs and fix iface ([brighterscript#893](https://github.com/rokucommunity/brighterscript/pull/893))
     - Add some more details to the plugins docs ([brighterscript#913](https://github.com/rokucommunity/brighterscript/pull/913))
     - Fix incorrect quasi location in template string ([brighterscript#921](https://github.com/rokucommunity/brighterscript/pull/921))
     - Fix UnaryExpression transpile for ns and const ([brighterscript#914](https://github.com/rokucommunity/brighterscript/pull/914))
     - fix bug in --noproject flag logic ([brighterscript#922](https://github.com/rokucommunity/brighterscript/pull/922))
     - add noProject flag to bsc so BSConfig.json not expected ([brighterscript#868](https://github.com/rokucommunity/brighterscript/pull/868))



## [0.8.10](https://github.com/rokucommunity/bslint/compare/v0.8.9...v0.8.10) - 2023-09-11
### Changed
 - upgrade to [brighterscript@0.65.5](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0655---2023-09-06). Notable changes since 0.65.4:
     - support bs_const in bsconfig.json ([brighterscript#887](https://github.com/rokucommunity/brighterscript/pull/887))
     - allow optionally specifying bslib destination directory ([brighterscript#871](https://github.com/rokucommunity/brighterscript/pull/871))
     - ensure consistent insertion of bslib.brs ([brighterscript#870](https://github.com/rokucommunity/brighterscript/pull/870))
     - Fix crashes in util for null ranges ([brighterscript#869](https://github.com/rokucommunity/brighterscript/pull/869))
     - Print diagnostic related information ([brighterscript#867](https://github.com/rokucommunity/brighterscript/pull/867))
     - Fix tab issue when printing diagnostics ([brighterscript#865](https://github.com/rokucommunity/brighterscript/pull/865))



## [0.8.9](https://github.com/rokucommunity/bslint/compare/v0.8.8...v0.8.9) - 2023-07-24
### Changed
 - upgrade to [brighterscript@0.65.4](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0654---2023-07-24). Notable changes since 0.65.2:
     - Install `v8-profiler-next` on demand instead of being a dependency ([brighterscript#854](https://github.com/rokucommunity/brighterscript/pull/854))
     - Bump word-wrap from 1.2.3 to 1.2.4 ([brighterscript#851](https://github.com/rokucommunity/brighterscript/pull/851))



## [0.8.8](https://github.com/rokucommunity/bslint/compare/v0.8.7...v0.8.8) - 2023-07-17
### Changed
 - upgrade to [brighterscript@0.65.2](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0652---2023-07-17). Notable changes since 0.65.1:
     - Prevent crashing when diagnostic is missing range. ([brighterscript#832](https://github.com/rokucommunity/brighterscript/pull/832))
     - Prevent crash when diagnostic is missing range ([brighterscript#831](https://github.com/rokucommunity/brighterscript/pull/831))
### Fixed
 - code flow bug with try/catch ([#93](https://github.com/rokucommunity/bslint/pull/93))
 - performance issues due to needless duplicate global var lookups ([#92](https://github.com/rokucommunity/bslint/pull/92))



## [0.8.7](https://github.com/rokucommunity/bslint/compare/v0.8.6...v0.8.7) - 2023-07-05
### Changed
 - upgrade to [brighterscript@0.65.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0651---2023-06-09). Notable changes since 0.65.0:
     - Fix injection of duplicate super calls into classes ([brighterscript#823](https://github.com/rokucommunity/brighterscript/pull/823))



## [0.8.6](https://github.com/rokucommunity/bslint/compare/v0.8.5...v0.8.6) - 2023-05-17
### Changed
 - upgrade to [brighterscript@0.65.0](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0650---2023-05-17)



## [0.8.5](https://github.com/rokucommunity/bslint/compare/v0.8.4...v0.8.5) - 2023-05-10
### Changed
 - upgrade to [brighterscript@0.64.4](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0644---2023-05-10)



## [0.8.4](https://github.com/rokucommunity/bslint/compare/v0.8.3...v0.8.4) - 2023-04-28
### Changed
 - upgrade to [brighterscript@0.64.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0643---2023-04-28). Notable changes since 0.64.2:
     - Improves performance in symbol table fetching ([brighterscript#797](https://github.com/rokucommunity/brighterscript/pull/797))



## [0.8.3](https://github.com/rokucommunity/bslint/compare/v0.8.2...v0.8.3) - 2023-04-18
### Changed
 - upgrade to [brighterscript@0.64.2](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0642---2023-04-18). Notable changes since 0.62.0:
     - Fix namespace-relative enum value ([brighterscript#793](https://github.com/rokucommunity/brighterscript/pull/793))
     - Fix namespace-relative items ([brighterscript#789](https://github.com/rokucommunity/brighterscript/pull/789))
     - Wrap transpiled template strings in parens ([brighterscript#788](https://github.com/rokucommunity/brighterscript/pull/788))
     - Simplify the ast range logic ([brighterscript#784](https://github.com/rokucommunity/brighterscript/pull/784))
### Fixed
 - do not consider consts as unused variables ([#85](https://github.com/rokucommunity/bslint/pull/85))



## [0.8.2](https://github.com/rokucommunity/bslint/compare/v0.8.1...v0.8.2) - 2023-03-17
### Changed
 - upgrade to [brighterscript@0.62.0](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0620---2023-03-17). Notable changes since 0.61.3:
     - Optional chaining assignment validation ([brighterscript#782](https://github.com/rokucommunity/brighterscript/pull/782))
     - Fix transpile bug with optional chaning ([brighterscript#781](https://github.com/rokucommunity/brighterscript/pull/781))
     - Add 'severityOverride' option ([brighterscript#725](https://github.com/rokucommunity/brighterscript/pull/725))
     - Fix crash when func has no block ([brighterscript#774](https://github.com/rokucommunity/brighterscript/pull/774))
     - Move not-referenced check into ProgramValidator ([brighterscript#773](https://github.com/rokucommunity/brighterscript/pull/773))



## [0.8.1](https://github.com/rokucommunity/bslint/compare/v0.8.0...v0.8.1) - 2023-01-12
### Changed
 - upgrade to [brighterscript@0.61.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0613---2023-01-12). Notable changes since 0.61.1:
     - Add diagnostic for passing more than 5 arguments to a callFunc ([brighterscript#765](https://github.com/rokucommunity/brighterscript/pull/765))



## [0.8.0](https://github.com/rokucommunity/bslint/compare/v0.7.7...0.8.0) - 2022-12-09
### Changed
 - re-released the content from v0.7.6 but with a minor version bump instead of patch



## [0.7.7](https://github.com/rokucommunity/bslint/compare/v0.7.6...0.7.7) - 2022-12-09
### Changed
 - Roll back v0.7.6 because it introduced breaking peerDependency changes. That should have been introduced in v0.8.0



## [0.7.6](https://github.com/rokucommunity/bslint/compare/v0.7.5...0.7.6) - 2022-12-08
### Added
 - Add new aa-comma-style all-except-single-line. ([#80](https://github.com/rokucommunity/bslint/pull/80))
### Fixed
 - Avoid false positive for missing return ([#78](https://github.com/rokucommunity/bslint/pull/78))
 - upgrade to [brighterscript@0.61.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0611---2022-12-07). Notable changes since 0.57.0:
     - Fix exception while validating continue statement ([brighterscript#752](https://github.com/rokucommunity/brighterscript/pull/752))
     - Add missing visitor params for DottedSetStatement ([brighterscript#748](https://github.com/rokucommunity/brighterscript/pull/748))
     - Flag incorrectly nested statements ([brighterscript#747](https://github.com/rokucommunity/brighterscript/pull/747))
     - Cache `getCallableByName` ([brighterscript#739](https://github.com/rokucommunity/brighterscript/pull/739))
     - Prevent namespaces being used as variables ([brighterscript#738](https://github.com/rokucommunity/brighterscript/pull/738))
     - Refactor SymbolTable and AST parent logic ([brighterscript#732](https://github.com/rokucommunity/brighterscript/pull/732))
     - Fix crash in `getDefinition` ([brighterscript#734](https://github.com/rokucommunity/brighterscript/pull/734))
     - Remove parentStack to prevent circular references ([brighterscript#731](https://github.com/rokucommunity/brighterscript/pull/731))
     - Allow `continue` as local var ([brighterscript#730](https://github.com/rokucommunity/brighterscript/pull/730))
     - Add name to symbol table ([brighterscript#728](https://github.com/rokucommunity/brighterscript/pull/728))
     - better parse recover for unknown func params ([brighterscript#722](https://github.com/rokucommunity/brighterscript/pull/722))
     - Fix if statement block var bug ([brighterscript#698](https://github.com/rokucommunity/brighterscript/pull/698))
     - Beter location for bs1042 ([brighterscript#719](https://github.com/rokucommunity/brighterscript/pull/719))
     - adds goto definition for enum statements and enum members ([brighterscript#715](https://github.com/rokucommunity/brighterscript/pull/715))
     - fixes signature help resolution for callexpressions ([brighterscript#707](https://github.com/rokucommunity/brighterscript/pull/707))
     - Allow nested namespaces ([brighterscript#708](https://github.com/rokucommunity/brighterscript/pull/708))
     - Expose an 'isThrowStatement' utility function for plugins ([brighterscript#709](https://github.com/rokucommunity/brighterscript/pull/709))
     - Migrate to `stagingDir` away from `stagingFolder` ([brighterscript#706](https://github.com/rokucommunity/brighterscript/pull/706))
     - Fix enum error for negative values ([brighterscript#703](https://github.com/rokucommunity/brighterscript/pull/703))
     - Support `pkg:/` paths for `setFile` ([brighterscript#701](https://github.com/rokucommunity/brighterscript/pull/701))
     - Syntax and transpile support for continue statement ([brighterscript#697](https://github.com/rokucommunity/brighterscript/pull/697))
     - Add AST child searching functionality. ([brighterscript#695](https://github.com/rokucommunity/brighterscript/pull/695))
     - Finds and includes more deeply embedded expressions ([brighterscript#696](https://github.com/rokucommunity/brighterscript/pull/696))
     - Fix xml parse bug during benchmarking ([#brighterscript0805c1f](https://github.com/rokucommunity/brighterscript/commit/0805c1f))
     - Scope validation performance boost ([brighterscript#656](https://github.com/rokucommunity/brighterscript/pull/656))
     - Rename refs  to isClass(field|method)Statement ([brighterscript#694](https://github.com/rokucommunity/brighterscript/pull/694))
     - Create common ancestor for Expression and Statement ([brighterscript#693](https://github.com/rokucommunity/brighterscript/pull/693))
     - Move file validation into BscPlugin ([brighterscript#688](https://github.com/rokucommunity/brighterscript/pull/688))
     - Fix brightscript.configFile workspace config bug ([brighterscript#686](https://github.com/rokucommunity/brighterscript/pull/686))
     - fix(parser): consider namespace function transpiled names ([brighterscript#685](https://github.com/rokucommunity/brighterscript/pull/685))



## [0.7.5](https://github.com/rokucommunity/bslint/compare/v0.7.4...0.7.5) - 2022-09-02
### Changed
 - upgrade to [brighterscript@0.57.0](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0570---2022-09-02). Notable changes since 0.56.0:
     - Allow `mod` as an aa prop, aa member identifier kinds forced to Identifier ([brighterscript#684](https://github.com/rokucommunity/brighterscript/pull/684))
     - Doc Scraper Fixes ([brighterscript#585](https://github.com/rokucommunity/brighterscript/pull/585))
     - Validate too deep nested files ([brighterscript#680](https://github.com/rokucommunity/brighterscript/pull/680))
     - Fix case sensitivity issue with bs_const values ([brighterscript#677](https://github.com/rokucommunity/brighterscript/pull/677))



## [0.7.4](https://github.com/rokucommunity/bslint/compare/v0.7.3...0.7.4) - 2022-08-24
### Changed
 - Fixes issue with tagging namespaced function as Unitialized Vars ([#74](https://github.com/rokucommunity/bslint/pull/74))
 - upgrade to [brighterscript@0.56.0](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0560---2022-08-23). Notable changes since 0.55.1:
     - Fix compile crash for scope-less files ([brighterscript#674](https://github.com/rokucommunity/brighterscript/pull/674))
     - Fix parse error for malformed dim statement ([brighterscript#673](https://github.com/rokucommunity/brighterscript/pull/673))
     - Add validation for dimmed variables ([brighterscript#672](https://github.com/rokucommunity/brighterscript/pull/672))
     - Allow const as variable name ([brighterscript#670](https://github.com/rokucommunity/brighterscript/pull/670))
     - Dedupe code completions in components ([brighterscript#664](https://github.com/rokucommunity/brighterscript/pull/664))



## [0.7.3](https://github.com/rokucommunity/bslint/compare/v0.7.2...0.7.3) - 2022-08-12
### Changed
 - upgrade to [brighterscript@0.55.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0551---2022-08-07). Notable changes since 0.53.1:
     - Fix scope-specific diagnostic grouping issue ([brighterscript#660](https://github.com/rokucommunity/brighterscript/pull/660))
     - Fix typescript error for ast parent setting ([brighterscript#659](https://github.com/rokucommunity/brighterscript/pull/659))
     - Fix missing constant references ([brighterscript#658](https://github.com/rokucommunity/brighterscript/pull/658))
     - Link all brs AST nodes to parent onFileValidate ([brighterscript#650](https://github.com/rokucommunity/brighterscript/pull/650))
     - Add a `toJSON` function to SymbolTable ([brighterscript#655](https://github.com/rokucommunity/brighterscript/pull/655))
     - Performance boost: better function sorting during validation ([brighterscript#651](https://github.com/rokucommunity/brighterscript/pull/651))
     - Add semantic token color for consts ([brighterscript#654](https://github.com/rokucommunity/brighterscript/pull/654))
     - Add go-to-definition support for const statements ([brighterscript#653](https://github.com/rokucommunity/brighterscript/pull/653))
     - Fix broken plugin imports with custom cwd ([brighterscript#652](https://github.com/rokucommunity/brighterscript/pull/652))
     - Fix bug in languageserver hover provider ([brighterscript#649](https://github.com/rokucommunity/brighterscript/pull/649))
     - Add hover for CONST references. ([brighterscript#648](https://github.com/rokucommunity/brighterscript/pull/648))
     - Allow plugins to contribute completions ([brighterscript#647](https://github.com/rokucommunity/brighterscript/pull/647))
     - Plugin support for hover ([brighterscript#393](https://github.com/rokucommunity/brighterscript/pull/393))
     - Export some vscode interfaces ([brighterscript#644](https://github.com/rokucommunity/brighterscript/pull/644))
     - Better plugin docs ([brighterscript#643](https://github.com/rokucommunity/brighterscript/pull/643))



## [0.7.2](https://github.com/rokucommunity/bslint/compare/v0.7.1...0.7.2) - 2022-07-18
### Changed
 - upgrade to [brighterscript@0.53.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0531---2022-07-15)
### Fixed
 - Use smaller range for LINT3010 ([#70](https://github.com/rokucommunity/bslint/pull/70))



## [0.7.1](https://github.com/rokucommunity/bslint/compare/v0.7.0...v0.7.1) - 2022-05-09
### Fixed
 - error variable from `catch` statement should be available within the `catch` block ([#64](https://github.com/rokucommunity/bslint/pull/64))
 - Prevent "unused var" in `goto` loop ([#65](https://github.com/rokucommunity/bslint/pull/65))



## [0.7.0](https://github.com/rokucommunity/bslint/compare/v0.6.1...v0.7.0) - 2022-04-13
### Added
 - `no-todo` code style rule ([#56](https://github.com/rokucommunity/bslint/pull/56))
 - `no-stop` rule ([#57](https://github.com/rokucommunity/bslint/pull/57))
 - `newline-last` rule ([#58](https://github.com/rokucommunity/bslint/pull/58))
### Changed
 - upgrade to brighterscript@0.48.0
### Fixed
 - do not consider enums as unused variables ([#59](https://github.com/rokucommunity/bslint/pull/59))



## [0.6.0](https://github.com/rokucommunity/bslint/compare/v0.6.0...v0.6.1) - 2022-03-24
### Changed
 - upgrade to brighterscript@0.45.3
### Fixed
 - npm audit issues



## [0.6.0](https://github.com/rokucommunity/bslint/compare/v0.5.0...v0.6.0) - 2021-10-27
### Added
 - associative array comma linting and fixing ([#40](https://github.com/rokucommunity/bslint/pull/40))
 - automatic code fix for removing `as void` when changing a function to sub ([#42](https://github.com/rokucommunity/bslint/pull/40))



## [0.5.0](https://github.com/rokucommunity/bslint/compare/v0.4.0...v0.5.0) - 2021-07-07
### Added
 - check scripts/components usage (behind `--checkUsage` flag). ([#35](https://github.com/rokucommunity/bslint/pull/35))


## [0.4.0](https://github.com/rokucommunity/bslint/compare/v0.3.0...v0.4.0) - 2021-05-25
### Added
 - automatic code fixes ([#28](https://github.com/rokucommunity/bslint/pull/28))
    - function/sub style
    - `then` style
    - if condition grouping with/without parenthesis



## [0.3.0](https://github.com/rokucommunity/bslint/compare/v0.2.0...v0.3.0) - 2021-05-19
### Added
 - Add ignores and globals ([#27](https://github.com/rokucommunity/bslint/pull/27))
### Fixed
 - invoking classes fix ([#26](https://github.com/rokucommunity/bslint/pull/26))



## [0.2.0](https://github.com/rokucommunity/bslint/compare/v0.1.0...v0.2.0) - 2021-05-13
### Added
 - no-print-rule ([#19](https://github.com/rokucommunity/bslint/pull/19))
 - Add namespaces and super ([#24](https://github.com/rokucommunity/bslint/pull/24))



## [0.1.0](https://github.com/rokucommunity/bslint/compare/213c530d29ff49771da2860cf4cae79c5341e8cb...v0.1.0) - 2021-02-22
### Added
Initial release
