/**
 * Rovo action: find prior decisions / docs relevant to an issue.
 * TODO: search Confluence (CQL) and Teamwork Graph for related pages and decisions.
 */
export async function findDecisions(payload) {
  const { issueKey } = payload;
  return {
    issueKey,
    decisions: [],
    note: 'Not implemented yet — will search Confluence and Teamwork Graph.',
  };
}
