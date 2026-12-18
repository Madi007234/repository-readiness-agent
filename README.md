<p align="center"><img src="docs/cover.svg" alt="Repository Readiness Agent project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# Repository Readiness Agent

**What would a fresh clone tell a reviewer?** Check for the basic signals of an approachable repository: a readable setup section, test files, CI configuration and a license.

> **At a glance:** Engineering workflow · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

Use **Code → Download ZIP** and extract the project, or clone it:

```bash
git clone https://github.com/Madi007234/repository-readiness-agent.git
cd repository-readiness-agent
npm start
```

Open **http://127.0.0.1:3095**, choose **Load sample**, and select **Run workflow**. On Windows, you can also double-click `START-WINDOWS.cmd`. No `npm install` is required.

Paste a file inventory or load a public GitHub repository. The CLI can inventory a local folder.

```bash
npm run cli -- examples/input.json
```

## What the output looks like

The bundled example gives a concrete checklist with each item explicitly marked present or missing. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings; verify suggestions before relying on them.

**Local inventory.** Run `npm run cli -- inspect-repo path/to/checkout`. The inventory excludes Git metadata, environment files, dependencies and symlinks. Public GitHub import is read-only.

## Boundaries and data

Only public GitHub repositories can be imported. This checks metadata and documentation only. It does not run repository code, scan for vulnerabilities, or certify a project. The Node server listens only on loopback. Reports are not automatically uploaded; labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses; no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/readiness.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
