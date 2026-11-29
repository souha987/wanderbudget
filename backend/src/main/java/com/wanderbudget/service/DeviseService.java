package com.wanderbudget.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class DeviseService {

    private final RestTemplate restTemplate;

    private static final String ER_API_URL = "https://open.er-api.com/v6/latest/TND";

    // Cache mémoire des taux ER-API avec durée de validité (1 heure)
    private static Map<String, Object> cachedRates = null;
    private static long lastFetchTime = 0;
    private static final long CACHE_DURATION_MS = 3600 * 1000; // 1h

    // Référentiel des devises majeures avec symboles et libellés
    public static final List<Map<String, String>> DEVISES_POPULAIRES = List.of(
            Map.of("code", "EUR", "nom", "Euro", "symbole", "€", "drapeau", "🇪🇺"),
            Map.of("code", "USD", "nom", "Dollar Américain", "symbole", "$", "drapeau", "🇺🇸"),
            Map.of("code", "GBP", "nom", "Livre Sterling", "symbole", "£", "drapeau", "🇬🇧"),
            Map.of("code", "MAD", "nom", "Dirham Marocain", "symbole", "DH", "drapeau", "🇲🇦"),
            Map.of("code", "SAR", "nom", "Riyal Saoudien", "symbole", "SAR", "drapeau", "🇸🇦"),
            Map.of("code", "AED", "nom", "Dirham des Émirats", "symbole", "AED", "drapeau", "🇦🇪"),
            Map.of("code", "TRY", "nom", "Livre Turque", "symbole", "₺", "drapeau", "🇹🇷"),
            Map.of("code", "JPY", "nom", "Yen Japonais", "symbole", "¥", "drapeau", "🇯🇵"),
            Map.of("code", "CAD", "nom", "Dollar Canadien", "symbole", "C$", "drapeau", "🇨🇦"),
            Map.of("code", "CHF", "nom", "Franc Suisse", "symbole", "CHF", "drapeau", "🇨🇭"),
            Map.of("code", "DZD", "nom", "Dinar Algérien", "symbole", "DA", "drapeau", "🇩🇿"),
            Map.of("code", "QAR", "nom", "Riyal Qatari", "symbole", "QAR", "drapeau", "🇶🇦")
    );

    /**
     * Convertit un montant en TND vers la devise sélectionnée par l'utilisateur.
     * Service Externe 2 : ExchangeRate-API (ER-API)
     */
    public Map<String, Object> convertirBudget(Double montantTND, String deviseCible) {
        if (montantTND == null) {
            montantTND = 0.0;
        }

        String targetDevise = (deviseCible != null && !deviseCible.trim().isEmpty())
                ? deviseCible.trim().toUpperCase()
                : "EUR";

        Map<String, Object> rates = getRatesWithCache();

        Map<String, Object> resultat = new HashMap<>();
        resultat.put("montantTND", montantTND);
        resultat.put("deviseCible", targetDevise);

        // Récupérer le nom et le symbole
        String nomDevise = getDeviseNom(targetDevise);
        String symboleDevise = getDeviseSymbole(targetDevise);
        resultat.put("nomDevise", nomDevise);
        resultat.put("symboleDevise", symboleDevise);

        double taux = 0.30;
        if (rates != null && rates.containsKey(targetDevise)) {
            try {
                taux = Double.parseDouble(rates.get(targetDevise).toString());
            } catch (Exception ignored) {}
        } else {
            taux = getFallbackRate(targetDevise);
        }

        double montantConverti = Math.round(montantTND * taux * 100.0) / 100.0;
        double tauxInverse = (taux > 0) ? Math.round((1.0 / taux) * 1000.0) / 1000.0 : 0.0;

        resultat.put("tauxDirect", Math.round(taux * 10000.0) / 10000.0);
        resultat.put("tauxInverse", tauxInverse);
        resultat.put("montantConverti", montantConverti);

        // Rétrocompatibilité avec les 4 devises classiques
        resultat.put("EUR", convertir(montantTND, rates, "EUR"));
        resultat.put("USD", convertir(montantTND, rates, "USD"));
        resultat.put("GBP", convertir(montantTND, rates, "GBP"));
        resultat.put("MAD", convertir(montantTND, rates, "MAD"));

        resultat.put("devisesDisponibles", DEVISES_POPULAIRES);
        resultat.put("lastUpdate", (cachedRates != null && cachedRates.containsKey("time_last_update_utc"))
                ? cachedRates.get("time_last_update_utc")
                : "Taux officiel ER-API direct");

        return resultat;
    }

    public Map<String, Object> convertirBudget(Double montantTND) {
        return convertirBudget(montantTND, "EUR");
    }

    @SuppressWarnings("unchecked")
    private synchronized Map<String, Object> getRatesWithCache() {
        long now = System.currentTimeMillis();
        if (cachedRates != null && (now - lastFetchTime) < CACHE_DURATION_MS) {
            return (Map<String, Object>) cachedRates.get("rates");
        }

        try {
            Map<String, Object> apiResponse = restTemplate.getForObject(ER_API_URL, Map.class);
            if (apiResponse != null && apiResponse.containsKey("rates")) {
                cachedRates = apiResponse;
                lastFetchTime = now;
                return (Map<String, Object>) apiResponse.get("rates");
            }
        } catch (Exception e) {
            log.warn("Erreur API devises ER-API (recours au cache ou fallback) : {}", e.getMessage());
        }

        if (cachedRates != null && cachedRates.containsKey("rates")) {
            return (Map<String, Object>) cachedRates.get("rates");
        }

        return getFallbackRatesMap();
    }

    private Double convertir(Double montant, Map<String, Object> rates, String devise) {
        if (rates != null && rates.containsKey(devise)) {
            try {
                double taux = Double.parseDouble(rates.get(devise).toString());
                return Math.round(montant * taux * 100.0) / 100.0;
            } catch (Exception ignored) {}
        }
        double fallback = getFallbackRate(devise);
        return Math.round(montant * fallback * 100.0) / 100.0;
    }

    private double getFallbackRate(String devise) {
        return switch (devise) {
            case "EUR" -> 0.30;
            case "USD" -> 0.32;
            case "GBP" -> 0.25;
            case "MAD" -> 3.25;
            case "SAR" -> 1.21;
            case "AED" -> 1.18;
            case "TRY" -> 10.50;
            case "JPY" -> 49.50;
            case "CAD" -> 0.44;
            case "CHF" -> 0.29;
            case "DZD" -> 43.10;
            case "QAR" -> 1.17;
            default -> 0.30;
        };
    }

    private String getDeviseNom(String devise) {
        for (Map<String, String> d : DEVISES_POPULAIRES) {
            if (d.get("code").equalsIgnoreCase(devise)) {
                return d.get("nom");
            }
        }
        return devise;
    }

    private String getDeviseSymbole(String devise) {
        for (Map<String, String> d : DEVISES_POPULAIRES) {
            if (d.get("code").equalsIgnoreCase(devise)) {
                return d.get("symbole");
            }
        }
        return devise;
    }

    private Map<String, Object> getFallbackRatesMap() {
        Map<String, Object> fallback = new HashMap<>();
        fallback.put("EUR", 0.30);
        fallback.put("USD", 0.32);
        fallback.put("GBP", 0.25);
        fallback.put("MAD", 3.25);
        fallback.put("SAR", 1.21);
        fallback.put("AED", 1.18);
        fallback.put("TRY", 10.50);
        fallback.put("JPY", 49.50);
        fallback.put("CAD", 0.44);
        fallback.put("CHF", 0.29);
        fallback.put("DZD", 43.10);
        fallback.put("QAR", 1.17);
        return fallback;
    }
}
