const axios = require('axios');

class JulesClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://jules.googleapis.com/v1alpha';
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: { 'x-goog-api-key': this.apiKey }
    });
  }

  async createSession(owner, repo, prompt) {
    const response = await this.client.post('/sessions', {
      source: { githubRepo: { owner, repo } },
      prompt
    });
    return response.data;
  }

  async listSessions() {
    const response = await this.client.get('/sessions');
    return response.data;
  }
}

module.exports = { JulesClient };
