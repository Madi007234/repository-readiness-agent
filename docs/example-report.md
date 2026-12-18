# Repository Readiness Agent: sample analysis

**Input:** [sample fixture](../examples/input.json) · **Raw result:** [JSON report](../examples/report.json)

## Repository readiness

| Metric | Result |
|:--|--:|
| Passed | 5 |
| Checks | 6 |
| Open actions | 1 |

## Findings

| Finding | Status | Detail |
|:--|:--|:--|
| README | `present` | Document purpose, installation and one reproducible example. |
| Dependency manifest | `present` | Record how dependencies are installed. |
| Test suite | `present` | Add tests for happy paths and failure cases. |
| CI workflow | `present` | Run tests automatically on changes. |
| Setup instructions | `present` | Explain how to run the project from a clean checkout. |
| License | `missing` | Choose a license before inviting others to reuse code. |

## What I would fix first

**P1 · distribution:** There is no license file in the sample. Choose a license before you ask others to reuse the project.

### README quality

| Hint | Result |
|:--|:--|
| Quick start heading | Present |
| Usage example heading | Present |
| Testing heading | Review: add a dedicated testing section |
| Command block | Present |

> These are static signals, not proof that the project builds or that its commands work. No repository code was executed.
