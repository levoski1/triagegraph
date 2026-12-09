# Architecture

## Components

| Component | Forge module | Purpose |
| --- | --- | --- |
| TriageGraph agent | `rovo:agent` | Conversational / assignable triage agent |
| `find-related-issues` | `action` | Duplicate + related issue search (JQL / Teamwork Graph) |
| `suggest-owner` | `action` | Rank likely owners from people ↔ work relationships |
| `find-decisions` | `action` | Search Confluence for prior decisions on the topic |
| `post-triage-summary` | `action` | Write the cited triage summary as a Jira comment |
| Issue-created trigger | `trigger` (`avi:jira:created:issue`) | Auto-triage new issues |

## Data flow

1. Trigger or user prompt reaches the agent with an issue key.
2. Agent calls actions to gather context; each action returns compact JSON with source links.
3. Agent composes a triage report (owner, duplicates, decisions, priority, labels) citing sources.
4. `post-triage-summary` writes it back to the issue.

## Open questions

- Exact Teamwork Graph API surface available to Forge apps during the hackathon.
- Whether to apply suggested fields automatically or only comment (start with comment-only).
- MCP server exposure (stretch).
