package com.wanderbudget.service;

import com.wanderbudget.dto.BudgetVentilationDto;
import com.wanderbudget.dto.PlaceDto;
import com.wanderbudget.dto.TravelPlanEstimationDto;
import com.wanderbudget.dto.TravelPlanRequest;
import com.wanderbudget.dto.VoyageBudgetSummaryDto;
import com.wanderbudget.dto.VoyageOrchestratedPlanDto;
import com.wanderbudget.model.Voyage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service Interne Développé 2 : SmartTravelPlannerService (Service Composite & Orchestrateur SOA)
 * - Rôle : Cœur de l'architecture SOA.
 * - Orchestre le Service Interne 1 (VoyageBudgetService) et les 4 services externes :
 *   1. VoyageBudgetService (Interne 1) -> Données du voyage, suivi budgétaire & alertes TND
 *   2. MeteoService (Open-Meteo)       -> Météo temps réel & qualification faisabilité
 *   3. DeviseService (ER-API)          -> Cours du Dinar Tunisien (TND) face aux devises cibles
 *   4. PlacesService (Places)          -> Extraction commodités (santé, restauration, banques, culture)
 *   5. WikiService (Wikipedia)         -> Synthèse de destination
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class SmartTravelPlannerService {

    private final VoyageBudgetService voyageBudgetService;
    private final MeteoService meteoService;
    private final DeviseService deviseService;
    private final PlacesService placesService;
    private final WikiService wikiService;

    /**
     * Orchestre les 4 services pour produire un plan prévisionnel intelligent et calibré en TND.
     */
    public TravelPlanEstimationDto generateSmartPlan(TravelPlanRequest req) {
        String destination = (req.getDestination() != null && !req.getDestination().isBlank())
                ? req.getDestination().trim()
                : "Rome";

        int nbJours = (req.getNombreJours() != null && req.getNombreJours() > 0) ? req.getNombreJours() : 5;
        int nbVoyageurs = (req.getNombreVoyageurs() != null && req.getNombreVoyageurs() > 0) ? req.getNombreVoyageurs() : 2;
        String style = (req.getStyleVoyage() != null && !req.getStyleVoyage().isBlank())
                ? req.getStyleVoyage().toUpperCase()
                : "STANDARD";

        // Détection de la devise cible et coefficient de coût par destination
        String deviseLocale = detectLocalCurrency(destination);
        double coutBaseJournalierTND = getBaseDailyCostTND(destination);

        // Multiplicateur selon le style de voyage
        double styleFactor = switch (style) {
            case "ECO" -> 0.70;
            case "CONFORT" -> 1.55;
            default -> 1.00; // STANDARD
        };

        // 1. ORCHESTRATION SERVICE EXT. 2 : Devises ER-API
        Map<String, Object> devises = deviseService.convertirBudget(1000.0);
        double tauxTND = extractExchangeRate(devises, deviseLocale);

        // 2. ORCHESTRATION SERVICE EXT. 1 : Open-Meteo
        Double lat = req.getLatitude();
        Double lon = req.getLongitude();
        if (lat == null || lon == null) {
            double[] coords = getDestinationDefaultCoords(destination);
            lat = coords[0];
            lon = coords[1];
        }

        LocalDate today = LocalDate.now();
        LocalDate retour = today.plusDays(nbJours);
        Map<String, Object> meteo = meteoService.getMeteo(lat, lon, today, retour);
        String conditionMeteoResume = synthesizeMeteo(meteo, destination);

        // 3. ORCHESTRATION SERVICE EXT. 4 : Places & Lieux API
        String cat = (req.getCategorieLieux() != null) ? req.getCategorieLieux() : "all";
        List<PlaceDto> lieux = placesService.getPlaces(destination, cat, lat, lon, 2500);

        // 4. ORCHESTRATION SERVICE EXT. 3 : Wikipedia (Vérification et enrichissement contextuel)
        wikiService.getDestinationInfo(destination);

        return buildEstimation(destination, nbJours, nbVoyageurs, style, deviseLocale,
                coutBaseJournalierTND, styleFactor, tauxTND, conditionMeteoResume, lieux, req.getBudgetPrevuTND());
    }

    /**
     * Orchestre un voyage enregistré complet : appelle VoyageBudgetService (Service Interne 1)
     * et les 4 services externes en une seule opération SOA.
     */
    public Optional<VoyageOrchestratedPlanDto> orchestrateVoyagePlan(Long voyageId, String styleParam,
                                                                     String deviseCible, String categorieLieux) {
        Optional<Voyage> voyageOpt = voyageBudgetService.getVoyageById(voyageId);
        if (voyageOpt.isEmpty()) {
            return Optional.empty();
        }

        Voyage voyage = voyageOpt.get();
        VoyageBudgetSummaryDto budgetSummary = voyageBudgetService.getBudgetSummary(voyageId).orElse(null);

        String destination = (voyage.getDestination() != null && !voyage.getDestination().isBlank())
                ? voyage.getDestination().trim()
                : "Rome";
        int nbJours = 5;
        if (voyage.getDateDepart() != null && voyage.getDateRetour() != null) {
            long days = ChronoUnit.DAYS.between(voyage.getDateDepart(), voyage.getDateRetour()) + 1;
            nbJours = (int) Math.max(1, Math.min(days, 30));
        }
        int nbVoyageurs = (voyage.getNbVoyageurs() != null && voyage.getNbVoyageurs() > 0)
                ? voyage.getNbVoyageurs() : 2;
        String style = (styleParam != null && !styleParam.isBlank()) ? styleParam.toUpperCase() : "STANDARD";
        String targetDevise = (deviseCible != null && !deviseCible.isBlank()) ? deviseCible.toUpperCase() : "EUR";
        String cat = (categorieLieux != null && !categorieLieux.isBlank()) ? categorieLieux : "all";

        Double lat = voyage.getLatitude();
        Double lon = voyage.getLongitude();
        if (lat == null || lon == null || (lat == 0.0 && lon == 0.0)) {
            double[] coords = getDestinationDefaultCoords(destination);
            lat = coords[0];
            lon = coords[1];
        }

        // Orchestration des 4 services externes
        Map<String, Object> devise = deviseService.convertirBudget(voyage.getBudgetTND(), targetDevise);
        Map<String, Object> meteo = meteoService.getMeteo(lat, lon, voyage.getDateDepart(), voyage.getDateRetour());
        List<PlaceDto> places = placesService.getPlaces(destination, cat, lat, lon, 2500);
        Map<String, Object> wiki = wikiService.getDestinationInfo(destination);

        String deviseLocale = detectLocalCurrency(destination);
        double coutBaseJournalierTND = getBaseDailyCostTND(destination);
        double styleFactor = getStyleFactor(style);
        double tauxTND = extractExchangeRate(deviseService.convertirBudget(1000.0), deviseLocale);
        String conditionMeteoResume = synthesizeMeteo(meteo, destination);

        TravelPlanEstimationDto estimation = buildEstimation(destination, nbJours, nbVoyageurs, style,
                deviseLocale, coutBaseJournalierTND, styleFactor, tauxTND, conditionMeteoResume,
                places, voyage.getBudgetTND());

        return Optional.of(VoyageOrchestratedPlanDto.builder()
                .voyage(voyage)
                .budgetSummary(budgetSummary)
                .estimation(estimation)
                .wiki(wiki)
                .meteo(meteo)
                .devise(devise)
                .places(places)
                .build());
    }

    private double getStyleFactor(String style) {
        return switch (style) {
            case "ECO" -> 0.70;
            case "CONFORT" -> 1.55;
            default -> 1.00;
        };
    }

    private TravelPlanEstimationDto buildEstimation(String destination, int nbJours, int nbVoyageurs,
                                                    String style, String deviseLocale, double coutBaseJournalierTND,
                                                    double styleFactor, double tauxTND, String conditionMeteoResume,
                                                    List<PlaceDto> lieux, Double budgetPrevu) {
        // 5. Calculs financiers métier en Dinars Tunisiens (TND)
        double budgetJournalierMoyen = Math.round(coutBaseJournalierTND * styleFactor * nbVoyageurs * 100.0) / 100.0;
        double budgetTotalEstime = Math.round(budgetJournalierMoyen * nbJours * 100.0) / 100.0;

        // Ventilation par poste de dépense
        double hebergementTND = Math.round(budgetTotalEstime * 0.45 * 100.0) / 100.0;
        double restaurationTND = Math.round(budgetTotalEstime * 0.28 * 100.0) / 100.0;
        double transportTND = Math.round(budgetTotalEstime * 0.12 * 100.0) / 100.0;
        double loisirsEtVisitesTND = Math.round((budgetTotalEstime - (hebergementTND + restaurationTND + transportTND)) * 100.0) / 100.0;

        BudgetVentilationDto ventilation = BudgetVentilationDto.builder()
                .hebergementTND(hebergementTND)
                .restaurationTND(restaurationTND)
                .transportTND(transportTND)
                .loisirsEtVisitesTND(loisirsEtVisitesTND)
                .build();

        // 6. Analyse financière comparative et avis consultatif pour le voyageur tunisien
        String statutBudgetaire;
        String avisFinancier;

        if (budgetPrevu != null && budgetPrevu > 0) {
            double ecart = budgetPrevu - budgetTotalEstime;
            double margePct = (ecart / budgetTotalEstime) * 100.0;

            if (margePct < -15.0) {
                statutBudgetaire = "SOUS_ESTIME";
                avisFinancier = String.format(
                        "Budget prévisionnel insuffisant (déficit de %.0f TND). Pour un séjour %s de %d jours à %s pour %d voyageur(s), prévoyez au minimum %.0f TND pour couvrir l'hébergement et la restauration sans imprévus.",
                        Math.abs(ecart), style, nbJours, destination, nbVoyageurs, budgetTotalEstime);
            } else if (margePct > 20.0) {
                statutBudgetaire = "GENEREUX";
                avisFinancier = String.format(
                        "Budget très confortable (excédent estimé de +%.0f TND). Vous disposez d'une marge généreuse pour des excursions d'exception ou des achats souvenirs à %s.",
                        ecart, destination);
            } else {
                statutBudgetaire = "EQUILIBRE";
                avisFinancier = String.format(
                        "Budget parfaitement dimensionné pour un séjour %s à %s. La ventilation permet de respecter le plafond de l'allocation touristique en devises.",
                        style, destination);
            }
        } else {
            statutBudgetaire = "EQUILIBRE";
            avisFinancier = String.format(
                    "Ce plan budgétaire de %.2f TND (%.2f TND/jour) est optimisé pour %d voyageur(s) en formule %s à %s, couvrant hébergement, repas locaux et entrées de musées.",
                    budgetTotalEstime, budgetJournalierMoyen, nbVoyageurs, style, destination);
        }

        return TravelPlanEstimationDto.builder()
                .destination(destination)
                .dureeJours(nbJours)
                .nombreVoyageurs(nbVoyageurs)
                .styleVoyage(style)
                .deviseLocale(deviseLocale)
                .tauxTND(tauxTND)
                .budgetEstimeTotalTND(budgetTotalEstime)
                .budgetJournalierMoyenTND(budgetJournalierMoyen)
                .ventilation(ventilation)
                .conditionMeteoResume(conditionMeteoResume)
                .lieuxRecommandes(lieux)
                .avisFinancier(avisFinancier)
                .statutBudgetaire(statutBudgetaire)
                .build();
    }

    private String detectLocalCurrency(String destination) {
        String dest = destination.toLowerCase();
        if (dest.contains("paris") || dest.contains("rome") || dest.contains("santorin") || dest.contains("barcelone")) {
            return "EUR";
        }
        if (dest.contains("tokyo") || dest.contains("kyoto")) {
            return "USD"; // Taux d'indexation voyageur
        }
        if (dest.contains("istanbul")) {
            return "EUR";
        }
        if (dest.contains("new york")) {
            return "USD";
        }
        if (dest.contains("marrakech")) {
            return "MAD";
        }
        return "EUR";
    }

    private double extractExchangeRate(Map<String, Object> devises, String devise) {
        if (devises != null && devises.containsKey(devise)) {
            Object val = devises.get(devise);
            if (val instanceof Number) {
                return ((Number) val).doubleValue() / 1000.0; // Taux unitaire par TND
            }
        }
        return 0.30; // Taux indicatif par défaut
    }

    private double getBaseDailyCostTND(String destination) {
        String dest = destination.toLowerCase();
        if (dest.contains("paris") || dest.contains("new york")) return 380.0;
        if (dest.contains("tokyo") || dest.contains("kyoto")) return 350.0;
        if (dest.contains("rome") || dest.contains("barcelone") || dest.contains("santorin")) return 280.0;
        if (dest.contains("istanbul")) return 220.0;
        if (dest.contains("bali")) return 180.0;
        return 250.0;
    }

    private double[] getDestinationDefaultCoords(String destination) {
        String dest = destination.toLowerCase();
        if (dest.contains("kyoto")) return new double[]{35.0116, 135.7681};
        if (dest.contains("tokyo")) return new double[]{35.6762, 139.6503};
        if (dest.contains("paris")) return new double[]{48.8566, 2.3522};
        if (dest.contains("rome")) return new double[]{41.9028, 12.4964};
        if (dest.contains("istanbul")) return new double[]{41.0082, 28.9784};
        if (dest.contains("santorin")) return new double[]{36.3932, 25.4615};
        if (dest.contains("bali")) return new double[]{-8.4095, 115.1889};
        if (dest.contains("barcelone")) return new double[]{41.3879, 2.1699};
        if (dest.contains("new york")) return new double[]{40.7128, -74.006};
        return new double[]{41.9028, 12.4964};
    }

    @SuppressWarnings("unchecked")
    private String synthesizeMeteo(Map<String, Object> meteo, String destination) {
        if (meteo == null || !meteo.containsKey("daily")) {
            return "Prévisions météo clémentes pour " + destination + ", propices aux visites et découvertes.";
        }
        try {
            Map<String, Object> daily = (Map<String, Object>) meteo.get("daily");
            List<Object> maxTemps = (List<Object>) daily.get("temperature_2m_max");
            List<Object> minTemps = (List<Object>) daily.get("temperature_2m_min");
            List<Object> codes = (List<Object>) daily.get("weathercode");

            if (maxTemps != null && !maxTemps.isEmpty()) {
                double max = Double.parseDouble(maxTemps.get(0).toString());
                double min = Double.parseDouble(minTemps.get(0).toString());
                int code = Integer.parseInt(codes.get(0).toString());

                String condition = (code == 0) ? "Ciel ensoleillé et dégagé"
                        : (code <= 3) ? "Éclaircies passagères et temps agréable"
                        : (code <= 65) ? "Passages pluvieux prévus, privilégier les musées"
                        : "Temps variable";

                return String.format("%s (%.1f°C min / %.1f°C max) - Conditions favorables pour l'exploration.",
                        condition, min, max);
            }
        } catch (Exception e) {
            log.warn("Erreur synthèse météo : {}", e.getMessage());
        }
        return "Météo favorable pour un séjour touristique à " + destination + ".";
    }
}
