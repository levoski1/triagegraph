import api, { route } from '@forge/api';

/**
 * Rovo action: post the triage summary as a comment on the issue.
 */
export async function postTriageSummary(payload) {
  const { issueKey, summary } = payload;

  const body = {
    type: 'doc',
    version: 1,
    content: [
      { type: 'paragraph', content: [{ type: 'text', text: '🧭 TriageGraph summary', marks: [{ type: 'strong' }] }] },
      { type: 'paragraph', content: [{ type: 'text', text: summary }] },
    ],
  };

  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ body }),
  });

  return { issueKey, posted: res.ok, status: res.status };
}
