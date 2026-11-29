package com.wanderbudget.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class WikiService {

    private final RestTemplate restTemplate;

    private static final String WIKI_URL = "https://fr.wikipedia.org/api/rest_v1/page/summary/";

    /**
     * Récupère le résumé et la photo d'une destination via Wikipedia FR.
     * API : Wikipedia REST API
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> getDestinationInfo(String destination) {
        if (destination == null || destination.trim().isEmpty()) {
            return Map.of("titre", "", "extrait", "Destination non renseignée.");
        }

        try {
            String encoded = URLEncoder.encode(destination.trim().replace(" ", "_"), StandardCharsets.UTF_8);
            String url = WIKI_URL + encoded;

            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "WanderBudget/1.0 (contact@wanderbudget.local; educational app)");
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.GET, entity, Map.class);
            Map<String, Object> body = response.getBody();

            if (body != null) {
                Map<String, Object> result = new HashMap<>();
                result.put("titre", body.getOrDefault("title", destination));
                result.put("description", body.getOrDefault("description", ""));
                result.put("extrait", body.getOrDefault("extract", ""));

                if (body.containsKey("thumbnail")) {
                    Map<String, Object> thumbnail = (Map<String, Object>) body.get("thumbnail");
                    result.put("imageUrl", thumbnail.get("source"));
                } else if (body.containsKey("originalimage")) {
                    Map<String, Object> originalImage = (Map<String, Object>) body.get("originalimage");
                    result.put("imageUrl", originalImage.get("source"));
                }
                return result;
            }
        } catch (Exception e) {
            log.warn("Impossible de récupérer les infos Wikipedia pour {}: {}", destination, e.getMessage());
        }

        return Map.of(
                "titre", destination,
                "extrait", "Découvrez " + destination + ", une destination remarquable avec des opportunités uniques à explorer.",
                "description", "Destination de voyage"
        );
    }
}
