const { JulesClient } = require('../index');
const assert = require('assert');

async function runTests() {
  const client = new JulesClient('test-key', 'http://localhost:3000/v1alpha');

  console.log('Testing listSources...');
  const sources = await client.listSources();
  assert(sources.sources.length > 0);

  console.log('Testing createSession...');
  const session = await client.createSession('google-labs', 'jules', 'Test prompt');
  const sessionId = session.id;
  assert(sessionId.startsWith('session-'));

  console.log('Testing approvePlan...');
  await client.approvePlan(sessionId);
  const sessionInfo = await client.getSession(sessionId);
  assert.strictEqual(sessionInfo.status, 'EXECUTING');

  console.log('Testing sendMessage...');
  const msgResp = await client.sendMessage(sessionId, 'Clarification');
  assert.strictEqual(msgResp.message, 'Message received');

  console.log('All Node SDK tests passed!');
}

runTests().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
