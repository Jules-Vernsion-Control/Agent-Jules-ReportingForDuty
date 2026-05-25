# Jules Python SDK

A lightweight wrapper for the Jules REST API.

## Installation
```bash
pip install -r requirements.txt
```

## Usage
```python
from jules_sdk import JulesClient

client = JulesClient(api_key="YOUR_API_KEY")
session = client.create_session(owner="google-labs", repo="my-repo", prompt="Fix the bug")
print(f"Started session: {session.id}")
```
