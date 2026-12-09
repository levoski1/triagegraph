<div align="center">

# 🧭 TriageGraph

**A context-aware Rovo agent that triages Jira issues using Atlassian's Teamwork Graph.**

_Built for [Codegeist 2026](https://codegeist2026.devpost.com/) — "Build with context. Ship with confidence."_

![Forge](https://img.shields.io/badge/Built%20on-Atlassian%20Forge-0052CC?logo=atlassian&logoColor=white)
![Rovo](https://img.shields.io/badge/Rovo-Agent-6554C0)
![Teamwork Graph](https://img.shields.io/badge/Teamwork%20Graph-Integrated-36B37E)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 📌 Table of Contents

- [The Problem](#-the-problem)
- [Our Solution](#-our-solution)
- [Hackathon Category & Bonus Prizes](#-hackathon-category--bonus-prizes)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Installing the App (for Judges)](#-installing-the-app-for-judges)
- [Demo](#-demo)
- [How We Meet the Technology Requirement](#-how-we-meet-the-technology-requirement)
- [Roadmap](#-roadmap)
- [Team](#-team)
- [License](#-license)

---

## ❗ The Problem

When a new Jira issue lands, triage is slow and mostly guesswork:

- **Who owns this?** The person who knows the code area is rarely obvious.
- **Has this been reported before?** Duplicates pile up across projects.
- **Was this already decided?** The relevant decision is buried in a Confluence page from six months ago.
- **What changed recently?** The PR or deployment that probably caused it lives in another tool.

The context exists — it's just scattered across Jira, Confluence, Bitbucket and people's heads.

## 💡 Our Solution

**TriageGraph** is a Forge app with a **Rovo agent** that reads the organisation's **Teamwork Graph** to
triage issues the way your most experienced engineer would:

1. Finds **likely duplicates** and **related issues** across projects.
2. Suggests the **best owner/assignee** based on who has recently worked on related work, code and pages.
3. Surfaces **prior decisions** (Confluence pages, ADRs, comments) relevant to the issue.
4. Links **recent PRs / deployments** that touch the same area.
5. Recommends **priority, labels and components**, and explains _why_ — every suggestion cites its source.

The agent can be chatted with in Rovo, **assigned** to a Jira work item, or triggered automatically when an issue is created.

---

## 🏆 Hackathon Category & Bonus Prizes

| Item | Our entry |
| --- | --- |
| **Main category** | Apps for Software Teams |
| **Bonus: Best Agents (Rovo / Assignable)** | ✅ `rovo:agent` + reusable `action` modules |
| **Bonus: Best Teamwork Graph integration** | ✅ Consumes Teamwork Graph data for context |
| **Bonus: Best app with Atlassian MCP** | 🟡 Stretch goal — expose triage actions via an MCP server |
| **Bonus: Marketplace published app** | 🟡 Stretch goal — submit listing before deadline |

**Deadline:** Dec 22, 2026 @ 9:00pm GMT+1

---

## ✨ Features

- [ ] 🤖 **Rovo triage agent** — conversational triage inside Jira / Rovo chat
- [ ] 🔁 **Duplicate & related-issue detection** across projects
- [ ] 👤 **Owner suggestion** from Teamwork Graph relationships (people ↔ work ↔ code)
- [ ] 📚 **Decision recall** — links to relevant Confluence pages / past decisions
- [ ] 🔗 **Change awareness** — recent Bitbucket PRs & deployments touching the same area
- [ ] 🏷️ **Priority / label / component recommendations** with cited reasoning
- [ ] ⚡ **Auto-triage on issue creation** (Jira event trigger) with a summary comment
- [ ] 🧩 **Reusable actions** other Rovo agents can invoke as tools
- [ ] 🔌 _(Stretch)_ MCP server exposing triage tools
- [ ] 🛒 _(Stretch)_ Atlassian Marketplace listing

---

## ⚙️ How It Works

```mermaid
flowchart LR
    A[New Jira issue] -->|issue created trigger| B[Forge function]
    U[User in Rovo chat] --> C[TriageGraph Rovo agent]
    B --> C
    C -->|actions| D[Context gatherers]
    D --> E[(Teamwork Graph)]
    D --> F[Jira REST API]
    D --> G[Confluence API]
    D --> H[Bitbucket API]
    C --> I[Triage report: owner, duplicates, decisions, priority]
    I --> J[Comment / field update on the issue]
```

1. **Trigger** — a user asks the agent, assigns the agent to an issue, or a new issue fires the Forge trigger.
2. **Gather context** — Forge actions query Teamwork Graph + product APIs for related people, work, pages and code.
3. **Reason** — the Rovo agent combines that context with its triage prompt.
4. **Act** — it posts a cited triage summary and (optionally) applies suggested fields.

---

## 🧰 Tech Stack

- **[Atlassian Forge](https://developer.atlassian.com/platform/forge/)** — serverless app platform (Node.js runtime)
- **[Rovo Agents](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/)** — `rovo:agent` and `action` modules
- **Teamwork Graph** — organisational context (people, work, decisions, code)
- **Jira, Confluence, Bitbucket** REST APIs via `@forge/api`
- JavaScript / Node.js

---

## 🗂️ Project Structure

```text
TriageGraph/
├── manifest.yml          # Forge app manifest (Rovo agent, actions, trigger, scopes)
├── package.json
├── prompts/
│   └── triage-agent.txt  # System prompt for the Rovo agent
├── src/
│   ├── index.js          # Function handlers exported to Forge
│   ├── actions/          # Rovo actions (reusable tools)
│   ├── triggers/         # Jira event handlers
│   └── lib/              # Teamwork Graph / product API helpers
└── docs/
    ├── ARCHITECTURE.md
    └── SUBMISSION_CHECKLIST.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- An [Atlassian developer site](https://go.atlassian.com/cloud-dev) (free) with Jira + Confluence
- Atlassian Forge CLI

> ⚠️ The Atlassian Forge CLI binary is named `forge`. If you have Foundry (Ethereum) installed, its `forge`
> binary may shadow it — check with `which forge` and use `npx @forge/cli` if needed.

### Setup

```bash
# 1. Install the Forge CLI and log in
npm install -g @forge/cli
forge login

# 2. Clone and install dependencies
git clone https://github.com/levoski1/triagegraph.git
cd triagegraph
npm install

# 3. Register the app (replaces the placeholder app id in manifest.yml)
forge register

# 4. Deploy and install on your dev site
forge deploy
forge install --product jira

# 5. Live-reload while developing
forge tunnel
```

---

## 🧑‍⚖️ Installing the App (for Judges)

> _To be completed before submission._

1. Open the installation link: **`<INSTALLATION_LINK>`**
2. Choose your Atlassian site and approve the requested scopes.
3. Open any Jira issue → Rovo chat → select **TriageGraph**, or create a new issue to see auto-triage.

Test data / sample project: _TBD_

---

## 🎬 Demo

- 📺 **Demo video (YouTube, < 5 min):** _TBD_
- 🔗 **Devpost submission:** _TBD_

---

## ✅ How We Meet the Technology Requirement

- Built entirely on **Atlassian Forge**.
- Integrates with **Jira** (issues, comments, fields), **Confluence** (decision pages), **Bitbucket** (PRs) and **Rovo** (agent + actions).
- Consumes **Teamwork Graph** context to connect people, work and decisions.

---

## 🗺️ Roadmap

See [docs/SUBMISSION_CHECKLIST.md](docs/SUBMISSION_CHECKLIST.md) for the hackathon plan.

---

## 👥 Team

| Name | Role | GitHub |
| --- | --- | --- |
| Levi | _TBD_ | [@levoski1](https://github.com/levoski1) |
| _Teammate_ | _TBD_ | _TBD_ |

---

## 📄 License

[MIT](LICENSE)
