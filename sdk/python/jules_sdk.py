import requests

class JulesClient:
    """
    Python SDK for the Jules REST API.
    Provides methods to manage repositories, sessions, and activities.
    """
    def __init__(self, api_key, base_url="https://jules.googleapis.com/v1alpha"):
        self.api_key = api_key
        self.base_url = base_url
        self.headers = {
            "x-goog-api-key": self.api_key,
            "Content-Type": "application/json"
        }

    # --- Sources (Repositories) ---
    def list_sources(self, page_size=10, page_token=None):
        url = f"{self.base_url}/sources"
        params = {"pageSize": page_size}
        if page_token:
            params["pageToken"] = page_token
        response = requests.get(url, headers=self.headers, params=params)
        response.raise_for_status()
        return response.json()

    def get_source(self, source_id):
        url = f"{self.base_url}/sources/{source_id}"
        response = requests.get(url, headers=self.headers)
        response.raise_for_status()
        return response.json()

    # --- Sessions ---
    def list_sessions(self, page_size=10, page_token=None):
        url = f"{self.base_url}/sessions"
        params = {"pageSize": page_size}
        if page_token:
            params["pageToken"] = page_token
        response = requests.get(url, headers=self.headers, params=params)
        response.raise_for_status()
        return response.json()

    def get_session(self, session_id):
        url = f"{self.base_url}/sessions/{session_id}"
        response = requests.get(url, headers=self.headers)
        response.raise_for_status()
        return response.json()

    def create_session(self, owner, repo, prompt, branch="main"):
        url = f"{self.base_url}/sessions"
        payload = {
            "source": {
                "githubRepo": {
                    "owner": owner,
                    "repo": repo,
                    "defaultBranch": {"displayName": branch}
                }
            },
            "prompt": prompt
        }
        response = requests.post(url, json=payload, headers=self.headers)
        response.raise_for_status()
        return response.json()

    def approve_plan(self, session_id):
        url = f"{self.base_url}/sessions/{session_id}:approvePlan"
        response = requests.post(url, headers=self.headers)
        response.raise_for_status()
        return response.json() if response.text else {}

    def send_message(self, session_id, text):
        url = f"{self.base_url}/sessions/{session_id}:sendMessage"
        payload = {"text": text}
        response = requests.post(url, json=payload, headers=self.headers)
        response.raise_for_status()
        return response.json()

    # --- Activities ---
    def list_activities(self, session_id, page_size=10, page_token=None):
        url = f"{self.base_url}/sessions/{session_id}/activities"
        params = {"pageSize": page_size}
        if page_token:
            params["pageToken"] = page_token
        response = requests.get(url, headers=self.headers, params=params)
        response.raise_for_status()
        return response.json()

    def get_activity(self, session_id, activity_id):
        url = f"{self.base_url}/sessions/{session_id}/activities/{activity_id}"
        response = requests.get(url, headers=self.headers)
        response.raise_for_status()
        return response.json()
