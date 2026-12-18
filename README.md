<p align="center"><img src="docs/cover.svg" alt="Repository Readiness Agent project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# Repository Readiness Agent

**What would a fresh clone tell a reviewer?** Check for the basic signals of an approachable repository: a readable setup section, test files, CI configuration and a license.

> **At a glance:** Engineering workflow · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

### Windows: run the browser app

1. Install Node.js 22 or later and open a new PowerShell window. Check it with `node --version`.
2. In GitHub, choose **Code → Download ZIP**, extract the archive, and open the folder that contains `package.json`.
3. Double-click `START-WINDOWS.cmd`, or run `npm.cmd start` from PowerShell in that folder. The server prints its local address.
4. Open **http://127.0.0.1:3095**, click **Load sample**, then **Run workflow**. Use **Export JSON** to save the report.
5. Press **Ctrl+C** in the terminal to stop the server. No `npm install` or AI model is needed for a standard report.

> **По-русски:** распакуйте ZIP, откройте папку с `package.json`, запустите `START-WINDOWS.cmd` и откройте `http://127.0.0.1:3095`. Для примера нажмите **Load sample → Run workflow**.

### macOS / Linux: run from a terminal

```bash
git clone https://github.com/Madi007234/repository-readiness-agent.git
cd repository-readiness-agent
npm start
```

Open the same local address above. You can also extract the ZIP instead of using Git.

### CLI: run without a browser

```bash
node src/cli.js examples/input.json
```

The command prints JSON. Copy `examples/input.json` under a new name and edit that copy to run with your own input. If you prefer npm, `npm run cli -- examples/input.json` is equivalent. Windows PowerShell also accepts `npm.cmd run cli -- examples/input.json`.

### Troubleshooting

| Symptom | What to do |
|:--|:--|
| `node` is not recognized | Install Node.js 22+, reopen the terminal, then run `node --version`. |
| PowerShell blocks `npm.ps1` | Use `npm.cmd start`, `START-WINDOWS.cmd`, or `node src/server.js`. No policy change is needed. |
| Port 3095 is already in use | Close the earlier process, or set `$env:PORT='3105'` and run `npm.cmd start` in PowerShell and open `http://127.0.0.1:3105`. On macOS/Linux use `PORT=3105 npm start`. |
| CLI cannot find the input | Run from the directory with `package.json`, or pass the full input path in quotes. |

## What the output looks like

The bundled example gives a concrete checklist with each item explicitly marked present or missing. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

### Prioritized review

- **Prioritized next steps** groups missing checks by P1 (onboarding or distribution) and P2 (verification). Suggested priorities are task labels, not severity or security ratings.
- **README quality signals** look for Markdown headings that lead readers to setup, examples, and tests, plus a recognized command in a fenced block. This is separate from the six inventory checks. An unavailable README produces no quality signals.
- In **Public GitHub repository**, enter a public `owner/repo`, click **Load file inventory**, and then run the report. For a local folder, use `node src/cli.js inspect-repo "C:\path\to\checkout"` (PowerShell) or `node src/cli.js inspect-repo ./checkout`.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings. Verify suggestions before relying on them.

**Local inventory.** Run `npm run cli -- inspect-repo path/to/checkout`. The inventory excludes Git metadata, environment files, dependencies and symlinks. Public GitHub import is read-only.

## Boundaries and data

Only public GitHub repositories can be imported. This checks metadata and documentation only. It does not run repository code, scan for vulnerabilities, or certify a project. The Node server listens only on loopback. Reports are not automatically uploaded. Labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses, so no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/readiness.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
