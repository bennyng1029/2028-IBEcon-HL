# Graph Report - 2028-IBEcon-HL  (2026-12-13)

## Corpus Check
- 15 files · ~253,397 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 106 nodes · 201 edges · 10 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1fb2ea3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 11|Community 11]]

## God Nodes (most connected - your core abstractions)
1. `t()` - 20 edges
2. `add()` - 19 edges
3. `lessonPage()` - 15 edges
4. `map()` - 12 edges
5. `render()` - 11 edges
6. `link()` - 8 edges
7. `shell()` - 7 edges
8. `home()` - 7 edges
9. `model()` - 7 edges
10. `lesson()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `addLesson()` --calls--> `get()`  [INFERRED]
  assets/js/unit-3.js → tests/models.test.js

## Communities (19 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.14
Nodes (8): curve(), guide(), line(), market(), point(), read(), rect(), region()

### Community 1 - "Community 1"
Cohesion: 0.28
Nodes (9): copyLesson(), currencyGraph(), limitationFor(), line(), panel(), point(), projections(), read() (+1 more)

### Community 2 - "Community 2"
Cohesion: 0.18
Nodes (4): addLesson(), demandChange(), gap(), get()

### Community 3 - "Community 3"
Cohesion: 0.36
Nodes (11): add(), button(), coverage(), glossary(), home(), lessonCard(), link(), node() (+3 more)

### Community 4 - "Community 4"
Cohesion: 0.33
Nodes (5): area(), item(), main(), ordinate(), regionArea()

### Community 5 - "Community 5"
Cohesion: 0.62
Nodes (7): guidedStudio(), label(), lessonPage(), model(), t(), workedExample(), writtenChallenge()

### Community 6 - "Community 6"
Cohesion: 0.43
Nodes (5): lessonVisual(), routeFocus(), routeTarget(), staticPlot(), svgGraph()

### Community 7 - "Community 7"
Cohesion: 0.62
Nodes (6): ev(), key(), nav(), send(), tabTo(), wait()

### Community 9 - "Community 9"
Cohesion: 0.67
Nodes (4): lesson(), map(), overlay(), unitName()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `get()` connect `Community 2` to `Community 4`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `t()` connect `Community 5` to `Community 3`, `Community 9`, `Community 11`, `Community 6`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._