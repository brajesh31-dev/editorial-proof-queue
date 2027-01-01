# Tests

Independent edge-list invariant exhaustively checks 4^6=4096 states and 49,152 proposed adjacent transitions, acceptance, immutability, blocker and lane counts on valid graphs, exact witness and boundaries. Eight hosted Chromium journeys inspect actual task parent lanes, stage headings, rejected transitions, keyboard/touch, undo/reset, synchronized archive and local GET-only, strict overflow. 

## Verified evidence — 2027-01-01 UTC

Tested source: `d9932747e2d8f57d29b4bf828f6fe276bced09b6`.

| Gate | Observed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/editorial-proof-queue/actions/runs/53186348612) | Passed; verify job 164701392203, deploy job 164701582594 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × both motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/editorial-proof-queue/actions/runs/53186348678) | JavaScript/TypeScript and Actions analyses passed and uploaded |
| Additional independent graph oracle | 4,096 configured states, 49,152 adjacent proposals, 155,648 assertions; 28 valid assignments and 72 accepted adjacent proposals |

The supplementary oracle used a separately specified transitive predecessor relation for validity and direct predecessors for the queued-blocker receipt, compared all bounded states and proposed transitions, and tested immutable rejection. This illustrates only the fixed fictional graph, not a real workflow or access-control system.

## Actual deployed browser journey

The public board initially contained six actual queued slips and five blockers. Advancing Illustration was rejected with art needs brief and no lane change. Advancing Brief three times placed it in Complete and reduced the blocker count to three. Advancing Illustration placed one actual slip in Working; rewinding Brief was rejected without modifying the board. Undo restored five queued and one complete; Reset restored six queued. A second full native interaction traversal of all eighteen adjacent valid advances moved six slips into Complete with zero blockers. The pale blue and ochre board was inspected directly. No application-origin console errors or root horizontal overflow occurred.

GitHub showed zero open dependency vulnerability, malware, code scanning and secret scanning alerts; main only, zero open pull requests/issues. These are observed counts, not security certification.

## Reproduction

Run `npm test` for the fixed model. Install the pinned development-only browser test runner as described in README, set `CHROMIUM_PATH`, then run `npm run test:browser`. It checks actual parent lane membership, visible receipts, named blocking witnesses, native keyboard and touch, state restoration, archive navigation and responsive document fit. It serves fictional fixture data locally and blocks all outside requests. No live projects or approvals are part of the fixtures.
