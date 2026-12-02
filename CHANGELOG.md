# Changelog

## 0.7.0 — criterion retirement and milestone size

- Add optional cancelled and superseded criteria with free-text notes to provisional protocol 0.2. CLI schema 3 and active progress retain their existing fields.
- Reserve the `AC-NN (status):` qualifier and the final indented `**Note:**` marker on retired criteria. Older readers omit marked criteria, and milestone coverage names only active criteria.
- Add optional milestone sizes `XS`, `S`, `M`, `L`, and `XL`. The `**Size:**` marker is reserved throughout unfenced milestone content and placement is checked separately. Older readers treat the marker as prose.

## 0.6.3 — package qualification tooling

- Use the shared npm archive checker and isolated packed consumer for release verification. Protocol 0.2 and CLI schema 3 remain unchanged.

## 0.6.2 — documentation navigation

- Route the package overview to canonical development, protocol and integration documentation. Keep protocol 0.2 and CLI schema 3 unchanged.

## 0.6.1 — delivery documentation correction

- Clarify that delivered plans without milestones retain done criterion progress. Align the API fingerprint example with the six-key consumer profile. Runtime behavior and CLI schema 3 are unchanged.

## 0.6.0 — defined task delivery

- Breaking: required delivery metadata maps exactly the declared repositories to repository-defined stops. Creation requires an explicit mapping; guarded updates validate the complete repository/delivery pair.
- Add the plan-only delivered status. Done plans retain error-code claims; delivered plans release them. Criterion progress remains done after delivery.
- Breaking: every CLI envelope reports schemaVersion 3. Protocol 0.2 is amended in place as a provisional draft.
- Export delivery and plan-status schemas and types. Update examples and the six-key skill fingerprint profile without changing the generic fingerprint default.

## 0.5.2 — dependency and website maintenance

- Update jg-exception to 1.7.1, jg-process to 1.7.0, and jg-utilities to 1.8.0, preserving protocol 0.2, CLI schema 2, and the public library contracts.
- Refresh the website's JG dependencies and delegate inline page-transition opt-in and its reduced-motion opt-out to the shared DocumentHead. Retain the site-specific raw Markdown navigation handler.
- Correct current-implementation documentation and include the existing essential-testing commands and qualified testing-metadata comparison in this release.

## 0.5.1 — consumer-neutral documentation

- The documentation no longer names a particular consumer application: the integration guide describes any application that tracks plans across repositories, and the README, API reference, getting-started guide and protocol overview speak of consumers in general. The protocol's list of state readers never depend on drops `coordination.json`. Nothing else changed.

## 0.5.0 — Current contracts and complete examples

- Breaking: replace numeric error-code ranges with explicit `{ repository, registry, codes }` string/number lists. Export ErrorCodeSchema/IErrorCode and ErrorCodeDeclarationSchema/IErrorCodeDeclaration; remove ErrorCodeRangeSchema/IErrorCodeRange. Overlaps report one canonical String(code) and distinct directory/ID references per shared code; IOverlapPlanReference replaces IOverlapDeclaration. Numeric 100 and string "100" collide.
- Breaking: support only protocol 0.2, apply its rules to unversioned Markdown, and default creation to its marker. Unsupported declarations retain source/raw observations and receive diagnostics; unsupported creation inputs fail before filesystem mutation. Remove the 0.1 specification, page and registrations without compatibility routes.
- Add derived top-level plan name from timestamp_slug or a custom ID, without storing metadata or changing source/fingerprints. Keep project-owned metadata.name independent.
- Validate consumed observeCriteria fields so malformed input fails with JG_PLANS_INVALID_INPUT instead of a native TypeError.
- Show complete API JSON in lifecycle, gallery and API-overview panels; separately label mutation/check returns, consumer summaries, and path substitutions. Audit current local/site references, remove obsolete routes, and regenerate the protocol 0.2 sharing image with a source parity check. Pin both published install examples to the verified version and retain their exact CDN guards.
- Breaking: every CLI JSON envelope reports schemaVersion 2, including errors, help and version. Independent release receipt schemas stay 1. Refresh public examples and canonical references for the current contracts.

## 0.4.1 — protocol page example

- The protocol's repository identifier example names an HTTPS remote, `https://github.com/acme/app.git`, so the website's protocol page shows it as written instead of an obfuscated email address. Nothing else changed.

## 0.4.0 — Plan metadata and error-code overlaps

- Add optional `priority` (`low`, `medium`, `high`, or `hotfix`), `repositories` (unique `owner/name` identifiers), and `error_codes` (`{ repository, registry, first, last }` ranges) to protocol 0.2 plan metadata. A 0.2 plan reports INVALID_PRIORITY, INVALID_REPOSITORIES, or INVALID_ERROR_CODES at an invalid value, and valid values join `metadata`. 0.1 plans read and check exactly as before.
- `update` and `write` set, change, and remove the three fields, null removing one, and write lists as one YAML flow line while every other byte stays.
- Add `findErrorCodeOverlaps`, which groups the error code ranges that active 0.2 plans declare over each other, and the `overlaps --root <dir> [--root <dir> ...]` command, which reads the frontmatter of the plans in each root, at most 64 KiB of each and 1024 folders per call. It exits 1 for an overlap, 0 only for a complete read without one, and 2 for an incomplete one.
- `--root` repeats for `overlaps`; `create` still takes one. Export PRIORITY_VALUES, PrioritySchema, RepositoryIdSchema, ErrorCodeRangeSchema, and their types. The CLI reference states that `schemaVersion` changes whenever a command's input or output changes incompatibly; it stays 1.

## 0.3.0 — protocol 0.2 acceptance criteria

- Add protocol 0.2. A plan that declares `protocol: "0.2"` lists acceptance criteria as `AC-NN:` list items under any heading, milestones name the criteria they deliver in one `**Acceptance criteria:**` coverage line, and plan and milestone statuses use pending, in progress, or done.
- Add `observeCriteria`, which reports each valid criterion with its covering milestones and progress derived from their statuses. Parsed plans gain `protocol` and `criteria`, milestone entries gain `criteria` and `criteriaMarkers`, and inspection and CLI output gain a top-level `criteria` observation.
- Report protocol 0.2 findings in check and inspect: missing, invalid, duplicate, or empty criteria, other status values, malformed or misplaced coverage lines, unknown IDs, and criteria no milestone covers. Plans without the marker keep exactly the 0.1 findings.
- Ship hand-written criteria examples with machine-readable expected results, and export CriterionIdSchema, ProgressSchema, ProtocolVersionSchema, PROGRESS_VALUES, and PROTOCOL_VERSIONS. PROTOCOL_VERSION is now `0.2`; no runtime dependency changed.

## 0.2.0 — document observations and tooling

- Add pure edit preparation, expected-hash guards, explicit body/core-metadata and milestone-source writes, opt-in UUID assignment, and guarded milestone removal. Return digests and assigned IDs through the library and CLI.
- Coordinate every filesystem mutation through shared canonical local document locks; preserve explicit crash recovery and truthful uncertain outcomes after failed release.

- Add complete UTF-16 source ranges for unfenced level-two sections, document preambles, milestone headings, and recognized Overview tables without dropping shared or trailing requirements.
- Share optional frontmatter parsing between plans and milestones; expose exact milestone body and raw extension metadata without requiring plan metadata fields.
- Return exact-byte SHA-256 values for readable documents. Add pure `fingerprintPlan` and optional inspection/CLI structural fingerprints using explicit caller-selected metadata exclusions and strict deterministic JSON.
- Use `jg-crypto` and `jg-utilities` as direct runtime dependencies. Protocol 0.1 remains provisional; fingerprints and observations grant no execution authority.

## 0.1.2 — documentation and examples

- Complete the canonical documentation and consumer integration recipes alongside the visual example explorer, original-source downloads, and verified package availability presentation.
- Keep protocol 0.1 provisional and the reference library/CLI behavior unchanged.

## 0.1.1 — trusted publishing validation

- Prepare the first automated release after the manual 0.1.0 bootstrap, using the qualified archive and registry/provenance verification workflow.
- Keep protocol 0.1 and the reference API/CLI behavior from the initial preview.

## 0.1.0 — development preview

- Introduce provisional protocol 0.1 for Markdown plans with optional milestones, extensible metadata, and ordinary user edits/deletion.
- Add tolerant parsing, selected-directory inspection, and optional conformance checking with structured diagnostics.
- Add exclusive plan creation and conservative metadata/marker updates that preserve unrelated bytes; document caller serialization and unsupported edits.
- Ship the library declarations, four-command CLI, canonical public references, synthetic examples, and a runnable installed-consumer example.
- Qualify an exact archive across the supported Node/OS matrix, with checksum receipts, registry/content checks, OIDC publishing readiness, and an isolated owner bootstrap runbook.
- Establish the private documentation website workspace and shared project maintenance skill. Public release and live deployment remain unverified.
