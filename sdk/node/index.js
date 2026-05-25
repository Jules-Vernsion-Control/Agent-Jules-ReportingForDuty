const axios = require('axios');

class JulesClient {
  /**
   * Node.js SDK for the Jules REST API.
   * @param {string} apiKey - Your Google API Key.
   * @param {string} baseUrl - Base URL for the API (default: v1alpha).
   */
  constructor(apiKey, baseUrl = 'https://jules.googleapis.com/v1alpha') {
    this.apiKey = apiKey;
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'x-goog-api-key': this.apiKey,
        'Content-Type': 'application/json'
      }
    });
  }

  // --- Sources ---
  async listSources(pageSize = 10, pageToken = null) {
    const params = { pageSize };
    if (pageToken) params.pageToken = pageToken;
    const response = await this.client.get('/sources', { params });
    return response.data;
  }

  async getSource(sourceId) {
    const response = await this.client.get(`/sources/${sourceId}`);
    return response.data;
  }

  // --- Sessions ---
  async listSessions(pageSize = 10, pageToken = null) {
    const params = { pageSize };
    if (pageToken) params.pageToken = pageToken;
    const response = await this.client.get('/sessions', { params });
    return response.data;
  }

  async getSession(sessionId) {
    const response = await this.client.get(`/sessions/${sessionId}`);
    return response.data;
  }

  async createSession(owner, repo, prompt, branch = 'main') {
    const payload = {
      source: {
        githubRepo: {
          owner,
          repo,
          defaultBranch: { displayName: branch }
        }
      },
      prompt
    };
    const response = await this.client.post('/sessions', payload);
    return response.data;
  }

  async approvePlan(sessionId) {
    const response = await this.client.post(`/sessions/${sessionId}:approvePlan`);
    return response.data;
  }

  async sendMessage(sessionId, text) {
    const response = await this.client.post(`/sessions/${sessionId}:sendMessage`, { text });
    return response.data;
  }

  // --- Activities ---
  async listActivities(sessionId, pageSize = 10, pageToken = null) {
    const params = { pageSize };
    if (pageToken) params.pageToken = pageToken;
    const response = await this.client.get(`/sessions/${sessionId}/activities`, { params });
    return response.data;
  }

  async getActivity(sessionId, activityId) {
    const response = await this.client.get(`/sessions/${sessionId}/activities/${activityId}`);
    return response.data;
  }
}

module.exports = { JulesClient };
