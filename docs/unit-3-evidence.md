# Unit 3 implementation evidence

The seven lessons in [unit-3.js](../assets/js/unit-3.js) map to the 78 Unit 3 objectives in the [full-guide ledger](four-unit-guide-ledger.md). The module includes 26 labelled figures, localized explanations, worked examples and diagnostic quizzes. Written challenges use English as an exam-language scaffold, with a hint in the selected language.

| Lesson | Opening visual | Selected evidence |
|---|---|---|
| 3.1 | Circular flow | Real and nominal GDP and GNI, per-person working, potential output and the business cycle |
| 3.2 | Aggregate demand shift | SRAS shocks, classical and Keynesian aggregate supply, recessionary and inflationary gaps |
| 3.3 | Production possibilities and growth | Quantity-weighted CPI, HL weighted price indices, labour-market and inflation plots, and HL Phillips curves |
| 3.4 | Lorenz curve | HL quintile construction, direct and indirect tax calculations, and poverty measurements |
| 3.5 | Monetary transmission | Real interest calculations, expansion and contraction, and HL money creation and money-market rates |
| 3.6 | Government spending closes a recessionary output gap | Four-panel fiscal comparison in the gallery, HL multipliers, crowding out and automatic stabilizers |
| 3.7 | Supply-side capacity | LRAS displacement and a competitive wage-floor change |

Ran `graphify query "guided geometry chart panel lesson content assembly" --budget 500` before authoring. The query located the existing guided geometry contract in models.js and the shared renderer in app.js. Unit 3 supplies original compatible geometry and reuses the shared rendering without adding a plotting dependency or a competing renderer.

The follow-up `graphify query "Unit 3 fiscal opening visual shared geometry renderer" --budget 400` located the same lesson rendering path. The single-panel fiscal opening reuses the existing expansionary figure geometry. The four-panel comparison remains addressable as `visual:fiscal`.

`node --check assets/js/unit-3.js` passed. A standalone Node check reconciled all 78 objective IDs, evidence addresses and scopes with the ledger. It also checked nonempty translated titles, captions, labels and lesson copy, plot bounds, and parity between classic script and CommonJS exports. Cross-site browser coverage is reported separately. Figures use illustrative data and stated model assumptions.
