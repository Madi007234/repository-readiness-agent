# Repository Readiness Agent: sample analysis

**Input:** [sample fixture](../examples/input.json) · **Raw result:** [JSON report](../examples/report.json)

## Repository readiness

| Metric | Result |
|:--|--:|
| Passed | 5 |
| Checks | 6 |

## Findings

| Finding | Status | Detail |
|:--|:--|:--|
| README | `present` | Document purpose, installation and one reproducible example. |
| Dependency manifest | `present` | Record how dependencies are installed. |
| Test suite | `present` | Add tests for happy paths and failure cases. |
| CI workflow | `present` | Run tests automatically on changes. |
| Setup instructions | `present` | Explain how to run the project from a clean checkout. |
| License | `missing` | Choose a license before inviting others to reuse code. |

> Static inventory only. No commands from the repository were run. Confirm clean-environment behavior in CI.
