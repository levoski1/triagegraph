/**
 * Jira trigger: runs when a new issue is created.
 * TODO: gather context and post an automatic triage summary.
 */
export async function onIssueCreated(event) {
  const issueKey = event?.issue?.key;
  console.log(`TriageGraph: new issue created ${issueKey}`);
}
