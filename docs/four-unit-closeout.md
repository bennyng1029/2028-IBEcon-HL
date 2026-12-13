# Four-unit Economics Lab closeout

## Scope and design

Economics Lab has 31 lessons. Units 3 and 4 add 17 lessons, 47 opening or supplementary visual figures, and 145 tracked teaching objectives. The figures include 40 labelled plots or process diagrams and seven comparison and data tables. All four languages have lesson explanations, captions, worked examples and quiz feedback. English economic terminology and English written challenges remain available throughout.

All units now lead with a visual. Students can expand explanations, worked steps and supplementary diagrams. The course preserves the 40 guided studios and 67 scenarios in Units 1 and 2 and adds four localized comparison tables to those units. The existing renderer, lesson schema and locale overlay format support the new assets. Classic scripts continue to run from a local file and from an HTTP subpath.

## Syllabus evidence

The [full-guide ledger](four-unit-guide-ledger.md) links the 78 macroeconomics objectives and 67 global economy objectives to the teaching evidence, scope and printed pages in the October 2022 guide. The [Unit 3 evidence](unit-3-evidence.md) and [Unit 4 evidence](unit-4-evidence.md) record content checks, source provenance and reuse decisions. Unit 4 includes real-country comparisons for under-five mortality and urban electricity access, with the limits of each measure stated.

The existing Units 1 and 2 inventory retains its 12 summarized objectives. Source and structural checks covered all four locale payloads. Native-speaker editorial review and independent assistive-technology review remain outstanding.

## Verification and review

- Fresh syntax checks passed for eight JavaScript assets and both changed test scripts. All three Node suites passed, including 17 content tests and exact reconciliation of the guide ledger. Whitespace checks passed.
- The final headless Chrome run checked 124 localized lesson openings and 68 new-unit galleries at mobile width. It verified native disclosure, ordinary navigation from a scrolled page, two new visual deep links, and the single-panel fiscal lead with its four-panel gallery.
- The same run passed 536 guided diagram scenarios, 320 legacy mobile studio views, 48 calculator cases, and 248 quiz cases across file and HTTP launch. It verified progress and storage-failure behavior, reported zero runtime errors and found no page-wide mobile overflow or external runtime requests.
- The final coverage-specific browser retry passed 320 legacy mappings and 320 navigations, with keyboard activation, reload, language change and malformed-link checks.
- Cycle A identified missing common-scope explanations of trade expenditure and receipts and exchange-rate effects on the current account. It also requested explicit redistribution instruments and a second measured SDG comparison. All four changes passed independent recheck.
- Cycle B approved module assembly, geometry and locale contracts and legacy route behavior. Its recheck confirmed the compact fiscal opening and the use of the existing figure schema for the added data table.
- Browser checks exposed a file URL tied to the old checkout and ordinary lesson navigation that could retain the previous scroll position. The harness now resolves the current checkout and the site resets the scroll for regular navigation while preserving focused visual and studio links.

## Repository graph

`graphify update .` passed and refreshed the code graph, report and HTML visualization. The graph contains 102 nodes and 196 edges in 16 communities.

## Syllabus and translation release recheck

The syllabus recheck verified all 31 topics and the four wholly HL-only classifications against the full guide. Two translated HL figures in 2.11 teach a payoff matrix and the monopoly AR > MC condition. See [release source checks](research/source-validation.md#release-recheck).

All 31 written challenges have Japanese, Korean and Hong Kong Traditional Chinese versions. The site keeps the English prompts, model answers and rubrics available as disclosures. The release corrects the Hong Kong Chinese correlation and causation passage and clarifies the terminology for imports and trade quantities in two worked activities.

Release syntax and all three Node suites passed. Independent review verified the integrated translations and sampled the economic reasoning. Chrome checked all 124 localized lesson openings and 68 galleries, including the localized question, English question text and four visual deep links. Graphify refreshed the code graph to 106 nodes and 201 edges in 19 communities.
