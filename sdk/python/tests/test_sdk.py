import unittest
import requests
import time
from jules_sdk import JulesClient

class TestJulesSDK(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = JulesClient(api_key="test-key", base_url="http://localhost:3000/v1alpha")

    def test_full_workflow(self):
        # 1. List Sources
        sources = self.client.list_sources()
        self.assertIn('sources', sources)

        # 2. Create Session
        session = self.client.create_session("google-labs", "jules", "Fix bug")
        session_id = session['id']
        self.assertTrue(session_id.startswith('session-'))

        # 3. Get Session
        session_info = self.client.get_session(session_id)
        self.assertEqual(session_info['status'], 'PLANNING')

        # 4. Approve Plan
        self.client.approve_plan(session_id)
        session_info = self.client.get_session(session_id)
        self.assertEqual(session_info['status'], 'EXECUTING')

        # 5. Send Message
        resp = self.client.send_message(session_id, "Hello")
        self.assertEqual(resp['message'], 'Message received')

        # 6. List Activities
        activities = self.client.list_activities(session_id)
        self.assertIn('activities', activities)

if __name__ == '__main__':
    unittest.main()
