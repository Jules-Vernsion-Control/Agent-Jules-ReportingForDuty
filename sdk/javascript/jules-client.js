export class JulesClient {
  /**
   * Browser-friendly JavaScript SDK for the Jules REST API.
   * Uses standard fetch API.
   */
  constructor({ apiKey, baseUrl = 'https://jules.googleapis.com/v1alpha' }) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async _request(path, options = {}) {
    const url = new URL(`${this.baseUrl}${path}`);
    if (options.params) {
      Object.keys(options.params).forEach(key =>
        url.searchParams.append(key, options.params[key])
      );
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        'x-goog-api-key': this.apiKey,
        'Content-Type': 'application/json',
        ...options.headers
      }
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(error.message || `Request failed with status ${response.status}`);
    }

    return response.status === 204 ? {} : response.json();
  }

  // --- Sources ---
  listSources(pageSize = 10, pageToken = null) {
    return this._request('/sources', { params: { pageSize, pageToken } });
  }

  getSource(sourceId) {
    return this._request(`/sources/${sourceId}`);
  }

  // --- Sessions ---
  listSessions(pageSize = 10, pageToken = null) {
    return this._request('/sessions', { params: { pageSize, pageToken } });
  }

  getSession(sessionId) {
    return this._request(`/sessions/${sessionId}`);
  }

  createSession(owner, repo, prompt, branch = 'main') {
    return this._request('/sessions', {
      method: 'POST',
      body: JSON.stringify({
        source: { githubRepo: { owner, repo, defaultBranch: { displayName: branch } } },
        prompt
      })
    });
  }

  approvePlan(sessionId) {
    return this._request(`/sessions/${sessionId}:approvePlan`, { method: 'POST' });
  }

  sendMessage(sessionId, text) {
    return this._request(`/sessions/${sessionId}:sendMessage`, {
      method: 'POST',
      body: JSON.stringify({ text })
    });
  }

  // --- Activities ---
  listActivities(sessionId, pageSize = 10, pageToken = null) {
    return this._request(`/sessions/${sessionId}/activities`, { params: { pageSize, pageToken } });
  }

  getActivity(sessionId, activityId) {
    return this._request(`/sessions/${sessionId}/activities/${activityId}`);
  }
}
