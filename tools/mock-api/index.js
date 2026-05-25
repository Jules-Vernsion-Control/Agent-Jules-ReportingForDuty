const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

// Auth middleware mock
app.use((req, res, next) => {
  if (!req.headers['x-goog-api-key']) {
    return res.status(401).json({ error: 'Missing API Key' });
  }
  next();
});

const sources = [
  { name: 'sources/1', id: '1', githubRepo: { owner: 'google-labs', repo: 'jules' } }
];

const sessions = [];

// Sources
app.get('/v1alpha/sources', (req, res) => {
  res.json({ sources });
});

app.get('/v1alpha/sources/:id', (req, res) => {
  const source = sources.find(s => s.id === req.params.id);
  if (source) res.json(source);
  else res.status(404).json({ error: 'Source not found' });
});

// Sessions
app.get('/v1alpha/sessions', (req, res) => {
  res.json({ sessions });
});

app.post('/v1alpha/sessions', (req, res) => {
  const session = {
    id: `session-${Date.now()}`,
    status: 'PLANNING',
    ...req.body
  };
  sessions.push(session);
  res.status(201).json(session);
});

app.get('/v1alpha/sessions/:id', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (session) res.json(session);
  else res.status(404).json({ error: 'Session not found' });
});

app.post('/v1alpha/sessions/:id\\:approvePlan', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (session) {
    session.status = 'EXECUTING';
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Session not found' });
  }
});

app.post('/v1alpha/sessions/:id\\:sendMessage', (req, res) => {
  res.json({ message: 'Message received' });
});

// Activities
app.get('/v1alpha/sessions/:id/activities', (req, res) => {
  res.json({ activities: [] });
});

app.get('/v1alpha/sessions/:sessionId/activities/:activityId', (req, res) => {
  res.json({ id: req.params.activityId, type: 'PLAN_GENERATED' });
});

app.listen(port, () => {
  console.log(`Mock Jules API listening at http://localhost:${port}`);
});
