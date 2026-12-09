/**
 * Rovo action: suggest the best owner for an issue.
 * TODO: query Teamwork Graph for people connected to related work, code and pages.
 */
export async function suggestOwner(payload) {
  const { issueKey } = payload;
  return {
    issueKey,
    candidates: [],
    note: 'Not implemented yet — will rank owners using Teamwork Graph relationships.',
  };
}
