package com.google.jules;

import org.junit.Test;
import static org.junit.Assert.*;
import java.util.Map;

public class JulesClientTest {
    private final JulesClient client = new JulesClient("test-key", "http://localhost:3000/v1alpha");

    @Test
    public void testWorkflow() throws Exception {
        // List Sources
        Map sources = client.listSources(10, null);
        assertNotNull(sources.get("sources"));

        // Create Session
        Map session = client.createSession("google-labs", "jules", "test", "main");
        String sessionId = (String) session.get("id");
        assertTrue(sessionId.startsWith("session-"));

        // Approve
        client.approvePlan(sessionId);
        Map info = client.getSession(sessionId);
        assertEquals("EXECUTING", info.get("status"));
    }
}
