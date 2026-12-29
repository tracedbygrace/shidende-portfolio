# Deogratias Shidende — professional portfolio

A static, responsive professional portfolio focused on software engineering and data systems. The first implemented project is [Smart Manufacturing Data Platform](https://github.com/tracedbygrace/smart-manufacturing-data-platform).

The preview uses a deterministic synthetic fixture generated from the platform's Python simulator (20 devices, seed 42, per-station defect probability 0.08). It reproduces the CI batch's event metrics, not its runtime timestamps. No backend, passwords, real factory data, or connected Grafana instance are published.

## Run locally

Open index.html in a browser, or start a static server:

```powershell
py -3 -m http.server 8080
```

Open http://localhost:8080. The selector and charts use only the local bundled fixture.

## Publish with GitHub Pages

In this repository's Settings → Pages, choose Deploy from a branch, main, / (root), Save. The expected site URL is https://tracedbygrace.github.io/shidende-portfolio/ (verify once deployed). No custom domain or migration of the old academic website is configured.

## Evidence

- [Successful hosted acceptance run](https://github.com/tracedbygrace/smart-manufacturing-data-platform/actions/runs/52636591352)
- [Archived acceptance report](https://github.com/tracedbygrace/smart-manufacturing-data-platform/blob/main/docs/evidence/ci-run-52636591352-acceptance.json)
- [Demo capture guide](https://github.com/tracedbygrace/smart-manufacturing-data-platform/blob/main/docs/demo-guide.md)

Actual application screenshots and a recorded demonstration must be captured and reviewed on the owner's working system before inclusion. No placeholder screenshots are presented as actual screenshots.
