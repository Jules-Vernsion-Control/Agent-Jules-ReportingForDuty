package com.google.jules;

import com.google.gson.Gson;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.HashMap;
import java.util.Map;

public class JulesClient {
    private final String apiKey;
    private final String baseUrl;
    private final HttpClient httpClient;
    private final Gson gson;

    public JulesClient(String apiKey) {
        this(apiKey, "https://jules.googleapis.com/v1alpha");
    }

    public JulesClient(String apiKey, String baseUrl) {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.httpClient = HttpClient.newHttpClient();
        this.gson = new Gson();
    }

    private <T> T sendRequest(String method, String path, Object body, Class<T> responseType) throws IOException, InterruptedException {
        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(URI.create(baseUrl + path))
                .header("x-goog-api-key", apiKey)
                .header("Content-Type", "application/json");

        if (method.equals("POST")) {
            String json = body != null ? gson.toJson(body) : "";
            builder.POST(HttpRequest.BodyPublishers.ofString(json));
        } else {
            builder.GET();
        }

        HttpResponse<String> response = httpClient.send(builder.build(), HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 300) {
            throw new IOException("Request failed with status " + response.statusCode() + ": " + response.body());
        }

        return gson.fromJson(response.body(), responseType);
    }

    // --- Sources ---
    public Map listSources(int pageSize, String pageToken) throws IOException, InterruptedException {
        String path = "/sources?pageSize=" + pageSize + (pageToken != null ? "&pageToken=" + pageToken : "");
        return sendRequest("GET", path, null, Map.class);
    }

    public Map getSource(String sourceId) throws IOException, InterruptedException {
        return sendRequest("GET", "/sources/" + sourceId, null, Map.class);
    }

    // --- Sessions ---
    public Map listSessions(int pageSize, String pageToken) throws IOException, InterruptedException {
        String path = "/sessions?pageSize=" + pageSize + (pageToken != null ? "&pageToken=" + pageToken : "");
        return sendRequest("GET", path, null, Map.class);
    }

    public Map getSession(String sessionId) throws IOException, InterruptedException {
        return sendRequest("GET", "/sessions/" + sessionId, null, Map.class);
    }

    public Map createSession(String owner, String repo, String prompt, String branch) throws IOException, InterruptedException {
        Map<String, Object> githubRepo = new HashMap<>();
        githubRepo.put("owner", owner);
        githubRepo.put("repo", repo);
        Map<String, String> displayName = new HashMap<>();
        displayName.put("displayName", branch);
        githubRepo.put("defaultBranch", displayName);

        Map<String, Object> source = new HashMap<>();
        source.put("githubRepo", githubRepo);

        Map<String, Object> payload = new HashMap<>();
        payload.put("source", source);
        payload.put("prompt", prompt);

        return sendRequest("POST", "/sessions", payload, Map.class);
    }

    public Map approvePlan(String sessionId) throws IOException, InterruptedException {
        return sendRequest("POST", "/sessions/" + sessionId + ":approvePlan", null, Map.class);
    }

    public Map sendMessage(String sessionId, String text) throws IOException, InterruptedException {
        Map<String, String> payload = new HashMap<>();
        payload.put("text", text);
        return sendRequest("POST", "/sessions/" + sessionId + ":sendMessage", payload, Map.class);
    }

    // --- Activities ---
    public Map listActivities(String sessionId, int pageSize, String pageToken) throws IOException, InterruptedException {
        String path = "/sessions/" + sessionId + "/activities?pageSize=" + pageSize + (pageToken != null ? "&pageToken=" + pageToken : "");
        return sendRequest("GET", path, null, Map.class);
    }

    public Map getActivity(String sessionId, String activityId) throws IOException, InterruptedException {
        return sendRequest("GET", "/sessions/" + sessionId + "/activities/" + activityId, null, Map.class);
    }
}
