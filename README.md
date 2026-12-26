# Jokalala CLI Scan

Run [jokalala-cli](https://www.npmjs.com/package/jokalala-cli) in GitHub Actions to find security vulnerabilities in your source code. The action produces a SARIF report and fails the workflow when findings meet or exceed the configured severity.

By default, the scan runs locally with the Rust backend and does not require an API key.

## Usage

Create `.github/workflows/security.yml`:

```yaml
name: Security scan

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  jokalala:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: jkalala/jokalala-action@v1
        with:
          files: '.'
          fail-on: high
```

## Upload to GitHub Code Scanning

Add `security-events: write` to the workflow permissions:

```yaml
permissions:
  contents: read
  security-events: write
```

Then enable the upload:

```yaml
- uses: jkalala/jokalala-action@v1
  with:
    upload-sarif: 'true'
```

Uploads are skipped with a warning for pull requests from forks, which receive a read-only token.

## Cloud analysis

```yaml
- uses: jkalala/jokalala-action@v1
  with:
    backend: cloud
    api-key: ${{ secrets.JOKALALA_API_KEY }}
```

## Scanner policy

The action fetches the base branch automatically for pull requests and reads scanner configuration and suppressions from that revision. On the default branch, push, schedule, and manual workflow runs use the checked-out configuration. Other branches use the default branch's configuration. You can override this behavior with `diff-base` or `allow-worktree-policy`.

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `files` | `.` | Paths or globs separated by spaces. For paths containing spaces, provide one path per line. |
| `fail-on` | `high` | Minimum severity that fails the workflow: `low`, `medium`, `high`, or `critical`. |
| `backend` | `rust` | `rust` for local analysis or `cloud` for cloud analysis. |
| `offline` | `false` | Run locally without sending scan data over the network. Installing the CLI still requires network access. |
| `no-llm` | Depends on backend | Disable LLM analysis. Defaults to `true` for `rust` and `false` for `cloud`. |
| `sca` | `false` | Enable dependency auditing through OSV. |
| `api-key` | Empty | Jokalala cloud API key. Use a repository secret. |
| `api-url` | `https://jokalala.com` | Cloud API base URL. |
| `cli-version` | `0.4.2` | Exact npm version of `jokalala-cli`, or `latest`. |
| `diff-base` | Automatic | Trusted Git revision from which to read scanner policy. |
| `allow-worktree-policy` | `false` | Read scanner policy from the current working tree. Enable only for trusted code. |
| `allow-empty` | `false` | Succeed when no supported source files are found. |
| `sarif-file` | `jokalala-results.sarif` | Report path, relative to `working-directory`. |
| `upload-sarif` | `false` | Upload the report to GitHub Code Scanning. |
| `upload-artifact` | `true` | Save the report as a workflow artifact. Reports may contain excerpts of source code. |
| `working-directory` | `.` | Directory in which to run the scan. |

## Outputs

| Output | Description |
| --- | --- |
| `sarif-file` | Absolute path to the SARIF report. |
| `exit-code` | Exit code of the scan: `0` for success, `1` for blocking findings, and other nonzero values for errors. |

## License

[MIT](LICENSE)
