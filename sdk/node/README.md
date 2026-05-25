# Jules Node.js SDK

Interact with Jules from your Node.js applications.

## Installation
```bash
npm install
```

## Usage
```javascript
const { JulesClient } = require('./index');

const client = new JulesClient('YOUR_API_KEY');
client.createSession('owner', 'repo', 'Implement feature X')
  .then(session => console.log(session.id));
```
