import api, { route } from '@forge/api';

/**
 * Rovo action: find possible duplicates / related issues.
 * TODO: enrich with Teamwork Graph relationships.
 */
export async function findRelatedIssues(payload) {
  const { issueKey } = payload;

  const issueRes = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,project`);
  const issue = await issueRes.json();
  const summary = (issue.fields?.summary || '').replace(/["\\]/g, ' ');

  const jql = `text ~ "${summary}" AND key != ${issueKey} ORDER BY updated DESC`;
  const searchRes = await api.asApp().requestJira(route`/rest/api/3/search/jql`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ jql, maxResults: 5, fields: ['summary', 'status', 'assignee'] }),
  });
  const data = await searchRes.json();

  return {
    issueKey,
    related: (data.issues || []).map((i) => ({
      key: i.key,
      summary: i.fields?.summary,
      status: i.fields?.status?.name,
      assignee: i.fields?.assignee?.displayName ?? null,
    })),
  };
}
