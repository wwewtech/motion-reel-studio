# Security Policy

<p align="center"><strong>English</strong> · <a href="SECURITY.md">Русский</a></p>

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.2.x   | ✅        |
| 1.1.x   | ❌        |
| 1.0.x   | ❌        |

## What counts as a vulnerability

- XSS through user input (catalogue search, URL parameters).
- Escaping the sandbox when rendering SVG from external sources.
- Leaking local browser data.
- A DoS that takes down the player or renderer.

## How to report

Do not open a public issue. Use GitHub's private channel:
[Security → Report a vulnerability](https://github.com/wwewtech/motion-reel-studio/security/advisories/new).
If it is unavailable, write to `security@users.noreply.github.com`. Describe:

- what is vulnerable,
- reproduction steps,
- the version (commit hash) and environment,
- the impact assessment.

We answer within 72 hours. The fix lands within 14 days, followed by a patch
release and a published advisory.

## What we do NOT treat as a vulnerability

- Missing HTTPS on the local dev server.
- Behaviour that requires physical access to the developer machine.
- Vulnerabilities in third-party dependencies without a working exploit — report
  those through `npm audit`, not an issue.
