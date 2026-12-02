# Development

Use Node.js 24.15.0 or newer and the package manager pinned in package.json. The repository is a publishable root package with one private website workspace; no Turborepo or extra internal packages are needed.

## Current commands

```sh
pnpm install --frozen-lockfile
pnpm format:check
pnpm build
pnpm test
pnpm typecheck
pnpm lint
pnpm check:package
pnpm check
pnpm release:pack
pnpm --dir website dev
pnpm --dir website exec playwright install chromium
pnpm --dir website check
pnpm --dir website assets:check
pnpm --dir website verify:deployment
```

Use pnpm format to format editable source/docs. Protected instruction files, planning records, generated lockfiles, byte-sensitive example/fixture documents, and the unchanged licensed JG mark are excluded from the formatter. Regenerate the sharing-image receipt after changing its formatted source.

The [website guide](../website/README.md) describes the production pages, canonical content, browser checks, and retained screenshots. Website checks build once and test that artifact.

## Essential and full suites

CI selects essential coverage on pull requests, main pushes, and existing manual runs. Full suites run locally only when explicitly requested. There is no full CI input, schedule, or recurring manual routine. Complete focused checks still cover changed behavior and consumers, including affected full-only cases; reuse successful evidence while its relevant inputs remain unchanged.

Essential protects guarded document writes, byte preservation, stale-source rejection, lock ownership and cleanup, bounded file/process/archive operations, private-body omission, correct milestone/criterion parsing and progress (including fences, markers, aliases, encoding, and ambiguous overviews), refusal of unsafe or unavailable fingerprints, and exact error-code collision membership. The large-diagnostic regression stays essential: a document within the supported 1 MiB input bound must produce every finding without overflowing the call stack. Package installation and release identity/provenance checks remain essential. Website essentials protect verified package availability, private-path/source-download rejection, and exact deployed-artifact comparisons.

Full adds derived display names, diagnostic-location presentation, sorting permutations, additional large-input qualifications, public-example inventories, CLI help/version output, website link/lifecycle demonstrations, and every browser case. Core parsing, preservation, fingerprint safety, and stack-safe checking stay essential even when a scenario involves formatting, input size, or an error case. Browser accessibility, keyboard/focus, responsive layout, themes, and motion assertions remain complete in full and focused commands; add no essential browser smoke.

Classify each new or materially changed scenario by its concrete failure consequence. Speed, test level, and frontend/backend location do not determine membership. Unassessed cases remain essential until assessed. Keep mixed families co-located and mark useful secondary cases with the declared Vitest `full` tag. Entirely full-only files must also be excluded before imports; entirely full-only categories omit their preparation. Unexpectedly empty required selections must fail.

### Commands and release identity

Root `test`, `check:package`, and `check` select essential coverage. `test:full`, `check:package:full`, and `check:full` select complete coverage at the same package or package/website boundary. Root tests build once before unit and integration checks. CI uses `pnpm check:package` for the package and all six runtime jobs. Complete granular and focused commands remain unchanged by default.

Website `test`/`check` select essential; `test:full`/`check:full` retain complete website coverage. Essential website aggregates use native `--mode essential` for file exclusions and `--tagsFilter=!full` for mixed cases. They exclude `src/content/utilities.test-unit.ts` and `scripts/lifecycle/lifecycle.test-integration.ts` before loading them and omit browser E2E. Default `test` mode keeps complete granular/focused discovery; unsupported modes fail. Vitest 5.0.5 does not forward CLI `--exclude` into inline projects, so those exclusions live in the owning configuration. Invocation-local flags cannot affect later commands.

Reusing a published version permits changes only to the six aggregate scripts above and README text inside one `<!-- testing-commands:start -->` / `<!-- testing-commands:end -->` block, including its optional blank separator. All other manifest fields, scripts, README text, shipped paths, and file bytes must match the registry archive. Malformed markers fail closed. This permits testing maintenance without publication; it does not change the installed package. Archive receipts and checksums still describe the complete candidate bytes, and verification requires that exact candidate archive before applying the exception. Newly submitted versions require their complete tested payload to match. Consumer checks, provenance, publication prerequisites, and delivery checks remain enforced. See the [release guide](releasing.md).

Keep owned verification archives outside any pre-existing `.release/` output and remove disposable evidence after successful verification.

## Package checks

Root `test` builds before running unit and integration categories. Public-library unit tests import the built root, not implementation source; development-tool tests exercise their owning modules. Integration tests use real temporary files and compiled CLI processes. The packed-consumer test checks the actual archive payload against the allowlist, installs it with scripts disabled, compares every installed payload file byte-for-byte, compiles a TypeScript consumer, checks ESM/require imports and private-path rejection, and invokes the installed executable. Its temporary login/config/cache and filesystem resources are removed in finally blocks.

Archive inspection uses `jg-package-check` without extracting the archive. The limits are 8 MiB compressed, 16 MiB expanded, 1 MiB per file, and 4096 file entries. A bounded pass with tar preserves support for PAX paths and applies the same portable path rules and clean tar ending as the shared parser. Both reject case and Unicode aliases, file and directory collisions, unsafe paths, links, duplicate entries, and nested compression. The shared consumer installs with lifecycle scripts disabled and removes its temporary project after verification. Pack qualification resolves the workspace pnpm launcher before changing to that temporary project, then passes its entry to both installation and executable checks. Package-manager-generated binary wrappers are tested by invocation and are distinct from the archive payload. Public error, getting-started, and integration references ship with the API/CLI documentation; the consumer check also verifies their relative document links. Development, release, and website source guides remain repository-only.

Qualification errors from the shared checker are `INVALID_NPM_TARBALL` (The npm tarball is invalid.), `PACKED_CONSUMER_SETUP_FAILED` (Unable to prepare the packed consumer.) and `PACKED_CONSUMER_CLEANUP_FAILED` (Unable to remove the packed consumer.).

`check:package` composes essential package tests with type, lint, and format checks outside `website/`; `check:package:full` uses complete package tests at that same boundary. Its formatter config inherits repository style while omitting website plugins and stylesheet inputs. Root `check` runs the package boundary, the website's essential production checks, and whole-workspace formatting; `check:full` retains the corresponding complete coverage. The public package and private website share a pnpm workspace/lockfile. The website declares jg-plans through workspace:\* and builds the root before reading its exports. `release:pack` builds, writes a local archive under ignored .release/, and verifies that exact retained archive through the installed consumer; it does not publish. Build and archive scripts bound child processes and forward shutdown signals. The publication workflow qualifies essential package guarantees on Node 24.15.0 and 24.22.1 across Linux, macOS, and Windows. The independent Pages workflow runs essential website checks once on Linux at 24.22.1. Full browser checks run locally on request.

The installed executable performs create → inspect → update → write → check → remove → create-milestones against its real bin shim, and the shipped examples/library.mjs is run from the installed archive. Creation failures exercise actual prefix writes and cleanup; conflict tests control only the external write boundary before invoking the real atomic comparison. Byte-preservation expectations are independent literal buffers, not parser-generated expected output.

Run changed integration tests three consecutive times without retries: `pnpm test:integration --repeats=2 --retry=0`. Reuse existing successful checks when their inputs are unchanged. Native symlink rejection is tested on POSIX; nonregular-file failures are tested on every host.

## Ownership

- protocol/ owns the normative versioned format.
- examples/ owns invented public documents and independently described expected observations.
- The root package owns the reference TypeScript library and thin executable as they are implemented.
- src/ owns protocol schemas, document parsing, selected-file observations, and the CLI. Tests are co-located with those implementations.
- api/, cli/, and errors/ own public references. scripts/package/ owns build, archive, and installed-consumer checks.
- website/ owns the private Astro/Tailwind website as it is implemented, rendering canonical sources rather than copying them.
- docs/ holds concise durable guides; API and error references belong outside docs/ in their owning directories.

Use the approved exact dependency baselines and JG Packages. Read the actual resolved package's API.md/RECIPES.md before using an export. Add each tool or dependency with the boundary that needs it, maintain one pnpm lockfile, and approve only necessary dependency build scripts.

## Conformance and preservation

Start from the independently specified observations in examples/README.md. Add synthetic parser/encoding/edit fixtures alongside owning implementation tests, never by copying private plans. Do not auto-format byte-sensitive inputs or compute expected results from the parser being tested.

Test public built exports and the installed executable. Keep known-field diagnostics separate from tolerant source observations and verify every byte outside targeted edit spans. Filesystem mutations share canonical local document locks; detected conflicts are failures, never an instruction to retry over newer user content.

## Delivery prerequisites

GitHub Pages uses Actions for jg-plans.jesusgraterol.dev. Recheck repository access, Actions permissions, branch policies, domain/certificate readiness, and HTTPS enforcement before delivery.

Release only the qualified main archive through the configured Check workflow. Verify registry contents and provenance independently of website delivery; a successful build alone establishes neither publication nor deployment. The [release runbook](releasing.md) owns these checks and recovery. Its original 0.1.0/0.1.1 owner bootstrap is explicitly historical and is not repeated for later releases. Any manual account setup or recovery uses an isolated temporary npm login without changing another account's configuration.

## Repository map

| Area                                                                                     | Ownership                                                                                                                              |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| protocol/                                                                                | Normative versioned specification and version index.                                                                                   |
| examples/                                                                                | Invented public documents and independently described expected observations.                                                           |
| [docs/delivery.md](https://github.com/jesusgraterol/jg-plans/blob/main/docs/delivery.md) | Ordered delivery stops, operators, linked checks and evidence.                                                                         |
| docs/                                                                                    | Concise durable concepts and operating guides; API and HTTP/error references stay outside docs/.                                       |
| Root package                                                                             | Public reference library and thin CLI.                                                                                                 |
| src/                                                                                     | Protocol schemas, tolerant parsers, selected-directory reads, targeted metadata/marker edits, and CLI.                                 |
| api/, cli/, errors/                                                                      | Canonical public API, automation, and error references.                                                                                |
| scripts/package/                                                                         | Build, local archive creation, and isolated installed-consumer verification.                                                           |
| scripts/release/, .github/workflows/                                                     | Source/checksum receipts, registry/provenance verification, and qualified delivery.                                                    |
| website/                                                                                 | Private Astro/Tailwind workspace for canonical docs, complete API examples, checked sharing assets, and verified release presentation. |
| .agents/skills/jg-plans-maintenance/                                                     | Shared project maintenance skill; Claude discovers the same source through its repository symlink.                                     |

## Document and consumer boundaries

Users own their documents and can edit or delete them. No history store, metadata field, CLI, or website is required to read Markdown. Optional conformance checks do not authorize execution or become a prerequisite to inspection.

Plans declare required repository delivery targets, their priority, the repositories they change, and the error codes they add, as explicit string/number lists. `jg-plans overlaps` compares String(code) and reports shared codes in active plans. Parsed results also expose a name derived from the plan ID. Approvals, allocation services, locks and reconciliation stay with applications, and each consumer integrates independently.

## Quick verification

Use Node.js 24.15.0 or newer and pnpm 12.14.0.

```sh
pnpm install --frozen-lockfile
pnpm format:check
pnpm check:package
pnpm check
```

The [development guide](https://github.com/jesusgraterol/jg-plans/blob/main/docs/development.md) owns checks and package/site boundaries. Root tests build first, exercise public compiled exports, and install the actual tarball in an isolated consumer. Website tests verify production output in both themes and narrow layouts.

The [runnable library example](../examples/library.mjs) creates, inspects, updates, and checks documents in an owned temporary directory. Guarded mutations and pure preparation preserve unaffected bytes and share local document locks; unsupported edits fail without rewriting it. The [API](../api/README.md) describes the exact preservation and concurrency limits.
