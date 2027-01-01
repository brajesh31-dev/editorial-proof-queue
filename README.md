# Editorial Proof Queue

An original fictional editorial rehearsal board: six fixed proof slips, four stages and genuine dependency-gated stage transitions.

![Original four-lane editorial proof illustration](site/art/cover.svg)

## Interaction

Choose one proof slip. Advance or rewind one adjacent stage: Queued → Working → Review → Complete. A task can leave Queued only after all prerequisites are Complete. A completed prerequisite cannot rewind while any dependent remains active. Rejected moves leave the board unchanged and provide a named witness. Undo restores up to 36 previous valid states; Reset returns Fresh.

| Slip | Prerequisites |
| --- | --- |
| Brief | None |
| Illustration | Brief |
| Caption | Brief |
| Layout | Illustration, Caption |
| Color proof | Layout |
| Archive plate | Color proof |

## Model

```mermaid
flowchart LR
 A[Brief] --> B[Illustration]
 A --> C[Caption]
 B --> D[Layout]
 C --> D
 D --> E[Color proof]
 E --> F[Archive plate]
```

Stages are integers0–3. A graph is valid if every stage is bounded and every nonqueued task has all direct prerequisites complete. A proposed adjacent transition is accepted only if the resulting state also passes this invariant. The same rule handles advancing and rewind protection. Report groups actual tasks by stage and lists queued slips with unmet prerequisites. Four archive scenarios are independently specified valid states, not actual production or approval workflows.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent edge-list invariant enumerates all4^6=4096 state assignments and all49,152 adjacent proposals, compares validity and accepted graph, verifies immutability and counts/blockers; direct witness and invalid-boundary fixtures. Eight hosted Chromium journeys verify actual grouped DOM slips, exact receipts, rejected transitions, native keyboard/touch, Undo/Reset, archive readiness, local GET-only and responsive overflow. Hosted pending.

## Scope

Entirely invented six-task rehearsal. No live approvals, real projects, records, schedules, bookings, external submissions, messages, persistence or analytics. Original vector illustrations and source. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
