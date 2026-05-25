import requests

class JulesClient:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = "https://jules.googleapis.com/v1alpha"
        self.headers = {"x-goog-api-key": self.api_key}

    def create_session(self, owner, repo, prompt):
        url = f"{self.base_url}/sessions"
        payload = {
            "source": {"githubRepo": {"owner": owner, "repo": repo}},
            "prompt": prompt
        }
        response = requests.post(url, json=payload, headers=self.headers)
        response.raise_for_status()
        return response.json()

    def list_sessions(self):
        url = f"{self.base_url}/sessions"
        response = requests.get(url, headers=self.headers)
        response.raise_for_status()
        return response.json()
