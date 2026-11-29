package com.wanderbudget.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.util.Collections;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class MeteoService {

    private final RestTemplate restTemplate;

    private static final String OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast";

    /**
     * Récupère les prévisions météo pour une destination et une période données.
     * API : Open-Meteo (gratuite, sans clé)
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> getMeteo(Double latitude, Double longitude,
                                         LocalDate dateDepart, LocalDate dateRetour) {
        if (latitude == null || longitude == null) {
            return Collections.emptyMap();
        }

        try {
            LocalDate today = LocalDate.now();
            LocalDate maxDate = today.plusDays(15);

            // Si les dates sont dans la plage des 16 jours
            boolean isWithinForecast = dateDepart != null && !dateDepart.isAfter(maxDate) &&
                                       dateRetour != null && !dateRetour.isBefore(today);

            UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(OPEN_METEO_URL)
                    .queryParam("latitude", latitude)
                    .queryParam("longitude", longitude)
                    .queryParam("daily", "temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode")
                    .queryParam("timezone", "auto");

            if (isWithinForecast) {
                LocalDate start = dateDepart.isBefore(today) ? today : dateDepart;
                LocalDate end = dateRetour.isAfter(maxDate) ? maxDate : dateRetour;
                builder.queryParam("start_date", start.toString())
                       .queryParam("end_date", end.toString());
            } else {
                // Si le voyage est dans plus de 16 jours ou dates nulles, on renvoie les prévisions sur les 7 prochains jours
                builder.queryParam("forecast_days", 7);
            }

            return restTemplate.getForObject(builder.toUriString(), Map.class);
        } catch (Exception e) {
            log.error("Erreur lors de la récupération météo: {}", e.getMessage());
            return Map.of("error", "Impossible de récupérer la météo actuellement: " + e.getMessage());
        }
    }
}
