import axios from 'https://cdn.skypack.dev/axios';

export class JulesClient {
  constructor({ apiKey }) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://jules.googleapis.com/v1alpha';
  }

  async createSession(owner, repo, prompt) {
    const response = await fetch(`${this.baseUrl}/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': this.apiKey
      },
      body: JSON.stringify({
        source: { githubRepo: { owner, repo } },
        prompt
      })
    });
    return response.json();
  }

  async listSessions() {
    const response = await fetch(`${this.baseUrl}/sessions`, {
      headers: { 'x-goog-api-key': this.apiKey }
    });
    return response.json();
  }
}
