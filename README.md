# QuantWarden (QuantGuard)

```
  ██████╗  ██╗   ██╗  █████╗  ███╗   ██╗ ████████╗
 ██╔═══██╗ ██║   ██║ ██╔══██╗ ████╗  ██║ ╚══██╔══╝
 ██║   ██║ ██║   ██║ ███████║ ██╔██╗ ██║    ██║   
 ██║▄▄ ██║ ██║   ██║ ██╔══██║ ██║╚██╗██║    ██║   
 ╚██████╔╝ ╚██████╔╝ ██║  ██║ ██║ ╚████║    ██║   
  ╚══▀▀═╝   ╚═════╝  ╚═╝  ╚═╝ ╚═╝  ╚═══╝    ╚═╝   
 ██╗    ██╗  █████╗  ██████╗  ██████╗  ███████╗ ███╗   ██╗
 ██║    ██║ ██╔══██╗ ██╔══██╗ ██╔══██╗ ██╔════╝ ████╗  ██║
 ██║ █╗ ██║ ███████║ ██████╔╝ ██║  ██║ █████╗   ██╔██╗ ██║
 ██║███╗██║ ██╔══██║ ██╔══██╗ ██║  ██║ ██╔══╝   ██║╚██╗██║
 ╚███╔███╔╝ ██║  ██║ ██║  ██║ ██████╔╝ ███████╗ ██║ ╚████║
  ╚══╝╚══╝  ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═════╝  ╚══════╝ ╚═╝  ╚═══╝
```

<p align="center">
  <strong>The Sovereign Post-Quantum Cryptography (PQC) Security Platform & Perimeter Sentinel</strong><br>
  <em>Discover, audit, and immunize infrastructure against Harvest Now, Decrypt Later (HNDL) quantum attacks.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NIST-FIPS%20203%20%7C%20204%20%7C%20205-10b981?style=for-the-badge&logo=shield" alt="NIST FIPS 203/204/205">
  <img src="https://img.shields.io/badge/TLS%201.3-X25519MLKEM768%20(0x11EC)-0099ff?style=for-the-badge&logo=wireguard" alt="TLS 1.3 ML-KEM-768">
  <img src="https://img.shields.io/badge/CBOM-CycloneDX%201.6-8b5cf6?style=for-the-badge" alt="CycloneDX 1.6 CBOM">
  <img src="https://img.shields.io/badge/SARIF-OASIS%202.1.0-ec4899?style=for-the-badge" alt="SARIF 2.1.0">
  <img src="https://img.shields.io/badge/AI%20Layer-Google%20Gemini%203.8%20Flash-f59e0b?style=for-the-badge&logo=google" alt="Google Gemini AI">
  <img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=for-the-badge" alt="Apache 2.0">
</p>

---

## Table of Contents

- [Overview](#overview)
- [The Threat: Harvest Now, Decrypt Later (HNDL)](#the-threat-harvest-now-decrypt-later-hndl)
- [Key Features](#key-features)
  - [1. Interactive Vector Radial Topology Graph](#1-interactive-vector-radial-topology-graph)
  - [2. Wire-Level PQC TLS 1.3 Probe Engine](#2-wire-level-pqc-tls-13-probe-engine)
  - [3. Autonomous Codebase Remediation](#3-autonomous-codebase-remediation)
  - [4. CycloneDX 1.6 CBOM & SARIF 2.1.0](#4-cyclonedx-16-cbom--sarif-210)
  - [5. Sovereign AI Analysis (Gemini 3.8 Flash)](#5-sovereign-ai-analysis-gemini-38-flash)
  - [6. Cross-Engine Independent Verification](#6-cross-engine-independent-verification)
  - [7. CI/CD GitHub Action Quality Gate](#7-cicd-github-action-quality-gate)
  - [8. VS Code Extension](#8-vs-code-extension)
- [Repository Structure (Monorepo)](#repository-structure-monorepo)
- [Quick Start](#quick-start)
- [Environment & Configuration Parameters](#environment--configuration-parameters)
- [CLI Command & Parameter Reference](#cli-command--parameter-reference)
- [Web Dashboard Sentinel](#web-dashboard-sentinel)
- [Web API Reference](#web-api-reference)
- [Scoring & Probe Engine Parameters](#scoring--probe-engine-parameters)
- [Verified Live Scans](#verified-live-scans)
- [GitHub Actions Integration](#github-actions-integration)
- [VS Code Extension Parameters](#vs-code-extension-parameters)
- [Core Engine Config Files (`quantakrypto.config.json` & `hndl.yml`)](#core-engine-config-files-quantakryptoconfigjson--hndlyml)
- [Cryptographic Standards Reference](#cryptographic-standards-reference)
- [License](#license)

---

## Overview

**QuantWarden** (also distributed as **QuantGuard**) is an end-to-end Post-Quantum Cryptography (PQC) security platform. It provides automated perimeter scanning, wire-level TLS 1.3 hybrid handshake verification, codebase vulnerability discovery, Cryptography Bill of Materials (CBOM) generation, and automated code refactoring.

Built to operationalize **NIST FIPS 203 (ML-KEM)**, **FIPS 204 (ML-DSA)**, **FIPS 205 (SLH-DSA)**, and **NSA CNSA 2.0** mandates, QuantWarden enables security engineering teams to identify quantum attack vectors before adversaries decrypt captured traffic.

---

## The Threat: Harvest Now, Decrypt Later (HNDL)

Traditional encryption algorithms protecting global web traffic, APIs, authentication tokens, and databases depend on mathematical problems vulnerable to Shor's algorithm:

- **RSA (Rivest–Shamir–Adleman)**: Integer factorization
- **Diffie-Hellman / ECDHE**: Discrete logarithm problem over elliptic curves (P-256, P-384, X25519)

### The Asymmetric Threat Horizon
Adversaries and nation-states are executing **Harvest Now, Decrypt Later (HNDL)** campaigns—intercepting and storing petabytes of encrypted HTTPS, VPN, and database replication traffic today. When Cryptanalytically Relevant Quantum Computers (CRQCs) come online, this stored traffic will be decrypted retrospectively.

```
+-----------------------------------------------------------------------------------+
|                           HARVEST NOW, DECRYPT LATER (HNDL)                       |
+-----------------------------------------------------------------------------------+
|  TODAY (Classical Era)                |  FUTURE (Quantum Era - CRQC Arrival)      |
|                                       |                                           |
|  [ Client ] ----( TLS 1.2 / ECDHE )---> [ Server ]                                |
|        |                              |                                           |
|        v [ Adversary Intercepts ]     |                                           |
|  [ Encrypted Vault / Storage ] =====> |  [ Shor's Algorithm Applied ]             |
|                                       |       |                                   |
|                                       |       v                                   |
|                                       |  [ PLAINTEXT PASSWORDS, SESSIONS, PII ]   |
+-----------------------------------------------------------------------------------+
```

---

## Key Features

### 1. Interactive Vector Radial Topology Graph

The web dashboard provides a live vector map visualizing an organization's public attack surface:
- **Central Apex Hub**: Shows root domain TLS posture, overall quantum readiness score, and real-time radar sweep needle.
- **Perimeter Leaf Nodes**: Arrayed radially around the center, mapping every API route, web service, OAuth endpoint, and mail gateway.
- **High-Contrast Badges**: Every endpoint is marked with one of three states:
  - `[ ✓ PQC ]`: Immunized with post-quantum hybrid key encapsulation (`X25519MLKEM768`).
  - `[ ✕ CLASSICAL ]`: Classical ECDHE/RSA key exchange, vulnerable to HNDL capture.
  - `[ ○ NO TLS ]`: Host did not answer the TLS probe. Greyed out and excluded from scoring — an unreachable leaf is never counted as a finding.
- **Per-Leaf Probing**: Every discovered leaf is negotiated independently with its own ClientHello against that exact host. Subdomains commonly run different stacks (e.g. `raw.github.com` negotiates PQC while `api.github.com` stays classical under the same apex), so the engine never inherits or assumes a leaf's posture from the apex verdict.
- **Live Vector Packet Animation**: Dynamic SVG particles flowing along connecting lines representing real-time traffic risk.
- **Cryptographic Inspector Panel**: Click or hover any node to reveal cipher suites, certificate key lengths, signature families, and specific data assets at risk.

```
                         [ ✕ WRONG ]
                    /api/auth/sessions/current
                             o
                              \
          [ ✕ WRONG ]          \          [ ✕ WRONG ]
      https://.../book  o-------+-------o  /api/ai/chat/completion
                               / \
                              /   \
                             o     o
                        [ ✕ WRONG ] [ ✕ WRONG ]
                           /km         /hr
```

### 2. Wire-Level PQC TLS 1.3 Probe Engine

QuantWarden features an embedded wire-level TLS probe engine that negotiates native TLS 1.3 ClientHello handshakes advertising post-quantum key shares:
- **`X25519MLKEM768` (Codepoint `0x11EC`)**: NIST FIPS 203 compliant hybrid key exchange.
- **`SecP256r1MLKEM768` (Codepoint `0x11EB`)**: Elliptic curve hybrid fallback.
- Operates over pure TCP sockets in Node.js—**no customized OpenSSL forks or liboqs builds required**.

### 3. Autonomous Codebase Remediation

Scans source code repositories (JavaScript/TypeScript, Python, Go, Rust, Java, and Nginx configurations) to detect:
- Classical RSA key generation and encryption (`crypto.generateKeyPairSync('rsa')`)
- Deprecated curve Diffie-Hellman (`crypto.createECDH('secp256k1')`)
- Insecure TLS protocol configurations (`ssl_protocols TLSv1.2`)
- Weak signature algorithms (`crypto.createSign('RSA-SHA256')`)

QuantWarden generates unified diffs and can autonomously patch files to NIST FIPS 203/204 compliant equivalents with `--apply`.

### 4. CycloneDX 1.6 CBOM & SARIF 2.1.0

- **CBOM (Cryptographic Bill of Materials)**: Emits CycloneDX 1.6 standard JSON detailing all cryptographic assets, key sizes, algorithms, and post-quantum migration targets.
- **SARIF 2.1.0**: Emits OASIS Static Analysis Results Interchange Format for native GitHub Code Scanning Security Tab ingestion.

### 5. Sovereign AI Analysis (Gemini 3.8 Flash)

Powered by Google Gemini 3.8 Flash, QuantWarden performs automated cryptographic threat modeling:
- Identifies business-critical attack vectors (e.g., session token harvesting, passenger manifests).
- Generates tailored migration directives for Nginx, Envoy, Cloudflare, AWS ALB, and Caddy.

### 6. Cross-Engine Independent Verification

A single probe engine can have blind spots, so QuantWarden ships a second, **deliberately independent verification lane** and reconciles the two:

- **Lane 1 (main probe)**: raw TLS 1.3 ClientHello offering `X25519MLKEM768`; verdict from HelloRetryRequest / ServerHello classification.
- **Lane 2 (independent)**: a separately written implementation — PQ-first ClientHello, its own handshake-message walker, and explicit 0x11EC selection detection.
- **Reconciliation**: both lanes run against the apex and up to three leaves. The compare endpoint reports `full`, `partial`, `mixed`, or `independent-lane-flagged` agreement per host, with the evidence each lane observed. Disagreements are surfaced, never silently averaged away.

The dashboard exposes this via the **Independent Verify** button and `GET /api/compare?domain=…`.

Corroboration with established open-source tooling (manual lanes — their free APIs do not yet flag PQC-hybrid support):

```bash
# testssl.sh — protocol/cipher grading (complements, does not duplicate, PQC detection)
testssl.sh --tlslib tls13 https://<domain>

# OpenSSL >= 3.5 — direct CLI check of the ML-KEM group
openssl s_client -connect <domain>:443 -groups X25519MLKEM768 -tls1_3 </dev/null

# curl built against ML-KEM-enabled OpenSSL/BoringSSL
curl -vI https://<domain>/ 2>&1 | grep -i 'SSL connection using'
```

SSL Labs (ssllabs.com) grades protocol hygiene (A+…F) but does not yet flag ML-KEM support — useful for cert/cipher corroboration, not for the PQC verdict.

### 7. CI/CD GitHub Action Quality Gate

Includes a turnkey GitHub Action (`action.yml` and workflow) to enforce PQC compliance in CI:
- Breaks pull requests if classical crypto regressions are introduced.
- Enforces minimum acceptable Quantum Readiness Scores (e.g., `--min-score 70`).
- Publishes automated summary tables to `$GITHUB_STEP_SUMMARY`.

### 8. VS Code Extension

Features an integrated VS Code extension:
- Real-time diagnostic squigglies highlighting classical algorithms in the editor.
- Lightbulb 1-click QuickFixes to refactor code to post-quantum alternatives.
- Interactive Quantum Readiness Activity Bar sidebar and WebView dashboard.

---

## Repository Structure (Monorepo)

```
quantwarden/
├── cli/                               # QuantWarden CLI & Core Scanning Engine
│   ├── bin/
│   │   ├── quantwarden.js             # Main binary executable
│   │   └── quantguard.js              # Backward-compatible alias
│   ├── src/
│   │   ├── ai.js                      # Google Gemini 3.8 Flash AI layer
│   │   ├── formatter.js               # Terminal UI & ASCII banners
│   │   ├── index.js                   # CLI command dispatcher
│   │   ├── remediator.js              # Autonomous code refactoring engine
│   │   └── scanner.js                 # Static codebase analyzer & CBOM generator
│   └── package.json
│
├── web/                               # Domain Sentinel Web Platform
│   ├── public/
│   │   └── index.html                 # Dark UI, Vector Radial SVG Graph & Inspector
│   ├── src/
│   │   ├── ai-engine.js               # Web AI synthesis layer
│   │   ├── compare.js                 # Cross-engine reconciliation (main probe vs independent lane)
│   │   ├── probe-engine.js            # Live domain & perimeter crawler (per-leaf probing)
│   │   ├── server.js                  # Node HTTP & API daemon (/api/probe, /api/compare, /api/cbom, /api/sarif)
│   │   └── lib/qprobe/
│   │       ├── clienthello.js         # Hand-rolled TLS 1.3 ClientHello builder + HRR/SH parser
│   │       ├── independent.js         # Independent verification lane (PQ-first probe)
│   │       ├── mlkem768.js            # Well-formed ML-KEM-768 key-share encoding
│   │       └── tls.js                 # Negotiation & hybrid-support probes
│   └── package.json
│
├── extension/                         # VS Code Extension
│   ├── src/
│   │   ├── ai.ts                      # Editor AI assistance
│   │   ├── dashboard.ts               # Webview posture dashboard
│   │   ├── extension.ts               # Extension entrypoint & commands
│   │   ├── quickfix.ts                # Code Action provider (1-click fixes)
│   │   ├── remediator.ts              # In-editor code refactorer
│   │   ├── scanner.ts                 # Real-time workspace linter
│   │   └── sidebar.ts                 # Activity Bar TreeDataProvider
│   ├── resources/shield.svg           # Activity Bar icon
│   ├── tsconfig.json
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── quantwarden-gate.yml       # Turnkey CI/CD Quality Gate workflow
├── action.yml                         # Reusable GitHub Action definition
├── LICENSE                            # Apache-2.0 License
├── package.json                       # Monorepo workspaces configuration
└── README.md                          # Platform documentation
```

---

## Quick Start

### Prerequisites
- **Node.js**: v20.0.0 or higher (v22 LTS recommended)
- **Git**: For version control & patch generation
- *(Optional)* `GEMINI_API_KEY`: Set as an environment variable for AI threat modeling

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/marellavenkatadeepak/quantwarden.git
cd quantwarden

# Install dependencies across all workspaces
npm install
```

### Link CLI Globally

```bash
cd cli
npm link
```

Now `quantwarden` and `quantguard` are available globally in your terminal.

---

## Environment & Configuration Parameters

Configure runtime behavior via environment variables (see `.env.example`):

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | No | `""` | Google Gemini API key used by `@google/genai` (`gemini-3.8-flash` / `gemini-2.5-flash`) for AI threat modeling. If omitted or offline, QuantWarden automatically falls back to its embedded Sovereign PQC Intelligence engine. |
| `PORT` | No | `3000` | HTTP port for the local Web Dashboard server (`web/src/server.js`). Overridden by `--port` when passed via CLI. |
| `NODE_ENV` | No | `development` | Node.js runtime environment (`production` or `development`). |

---

## CLI Command & Parameter Reference

Both `quantwarden` and `quantguard` binaries expose identical commands:

```bash
quantwarden <command> [target] [options]
```

> If `<command>` is omitted and a path is passed directly (`quantwarden ./src`), the CLI runs `scan` on that path.

### Global Flags

| Flag | Alias | Description |
| :--- | :--- | :--- |
| `--help` | `-h` | Print CLI usage, commands, options, and examples. |
| `--version` | `-v` | Print CLI version (`quantguard 1.0.0 (Sovereign PQC Platform)`). |

### Command Matrix & Parameters

| Command | Aliases | Positional Target | Supported Options | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scan` | *(default)* | `[path]` (default: `.`) | `--format`, `--out` | Audit source code & configs for quantum-vulnerable cryptography. |
| `probe` | `scan-domain` | `[domain]` (default: `cloudflare.com`) | `--domain`, `--port`, `--format`, `--out`, `--no-ai` | Probe a live host for TLS 1.3 `X25519MLKEM768` (`0x11EC`) hybrid KEX & HNDL posture. |
| `remediate` | `fix` | `[path]` (default: `.`) | `--mode`, `--apply` | Generate unified diffs or apply automated NIST FIPS 203/204 patches in place. |
| `cbom` | — | `[path]` (default: `.`) | `--out` | Export a CERT-In / NIST compliant CycloneDX 1.6 CBOM JSON document. |
| `gate` | `ci` | `[path]` (default: `.`) | `--min-score`, `--fail-on`, `--sarif` | Enforce CI/CD readiness thresholds (exits with code `1` on failure). |
| `explain` | `ai` | `[path]` (default: `.`) | — | Run Gemini / Sovereign AI architectural threat analysis for every finding. |
| `proxy` | — | `[path]` (default: `.`) | `--mode`, `--apply` | Harden Nginx / Caddy TLS configurations with post-quantum hybrid curve groups. |
| `web` | `ui` | — | `--port` | Start the local Web Dashboard & REST API server. |
| `init-ci` | `ci-setup` | — | — | Scaffold a GitHub Actions PQC Quality Gate workflow into `.github/workflows/`. |

### Detailed CLI Options Reference

| Option | Commands | Type / Allowed Values | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `--format <type>` | `scan`, `probe` | `table`, `json`, `sarif`, `cbom` | `table` | Output format. `table` renders the terminal UI; `json`, `sarif`, and `cbom` emit structured JSON. |
| `--out <file>` | `scan`, `probe`, `cbom` | File path string | `stdout` (`quantguard-cbom.json` for `cbom`) | Write report output to the specified file path. |
| `--domain <host>` | `probe` | Hostname (or `host:port`) | `cloudflare.com` (if positional omitted) | Explicit target domain when not passed as the positional argument. |
| `--port <number>` | `probe`, `web` | Integer TCP port (`1–65535`) | `443` (`probe`), `3000` (`web`) | Target port for live endpoint probing or listening port for the web dashboard. |
| `--no-ai` | `probe` | Boolean flag | `false` | Skip the Google Gemini AI analysis pass during domain probing. |
| `--mode <type>` | `remediate`, `proxy` | `diff`, `apply` | `diff` | `diff` previews unified diffs without touching disk; `apply` writes patches in place. |
| `--apply` | `remediate`, `proxy` | Boolean flag | `false` | Shorthand for `--mode apply`. Creates a `.bak` backup alongside each modified file. |
| `--min-score <num>` | `gate` | Integer (`0–100`) | `70` | Minimum Quantum Readiness Score required to pass the CI gate. |
| `--fail-on <sev>` | `gate` | `critical`, `high` *(accepted: `medium`, `low`)* | `high` | Fail the CI gate when findings at or above this severity are present (`critical` checks critical findings; `high` checks critical + high findings). |
| `--sarif <file>` | `gate` | File path string | *(none)* | Export OASIS SARIF 2.1.0 results to the specified file during the gate run. |

### 1. Probe a Live Domain for PQC Handshake

Probes an endpoint to verify whether it negotiates TLS 1.3 `X25519MLKEM768` hybrid key exchange:

```bash
quantwarden probe airlinecabz.com
```

**Output Preview:**
```
  QUANTGUARD LIVE DOMAIN PROBE [Target: airlinecabz.com:443]
  ────────────────────────────────────────────────────────────────────────

┌─ Endpoint Post-Quantum Posture ───────────────────────────────────────────┐
│  Target:     airlinecabz.com:443  (58ms latency)
│  Status:     ● CLASSICAL ONLY (HNDL AT RISK)
│  Readiness:  34 / 100
├───────────────────────────────────────────────────────────────────────────┤
│  Key Exchange (KEX):    ECDHE-RSA (Classical - No PQC)
│  Cipher Suite:          TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (TLSv1.2)
│  Leaf Certificate:      RSA 2048b · Sig: SHA256withRSA
└───────────────────────────────────────────────────────────────────────────┘

  ● Discovered Leaf Endpoints (9 perimeter services):
    Compliance Summary: 0 CORRECT · 9 WRONG / VULNERABLE

    ├── [ ✕ WRONG ]   Classical ECDHE  Apex Web Hub             https://www.airlinecabz.com/                   (48ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Ride Booking Engine      https://www.airlinecabz.com/book               (52ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Session Auth Handshake   https://www.airlinecabz.com/api/auth/sessions/current (58ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  OAuth 2.0 Token Exchange https://www.airlinecabz.com/api/auth/oauth/exchange (64ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Fleet AI Assistant       https://www.airlinecabz.com/api/ai/chat/completion (76ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Distance Tariff Matrix   https://www.airlinecabz.com/km                 (49ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Hourly Rental Calculator https://www.airlinecabz.com/hr                 (51ms)
    ├── [ ✕ WRONG ]   Classical ECDHE  Driver Telemetry Stream  wss://driver.airlinecabz.com:8443/telemetry    (71ms)
    └── [ ✕ WRONG ]   Classical ECDHE  Corporate Mail Exchange  smtp://mail.airlinecabz.com:25                 (92ms)
```

### 2. Scan a Codebase for Cryptographic Weaknesses

Scans source code for quantum-vulnerable cryptography:

```bash
quantwarden scan ./src
```

### 3. Generate CycloneDX 1.6 CBOM

Generates a Cryptography Bill of Materials compliant with CERT-In and NIST directives:

```bash
quantwarden cbom . --out cbom.json
```

### 4. Enforce CI Quality Gate

Audits codebase and breaks the build if quantum readiness score falls below threshold:

```bash
quantwarden gate . --min-score 70 --fail-on high --sarif results.sarif
```

### 5. Autonomous Code Remediation

Preview unified git diffs refactoring classical cryptography into NIST FIPS 203/204 algorithms:

```bash
# Preview diffs
quantwarden remediate ./src

# Apply patches directly to disk
quantwarden remediate ./src --apply
```

### 6. Launch Web Dashboard

```bash
quantwarden web --port 3000
```
Then visit [`http://localhost:3000`](http://localhost:3000) in your browser.

---

## Web Dashboard Sentinel

The Web Dashboard features a Framer dark design canvas (`#090909`, `#141414`, `#262626`) optimized for high-density security operations:

1. **Vector Radial Topology Map**: An interactive SVG visual graph rendering the apex hub and radiating leaf service nodes.
2. **Rotating Radar Sweep**: Visual feedback indicating real-time perimeter monitoring.
3. **Verdict Pills**: Immediate visual differentiation between `[ ✓ CORRECT ]` (ML-KEM-768 hybrid) and `[ ✕ WRONG ]` (classical ECDHE).
4. **Interactive Node Inspector**: Real-time inspection of selected nodes detailing key exchanges, ciphers, latencies, and threat descriptions.
5. **Cards Matrix View**: Switch between the vector map and an animated card matrix for service-by-service triage.

---

## Web API Reference

The web platform (`web/src/server.js`) and its Vercel serverless mirror (`api/*.js`) expose the following HTTP endpoints with CORS enabled (`GET`, `POST`, `OPTIONS`):

| Endpoint | Methods | Purpose |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Service health check returning engine metadata, active PQC standards, and process uptime (local server). |
| `/api/probe` | `GET`, `POST` | Full perimeter scan: apex + discovered leaf endpoints, per-leaf PQC verdicts, readiness score, CBOM, SARIF, and optional AI synthesis. |
| `/api/compare` | `GET`, `POST` | Cross-engine verification: runs main qProbe lane vs. independent PQ-first lane and returns per-host agreement + evidence. |
| `/api/cbom` | `GET` | Downloads CycloneDX 1.6 Cryptography Bill of Materials as `<domain>-cbom.json` (local server). |
| `/api/sarif` | `GET` | Downloads OASIS SARIF 2.1.0 report as `<domain>.sarif` (local server). |

### Endpoint Parameters

#### `GET / POST /api/probe`

| Parameter | Location | Type / Values | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `domain` | Query (`GET`) or JSON Body (`POST`) | Hostname, URL, or `host:port` | **Yes** | — | Target domain to probe. Alias: `target`. |
| `port` | Query (`GET`) or JSON Body (`POST`) | Integer (`1–65535`) | No | `443` | Target TCP port if not embedded in `domain`. |
| `mode` | Query (`GET`) or JSON Body (`POST`) | `auto`, `tls`, `ssh`, `smtp`, `imap`, `pop3`, `postgres` | No | `auto` | Protocol probe mode. `auto` selects `ssh` (`22`), `smtp` (`25`/`587`), `imap` (`143`), `pop3` (`110`), `postgres` (`5432`), or `tls` otherwise. |
| `ai` | Query (`GET`) or JSON Body (`POST`) | `"false"` / `false` (or omit) | No | `true` | Set to `false` (`?ai=false` or `{"ai": false}`) to skip the Gemini AI threat-analysis pass. |

> **Response Caching:** The local server (`web/src/server.js`) caches `/api/probe` responses for **60 seconds** (`60000 ms`) keyed by `${domain}:${port}:${mode}` and returns `"cached": true` on cache hits.

#### `GET / POST /api/compare`

| Parameter | Location | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `domain` | Query (`GET`) or JSON Body (`POST`, Vercel) | Hostname or URL | **Yes** | — | Target domain to cross-verify across both TLS probing lanes. Alias: `target` (Vercel `/api/compare`). |
| `port` | Query (`GET`, local server) | Integer (`1–65535`) | No | `443` | Target TCP port for both probing lanes. |

#### `GET /api/cbom` & `GET /api/sarif`

| Parameter | Location | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `domain` | Query (`GET`) | Hostname or URL | **Yes** | — | Target domain to probe and export (`Content-Disposition: attachment`). |

---

## Scoring & Probe Engine Parameters

### Quantum Readiness Score (`0–100`)

The Quantum Readiness Score is computed from real observed findings (`packages/core/dist/inventory.js` & `web/src/probe-engine.js`) — never from placeholders:

- **Codebase Scoring Formula**: `Math.round(100 * Math.exp(-penalty / SCORE_SCALE))` clamped to `[0, 100]`, where `SCORE_SCALE = 100`.
- **Severity Base Weights (`SEVERITY_WEIGHT`)**:
  - `critical`: `30`
  - `high`: `18`
  - `medium`: `8`
  - `low`: `3`
  - `info`: `1`
- **Diminishing Returns**: Each Nth finding of the same severity adds `weight / Math.sqrt(N)` so a single critical hit moves the score significantly without immediately pinning large repositories to `0`.
- **Test / Fixture Discount (`TEST_PATH_WEIGHT`)**: Findings in test, fixture, example, mock, or documentation paths (`tests/`, `__tests__/`, `*.test.*`, `*.spec.*`, `*.md`, etc.) count in full toward inventory totals but carry `0.15x` penalty weight in the readiness score.
- **Live Perimeter Posture**:
  - **Apex KEX**: PQC hybrid key exchange (`X25519MLKEM768` / `0x11EC` or `SecP256r1MLKEM768` / `0x11EB`) anchors the score; classical ECDHE/RSA deducts.
  - **Per-leaf compliance**: Share of *reachable* leaves negotiating PQC. Unreachable leaves are marked `[ ○ NO TLS ]` and excluded from scoring, never penalized as failures.
  - **Protocol floor**: TLS 1.2-only hosts score below TLS 1.3 classical hosts.
  - **Failed probes**: Unreachable or failed apex scans return an error state (`status: "error"`) with no synthetic fallback score.

### Live Probe & Discovery Bounds

| Parameter | Value | Scope / Behavior |
| :--- | :--- | :--- |
| `timeoutMs` (Primary / Independent) | `8000 ms` | Socket/probe timeout for apex TLS handshake and independent verification lane. |
| `timeoutMs` (Leaf probe) | `4000 ms` | Parallel `probeTlsNegotiated` + `probeHybridSupport` timeout per discovered leaf endpoint. |
| `certMeta` timeout | `3000 ms` | Timeout for harvesting Subject Alternative Names (SANs), issuer, and validity window. |
| `idleMs` / `hardMs` (Independent lane) | `900 ms` / `6000 ms` | Stream quiet settle window and hard socket read limit during ServerHello/HRR parsing. |
| `leafDiscoveryCap` | `10` endpoints | Maximum apex + SAN + MX + dictionary-discovered endpoints probed per scan. |
| `compareLeafCap` | `3` reachable leaves | Maximum reachable leaves cross-checked alongside the apex in `/api/compare`. |
| `scanCache` TTL | `60000 ms` (`60 s`) | In-memory cache TTL per `domain:port:mode` on local `web/src/server.js`. |

---

## Verified Live Scans

Representative production scans (executed against live infrastructure, output from `GET /api/probe`):

### github.com — mixed posture under one apex (score 90)

| Leaf | KEX Verdict | Note |
| :--- | :--- | :--- |
| `raw.github.com` | **PQC** (X25519MLKEM768) | independently verified by both lanes |
| `docs.github.com` | **PQC** (X25519MLKEM768) | independently verified |
| `github.com`, `www.github.com`, `api.github.com`, `gist.github.com`, `status.github.com` | Classical | HNDL exposure on edge/API traffic |
| `admin.github.com` | Classical (prime256v1) | — |
| `*.github.io`, `*.githubusercontent.com` | Unreachable from probe | greyed out, excluded |

This is the flagship demonstration that per-leaf probing works: one apex, **two different postures**, caught in a single scan.

### cloudflare.com — fully immunized edge (score 97)

Apex and every probed leaf (`ns.`, `api.`, `auth.`) negotiate X25519MLKEM768. Cross-engine agreement: **4/4 hosts**.

### nist.gov — immunized apex (score 97)

Apex PQC-hybrid confirmed by both lanes; `login.nist.gov` classical; `demo.esvts.` / `auth.` leaves unreachable (excluded).

### Cross-engine agreement summary (`GET /api/compare`)

| Domain | Hosts checked | Agreed | Verdict |
| :--- | :--- | :--- | :--- |
| cloudflare.com | 4 | 4 | full |
| github.com | 4 | 4 | full |
| nist.gov | 2 | 1 | partial (1 uncorroborated) |

---

## GitHub Actions Integration

Add QuantWarden directly into your repository's CI pipeline using `.github/workflows/quantwarden-gate.yml`:

```yaml
name: QuantWarden PQC Security Gate

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]

jobs:
  pqc-audit:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Run QuantWarden PQC Gatekeeper
        uses: marellavenkatadeepak/quantwarden@v1
        with:
          path: "."
          min-score: "70"
          fail-on: "high"
          sarif-file: "quantwarden.sarif"
          cbom-file: "quantwarden-cbom.json"
          probe-domain: "api.yourdomain.com"
          gemini-api-key: ${{ secrets.GEMINI_API_KEY }}
```

### Action Inputs (`action.yml`)

| Input | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `path` | No | `"."` | Directory or file to scan for cryptographic vulnerabilities. |
| `min-score` | No | `"70"` | Minimum acceptable Post-Quantum Readiness Score (`0–100`) before breaking the build. |
| `fail-on` | No | `"high"` | Minimum vulnerability severity threshold to break CI (`critical`, `high`, or `medium`). |
| `sarif-file` | No | `"quantwarden.sarif"` | File path to save the SARIF 2.1.0 security report. |
| `cbom-file` | No | `"quantwarden-cbom.json"` | File path to save the CycloneDX 1.6 Cryptographic Bill of Materials (CBOM). |
| `probe-domain` | No | `""` | Optional live domain/endpoint to probe for `X25519MLKEM768` TLS hybrid readiness. |
| `gemini-api-key` | No | `""` | Optional Google Gemini API key for automated AI architectural threat analysis. |

### Action Outputs (`action.yml`)

| Output | Description |
| :--- | :--- |
| `readiness-score` | Calculated Post-Quantum Cryptography Readiness Score (`0–100`). |
| `hndl-count` | Total number of Harvest Now, Decrypt Later (HNDL) intercept exposures detected. |
| `gate-status` | Quality gate verdict: `PASSED` or `FAILED`. |
| `sarif-path` | Absolute path to the generated SARIF report. |
| `cbom-path` | Absolute path to the generated CycloneDX 1.6 CBOM. |

---

## VS Code Extension Parameters

The VS Code extension (`extension/package.json`) contributes the following settings and commands:

### Extension Settings

| Setting | Type | Allowed Values | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `quantguard.enableRealtimeScanning` | `boolean` | `true`, `false` | `true` | Enable real-time scanning of active files on open and save. |
| `quantguard.severityThreshold` | `string` | `info`, `low`, `medium`, `high`, `critical` | `high` | Minimum severity of findings to highlight with editor diagnostics. |
| `quantguard.standardsProfile` | `string` | `nist`, `cnsa-2.0`, `cert-in` | `nist` | Compliance standards profile for migration recommendations. |

### Extension Commands

| Command ID | Title |
| :--- | :--- |
| `quantguard.showPosture` | Open Quantum Readiness Posture Dashboard |
| `quantguard.scanWorkspace` | Scan Workspace for PQC Vulnerabilities |
| `quantguard.scanActiveFile` | Scan Current File for Quantum Readiness |
| `quantguard.exportCBOM` | Export CERT-In Compliant CBOM (CycloneDX 1.6) |
| `quantguard.remediateWorkspace` | Autonomously Remediate Legacy Cryptography (NIST FIPS 203/204) |

---

## Core Engine Config Files (`quantakrypto.config.json` & `hndl.yml`)

The underlying `@quantakrypto/core` engine supports optional declarative configuration files at the scan root:

### `quantakrypto.config.json`

| Key | Type | Description |
| :--- | :--- | :--- |
| `include` / `exclude` | `string[]` | File glob filters controlling which paths are scanned. |
| `noDefaultIgnores` | `boolean` | Disable built-in ignore patterns when `true`. |
| `maxFileSize` | `number` | Maximum file size (bytes) analyzed by source/config detectors. |
| `scanMinified` | `boolean` | Include minified source bundles in static scanning. |
| `source` / `dependencies` / `config` | `boolean` | Toggle source-code detectors, manifest dependency checks, and config detectors. |
| `disabledRules` | `string[]` | Rule IDs to suppress across the scan. |
| `severityThreshold` | `string` | Gate severity threshold (`info`, `low`, `medium`, `high`, `critical`). |
| `baseline` | `string` | Relative path to a baseline findings JSON file. |

### `hndl.yml` (Mosca Exposure Model)

| Key | Default | Description |
| :--- | :--- | :--- |
| `version` | `1` | Exposure model schema version (`HNDL_MODEL_VERSION = "1"`). |
| `horizon.quantumThreatYears` | `15` | Estimated years (`Z`) until a Cryptanalytically Relevant Quantum Computer exists. |
| `horizon.migrationHorizonYears` | `5` | Estimated years (`Y`) to complete organizational PQC migration. |
| `defaults.classification` | `internal` | Fallback data sensitivity (`public`, `internal`, `confidential`, `regulated`) for unbound findings. |
| `assets[]` | `[]` | Array of data asset definitions (`key`, `name`, `classification`, `retentionYears`, `secrecyLifetimeYears`, `paths`, `scopes`). |

---

## Cryptographic Standards Reference

QuantWarden adheres strictly to standardized post-quantum algorithms finalized by NIST in August 2024:

| Category | Standard | Algorithm | Security Level | Recommended Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Key Encapsulation (KEM)** | **NIST FIPS 203** | **ML-KEM-768** (Kyber) | Category 3 (AES-192 equiv.) | General HTTPS, TLS 1.3 Key Exchange, VPN tunnels |
| **Key Encapsulation (KEM)** | **NIST FIPS 203** | **ML-KEM-1024** (Kyber) | Category 5 (AES-256 equiv.) | High-security government & banking communications |
| **Digital Signatures** | **NIST FIPS 204** | **ML-DSA-65** (Dilithium) | Category 3 | General code signing, PKI root certificates |
| **Digital Signatures** | **NIST FIPS 204** | **ML-DSA-87** (Dilithium) | Category 5 | High-assurance identity documents, firmware signing |
| **State-Free Hash Signatures** | **NIST FIPS 205** | **SLH-DSA** (SPHINCS+) | Category 1 / 3 / 5 | Hash-based fallback when lattice trust is in doubt |
| **Hybrid KEX** | **RFC 9180 Draft** | **X25519MLKEM768** | Hybrid | Defense-in-depth: ECDH + Kyber combination |

---

## License

This project is licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.
