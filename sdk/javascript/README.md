# Jules JavaScript SDK (Browser)

Client-side library for interacting with the Jules API.

## Usage
```javascript
import { JulesClient } from './jules-client.js';

const client = new JulesClient({ apiKey: 'YOUR_API_KEY' });
const sessions = await client.listSessions();
```
