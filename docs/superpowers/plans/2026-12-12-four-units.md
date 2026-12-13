# Four Units Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development. Use the approved design in [Visual-first Economics Lab](../../four-unit-design.md).

## Locked decisions

31 lesson routes using current syllabus IDs. Preserve existing lesson objects, quiz feedback, written challenges, progress keys and guided studio routes. Extend the fixed coverage checklist for Units 3–4. Add four-language instructional content for both units. Use reusable chart geometry, labelled visual comparisons or process steps. Keep English economic terms and English written challenges as in the existing site. Static classic scripts and no new dependencies.

## Work

- [x] Audit the October 2022 guide against the 17 new topics, recording scope and required diagrams and quantitative skills with page references. Use the [full guide mirror](https://studylib.net/doc/27163098/economics-guide) and [official topic map](https://www.ibo.org/globalassets/new-structure/programmes/dp/pdfs/hl-economics-en.pdf). Write original explanations and exercises.
- [x] Author Unit 3 and Unit 4 as independent content modules with English lesson objects, locale overlays, per-lesson opening visuals, and checklist fragments. Use existing lesson and overlay schemas. Each objective must reference concrete teaching or practice evidence, and every lesson must have a worked example, a diagnostic quiz and an original written challenge.
- [x] Build the visual-first shell in app.js, ui.js and site.css. Reuse model and guided diagram rendering for Units 1–2 where appropriate. Add shared rendering for data charts, model diagrams and comparisons where the existing implementations cannot represent them. Render a teaching visual before detailed lesson prose. Use disclosures for detailed explanation. Keep diagram deep links, answer feedback and completed status functional. Preserve honest coverage labels.
- [x] Wire content and locale overlays through index.html and existing Node content entry points. Extend the checklist and tests, and refresh README and source evidence. Keep frozen prior-unit diagram tests scoped to prior units when their assertions encode the old release count.
- [x] In a fresh context run node --check on all changed scripts and node --test tests/*.test.js. Verify 31 ordered routes, one opening visual per lesson in all four languages, lesson/coverage parity and concrete evidence for required diagrams and calculations. Verify first-load visual order, diagram routes, keyboard disclosures, mobile overflow and file/subpath navigation through browser checks when available.
- [x] Run fresh independent code-quality and architecture reviews. Resolve blockers, update graphify and record verification and coverage limitations in closeout.

## Review focus

Check mixed common/HL lessons and shared Paper 2 treatment. Check geometry and numbers against economic claims. Check locale fallback and English terminology retention. Check compact and keyboard-accessible visuals. Check preservation of guided-studio locations and progress across old and new routes.

## Integration contract

Each new unit exports its own `{lessons, translations, visuals, checklist}` object from `assets/js/unit-3.js` or `assets/js/unit-4.js`, via `globalThis.ECON_UNIT_3` or `ECON_UNIT_4` and CommonJS. Load the unit scripts first in index.html and require them lazily in the four existing content entry files under CommonJS. English content concatenates lesson arrays; locale content merges overlay maps keyed by locale and lesson ID. The integrator merges checklist fragments into the checked-in JSON and tests equality. Unit authors own their unit module and its evidence document. Renderer author owns app.js, ui.js and CSS. The coordinator owns index, entry points, tests, checklist and docs.

The canonical visual map is keyed by lesson ID, and each value is an array whose first entry is the opening visual. Each figure has a stable local `id`, `scope` (common or hl), `copy` (locale keyed objects with `title`, `caption` and `labels`), and exactly one of `rows` or `panels`. A rows figure has localized label keys in `rows` (array of arrays, first row is table headers). A panels figure supplies existing guided geometry panel objects from the svgGraph branch, with every geometry element `layer: 'base'` and localized labels for every panel, axis and element key. Use numeric data directly in geometry, outside locale overlays. Support complete plot previews of legacy guided scenarios when there is no existing calculator. Use a localized worked-example sequence only for legacy lessons with neither calculator nor studio. Keep each new guide-required plot present as a complete chart, even when a non-plot is the lead. Visual introduction captions explain economic mechanisms, with complete accessible labels.

Coverage entries for new static visuals use `visual:<id>`, rendered as links via `#lesson/<lesson-id>/visual/<visual-id>`; each target receives focus and opens required ancestor disclosures. Use concrete `section:<id>` evidence for prose and calculations with shown working. Author one ID per separately specified guide requirement, including all common and HL diagram and quantitative objectives. Keep legacy coverage and route behavior. Browser tests use stable calculator selectors, 31 map cards, and legacy-only frozen scenario/lesson fingerprints.

## Objective and visual acceptance

Freeze [the independent full-guide ledger](../../four-unit-guide-ledger.md) before authoring Units 3–4. For each separately specified objective, record stable ID, printed page, scope, skill type and exact planned evidence address. Compare delivered content and checklist directly against that ledger. Inspect the geometry, labels and economic relationships for each prescribed diagram and verify intermediate working for each prescribed quantitative skill. If the ledger is incomplete, continue source auditing before marking syllabus coverage complete.

Every lesson has a complete localized lead visual before detailed prose, with detailed explanation collapsed by default and concise visible copy. No unintended locale fallbacks in titles, captions, labels, body or quizzes. Check all 124 lesson/locale combinations in the smoke harness for a visible lead, compact mobile viewport and collapsed detail, with representative native keyboard, calculator and deep-link checks. Run `node tests/browser-check.js --smoke` against the README's CDP and HTTP setup and then the full harness when available. Preserve explicit legacy assertions for all 40 studios, 67 scenarios and 113 tracked objectives.
