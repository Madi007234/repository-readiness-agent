# Repository Readiness Agent

Before you share a repository, check whether someone else can set it up and test it. Paste a file list and README, load a public GitHub repository, or point the CLI at a local folder. You get a short list of what to fix first. The tool never runs code from the repository it checks.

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

## Example report

The sample has setup instructions, tests and CI, but no license. The report puts the license at the top of the action list. See the [sample report](docs/example-report.md), [input](examples/input.json) and [JSON output](examples/report.json). Use **Export JSON** to save your own result.

### Prioritized review

- **Prioritized next steps** groups missing checks by P1 (onboarding or distribution) and P2 (verification). Suggested priorities are task labels, not severity or security ratings.
- **README quality signals** look for Markdown headings that lead readers to setup, examples, and tests, plus a recognized command in a fenced block. This is separate from the six inventory checks. An unavailable README produces no quality signals.
- In **Public GitHub repository**, enter a public `owner/repo`, click **Load file inventory**, and then run the report. For a local folder, use `node src/cli.js inspect-repo "C:\path\to\checkout"` (PowerShell) or `node src/cli.js inspect-repo ./checkout`.

## Optional local AI explanation

The report works without an AI model. If Ollama is already running on your computer, set `ATLAS_OLLAMA_MODEL` to the name of an installed model and restart the app. Run a report, then click **Explain with local Ollama**. Check the explanation against the report before using it.

**Local inventory.** Run `npm run cli -- inspect-repo path/to/checkout`. The inventory excludes Git metadata, environment files, dependencies and symlinks. Public GitHub import is read-only.

## Boundaries and data

Only public GitHub repositories can be imported. This checks metadata and documentation only. It does not run repository code, scan for vulnerabilities, or certify a project. The Node server listens only on loopback. Reports are not automatically uploaded. Labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Run just the regression tests to check priority ordering, README headings, and the local CLI and API.

```bash
node --test tests/regression.test.js
```

The tests check the sample output, invalid input, the CLI and the local server. They use simulated provider responses, so they do not need API credentials. GitHub Actions runs them on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/readiness.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
