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

Independent edge-list invariant enumerates all4^6=4096 state assignments and all49,152 adjacent proposals, compares validity and accepted graph, verifies immutability and counts/blockers; direct witness and invalid-boundary fixtures. Eight hosted Chromium journeys verify actual grouped DOM slips, exact receipts, rejected transitions, native keyboard/touch, Undo/Reset, archive readiness, local GET-only and responsive overflow. The actual [Pages workflow 53186348612](https://github.com/brajesh31-dev/editorial-proof-queue/actions/runs/53186348612) passed both model suites and eight browser journeys at source commit `d9932747e2d8f57d29b4bf828f6fe276bced09b6`. [CodeQL](https://github.com/brajesh31-dev/editorial-proof-queue/actions/runs/53186348678) analyzed JavaScript/TypeScript and Actions successfully. See [verification evidence](docs/TESTING.md).

## Scope

Entirely invented six-task rehearsal. No live approvals, real projects, records, schedules, bookings, external submissions, messages, persistence or analytics. Original vector illustrations and source. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Visit the proof board

[Open the live rehearsal board](https://brajesh31-dev.github.io/editorial-proof-queue/bench.html) or browse the [original illustrated scenarios](https://brajesh31-dev.github.io/editorial-proof-queue/work.html).

The editorial sheet uses a pale blue backdrop, an oversized print masthead, ochre action toolbar and four separate native stage groups. Each slip has an identifier, a descriptive label, its named prerequisites and a native selection button. There is no simulated drag interaction or external project integration: the task really changes stage only when the model authorizes that fictional transition.

1. Fresh starts with six queued tasks, zero complete and five blocked. Choose Illustration and Advance. The move is rejected with the named reason `Blocked: art needs brief`. All six queued slips remain where they were.
2. Choose Brief and advance it from Queued through Working and Review into Complete. There is now one complete task, five queued, and three blocked. Illustration and Caption can proceed.
3. Choose Illustration and advance once. Its actual slip becomes a child of Working. Try to rewind the completed Brief: the board rejects that move because Illustration is active and requires Brief to remain Complete.
4. Undo restores the preceding valid arrangement. Reset rehearsal returns all six slips to Queued. This demonstrates rejection immutability: rejected proposals do not create an undo step or a hidden state change.
5. Traverse the fictional prerequisites in order (Brief, Illustration, Caption, Layout, Color proof, Archive plate), advancing each through three adjacent stages. The board reaches six complete tasks, zero blocked, and an actual Complete lane with all six slips.

## Workflow design boundaries

The four stages are an illustrative finite-state model, not a permission system. Every task beyond Queued requires all direct predecessors at Complete, including when a predecessor is proposed to rewind. Because the fixed graph is acyclic, the constraint also maintains prerequisite consistency across its chain. Each proposed adjacent transition is validated against the whole resulting graph; the rejection witness names blocked task and prerequisite. No arbitrary project records, approvals, workflow contacts, scheduling, account identity, external automation or persistent data are involved.

The board gives separate textual labels and stage counts rather than relying on color alone. Native buttons and selects make the fictional rehearsal usable with a keyboard; the stage layout changes responsively. All project art and task descriptions are original and fictional.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Fixed fictional tasks, stage invariant, adjacent transition and blocker receipts |
| `site/app.mjs` | Actual stage group rendering, selection, Undo and Reset |
| `site/bench.html` | Native workflow controls, status receipt and four lanes |
| `site/work.html` | Original illustrated scenario archive |
| `site/art/` | Seven original vector assets including the mark |
| `tests/model.test.mjs` | Exhaustive independent finite-state oracle |
| `tests/browser.cjs` | Actual lane membership, status and native input checks |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
