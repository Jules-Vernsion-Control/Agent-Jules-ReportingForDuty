import { JulesClient } from '../jules-client.js';

// Mocking fetch for browser environment test
global.fetch = async (url, options) => {
  const path = new URL(url).pathname;
  const method = options.method || 'GET';

  if (path.includes('/v1alpha/sources')) {
    return { ok: true, json: async () => ({ sources: [] }) };
  }
  if (path.includes('/v1alpha/sessions') && method === 'POST') {
    return { ok: true, json: async () => ({ id: 'session-123', status: 'PLANNING' }) };
  }
  return { ok: true, json: async () => ({}) };
};

async function testBrowserSDK() {
  const client = new JulesClient({ apiKey: 'test' });
  const session = await client.createSession('o', 'r', 'p');
  if (session.id === 'session-123') {
    console.log('Browser SDK JS tests passed!');
  } else {
    throw new Error('Browser SDK test failed');
  }
}

testBrowserSDK();
