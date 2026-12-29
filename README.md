<div align="center">

# AetherOS

**Advanced System Monitoring Dashboard**

A desktop application for monitoring your computer's activity in real time.

![Status](https://img.shields.io/badge/status-early%20development-orange)
![Rust](https://img.shields.io/badge/Rust-1.95%2B-000000?logo=rust)
![Tauri](https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?logo=bun)

</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development](#development)
- [Documentation Tools](#documentation-tools)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## Features

> AetherOS is in early development. The features below describe the goal; see the [Roadmap](#roadmap) for current progress.

| Feature | Description |
|---|---|
| Resource monitoring | CPU, RAM, GPU, disk, and network usage |
| Process manager | Inspect and terminate processes, similar to Task Manager |
| Live graphs | Real-time performance charts |
| Alerts | Notifications when resource usage crosses a threshold |
| History | Metrics stored locally in SQLite |
| Plugins | Extend AetherOS with additional monitors |

## Tech Stack

| Layer | Technology |
|---|---|
| Desktop shell | [Tauri 2](https://tauri.app) |
| Backend | [Rust](https://www.rust-lang.org) |
| Frontend | [React](https://react.dev), TypeScript, [Vite](https://vite.dev), [Tailwind CSS](https://tailwindcss.com) |
| Database | SQLite via [rusqlite](https://github.com/rusqlite/rusqlite) |
| System information | [sysinfo](https://github.com/GuillaumeGomez/sysinfo) |
| Realtime transport | Tauri events; WebSocket (planned) |
| Package manager | [Bun](https://bun.sh) |

## Architecture

The diagram shows the target design.

```mermaid
flowchart LR
    UI[React UI] -- invoke --> CMD[Commands]
    CMD --> SVC[Services]
    WRK[Workers] --> SVC
    SVC --> OS[(Operating System)]
    SVC --> DB[(SQLite)]
    WRK -- events --> UI
```

- **Commands** handle requests from the UI.
- **Services** hold the business logic.
- **Workers** collect metrics in the background.
- **Events** push live updates to the UI.

## Getting Started

### Prerequisites

These instructions target Windows.

- [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the "Desktop development with C++" workload
- [Rust](https://rustup.rs) 1.95 or newer (MSVC toolchain)
- [Bun](https://bun.sh)
- WebView2 (preinstalled on Windows 11)

For other platforms, see the [Tauri prerequisites](https://tauri.app/start/prerequisites/).

### Installation

From the repository root:

```bash
cd apps/desktop
bun install
```

### Run in development

```bash
bun tauri dev
```

The first build can take several minutes.

### Build for production

```bash
bun tauri build
```

Installers are written to `target/release/bundle/`.

## Project Structure

The planned layout of the monorepo:

```text
aetheros/
├── apps/
│   └── desktop/
│       ├── src/              # React frontend
│       │   ├── app/  components/  layouts/  pages/
│       │   └── hooks/  stores/  services/  types/  utils/
│       └── src-tauri/        # Tauri app (Rust)
│           ├── src/
│           │   ├── commands/  events/  monitoring/  collectors/
│           │   ├── process/  hardware/  services/  startup/
│           │   ├── alert/  automation/  diagnostic/  benchmark/
│           │   └── plugin/  database/  security/  config/
│           └── capabilities/
├── crates/                   # Shared Rust libraries
│   ├── monitoring-core/
│   ├── system-collector/
│   ├── process-manager/
│   ├── hardware-info/
│   ├── metrics-engine/
│   ├── alert-engine/
│   ├── plugin-runtime/
│   ├── diagnostic-engine/
│   └── shared-types/
├── migrations/
├── plugins/
├── docs/                     # architecture, database, api, requirements
├── tests/
├── Cargo.toml                # Cargo workspace
├── package.json              # Bun workspace
└── README.md
```

## Development

Run these inside `apps/desktop/src-tauri`:

| Command | Purpose |
|---|---|
| `cargo check` | Type-check quickly |
| `cargo test` | Run tests |
| `cargo fmt` | Format code |
| `cargo clippy` | Lint code |

## Documentation Tools

| Tool | Used for |
|---|---|
| [rustdoc](https://doc.rust-lang.org/rustdoc/) | API docs for the Rust backend |
| [TypeDoc](https://typedoc.org) | API docs for the TypeScript frontend |
| [mdBook](https://rust-lang.github.io/mdBook/) | Long-form guides |
| [Mermaid](https://mermaid.js.org) | Diagrams inside Markdown |
| [git-cliff](https://git-cliff.org) | Changelog generated from commit history |
| [markdownlint](https://github.com/DavidAnson/markdownlint-cli2) | Consistent Markdown style |

### Rust API docs

```bash
cd apps/desktop/src-tauri
cargo doc --no-deps --document-private-items --open
```

### TypeScript API docs

```bash
cd apps/desktop
bunx typedoc --tsconfig tsconfig.app.json --entryPointStrategy expand src
```

### Guides

```bash
cargo install mdbook
mdbook init docs      # first time only
mdbook serve docs --open
```

### Changelog

```bash
cargo install git-cliff
git cliff -o CHANGELOG.md
```

### Markdown lint

```bash
bunx markdownlint-cli2 "**/*.md" "#**/node_modules" "#**/target"
```

## Roadmap

- [x] Tauri project setup
- [x] Error handling module
- [ ] SQLite connection and migrations
- [ ] CPU and RAM monitoring
- [ ] Metrics history
- [ ] Process manager
- [ ] Disk, network, and GPU monitoring
- [ ] Alerts
- [ ] System tray
- [ ] WebSocket support
- [ ] Plugin system

## Contributing

1. Create a branch: `git checkout -b feat/your-feature`
2. Commit using [Conventional Commits](https://www.conventionalcommits.org), for example `feat: add cpu monitoring`
3. Run `cargo fmt`, `cargo clippy`, and `cargo test`
4. Open a pull request

## License

No license has been chosen yet.