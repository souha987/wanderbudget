package com.wanderbudget.service;

import com.wanderbudget.dto.VoyageBudgetSummaryDto;
import com.wanderbudget.model.Activite;
import com.wanderbudget.model.Voyage;
import com.wanderbudget.repository.ActiviteRepository;
import com.wanderbudget.repository.VoyageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;

/**
 * Service Interne Développé 1 : VoyageBudgetService
 * - Responsabilités SOA :
 *   1. CRUD complet Voyages & Activités / Dépenses
 *   2. Calcul métier du solde restant : Solde = BudgetInitial - Somme(CoutActivités)
 *   3. Déclenchement automatique des alertes de surcoût (Code Vert / Orange / Rouge)
 *   4. Résolution automatique des coordonnées géographiques si omises
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class VoyageBudgetService {

    private final VoyageRepository voyageRepository;
    private final ActiviteRepository activiteRepository;

    // Répertoire géospatial mondial pour résolution automatique des coordonnées
    private static final Map<String, double[]> COORDONNEES_MONDIALES = Map.ofEntries(
            Map.entry("paris", new double[]{48.8566, 2.3522}),
            Map.entry("rome", new double[]{41.9028, 12.4964}),
            Map.entry("kyoto", new double[]{35.0116, 135.7681}),
            Map.entry("tokyo", new double[]{35.6762, 139.6503}),
            Map.entry("istanbul", new double[]{41.0082, 28.9784}),
            Map.entry("madrid", new double[]{40.4168, -3.7038}),
            Map.entry("barcelone", new double[]{41.3879, 2.1699}),
            Map.entry("londres", new double[]{51.5074, -0.1278}),
            Map.entry("tunis", new double[]{36.8065, 10.1815}),
            Map.entry("dubai", new double[]{25.2048, 55.2708}),
            Map.entry("dubaï", new double[]{25.2048, 55.2708}),
            Map.entry("new york", new double[]{40.7128, -74.0060}),
            Map.entry("santorin", new double[]{36.3932, 25.4615}),
            Map.entry("bali", new double[]{-8.4095, 115.1889}),
            Map.entry("amsterdam", new double[]{52.3676, 4.9041}),
            Map.entry("athenes", new double[]{37.9838, 23.7275}),
            Map.entry("athènes", new double[]{37.9838, 23.7275}),
            Map.entry("bangkok", new double[]{13.7563, 100.5018}),
            Map.entry("berlin", new double[]{52.5200, 13.4050}),
            Map.entry("le caire", new double[]{30.0444, 31.2357}),
            Map.entry("le cap", new double[]{-33.9249, 18.4241}),
            Map.entry("casablanca", new double[]{33.5731, -7.5898}),
            Map.entry("florence", new double[]{43.7696, 11.2558}),
            Map.entry("lisbonne", new double[]{38.7223, -9.1393}),
            Map.entry("marrakech", new double[]{31.6295, -7.9811}),
            Map.entry("montreal", new double[]{45.5017, -73.5673}),
            Map.entry("montréal", new double[]{45.5017, -73.5673}),
            Map.entry("prague", new double[]{50.0755, 14.4378}),
            Map.entry("rio de janeiro", new double[]{-22.9068, -43.1729}),
            Map.entry("seoul", new double[]{37.5665, 126.9780}),
            Map.entry("séoul", new double[]{37.5665, 126.9780}),
            Map.entry("singapour", new double[]{1.3521, 103.8198}),
            Map.entry("sydney", new double[]{-33.8688, 151.2093}),
            Map.entry("venise", new double[]{45.4408, 12.3155}),
            Map.entry("vienne", new double[]{48.2082, 16.3738}),
            Map.entry("los angeles", new double[]{34.0522, -118.2437})
    );

    public List<Voyage> getAllVoyages() {
        return voyageRepository.findAll();
    }

    public Optional<Voyage> getVoyageById(Long id) {
        return voyageRepository.findById(id);
    }

    public Voyage createVoyage(Voyage voyage) {
        completerDonneesVoyage(voyage);
        if (voyage.getActivites() != null) {
            voyage.getActivites().forEach(a -> {
                a.setVoyage(voyage);
                if (a.getCategorie() == null || a.getCategorie().isBlank()) {
                    a.setCategorie("MONUMENT");
                }
                if (a.getCoutEstime() == null || a.getCoutEstime() <= 0) {
                    double prix = (a.getPrixUnitaire() != null) ? a.getPrixUnitaire() : 0.0;
                    int nb = (a.getNbParticipants() != null && a.getNbParticipants() > 0) ? a.getNbParticipants() : (voyage.getNbVoyageurs() != null ? voyage.getNbVoyageurs() : 1);
                    a.setCoutEstime(prix * nb);
                }
            });
        }
        return voyageRepository.save(voyage);
    }

    public Optional<Voyage> updateVoyage(Long id, Voyage voyageMaj) {
        return voyageRepository.findById(id).map(voyage -> {
            voyage.setDestination(voyageMaj.getDestination());
            voyage.setDateDepart(voyageMaj.getDateDepart());
            voyage.setDateRetour(voyageMaj.getDateRetour());
            voyage.setBudgetTND(voyageMaj.getBudgetTND());
            voyage.setNbVoyageurs(voyageMaj.getNbVoyageurs());

            // Si les coordonnées sont fournies, on les prend, sinon on les résout automatiquement
            if (voyageMaj.getLatitude() != null && voyageMaj.getLongitude() != null &&
                voyageMaj.getLatitude() != 0.0 && voyageMaj.getLongitude() != 0.0) {
                voyage.setLatitude(voyageMaj.getLatitude());
                voyage.setLongitude(voyageMaj.getLongitude());
            } else {
                double[] coords = resoudreCoordonnees(voyageMaj.getDestination());
                voyage.setLatitude(coords[0]);
                voyage.setLongitude(coords[1]);
            }

            // Mise à jour des activités si fournies
            if (voyageMaj.getActivites() != null && !voyageMaj.getActivites().isEmpty()) {
                voyage.getActivites().clear();
                voyageMaj.getActivites().forEach(a -> {
                    a.setVoyage(voyage);
                    if (a.getCategorie() == null || a.getCategorie().isBlank()) {
                        a.setCategorie("MONUMENT");
                    }
                    if (a.getCoutEstime() == null || a.getCoutEstime() <= 0) {
                        double prix = (a.getPrixUnitaire() != null) ? a.getPrixUnitaire() : 0.0;
                        int nb = (a.getNbParticipants() != null && a.getNbParticipants() > 0) ? a.getNbParticipants() : (voyage.getNbVoyageurs() != null ? voyage.getNbVoyageurs() : 1);
                        a.setCoutEstime(prix * nb);
                    }
                    voyage.getActivites().add(a);
                });
            }

            return voyageRepository.save(voyage);
        });
    }

    public boolean deleteVoyage(Long id) {
        if (voyageRepository.existsById(id)) {
            voyageRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Calcule la synthèse budgétaire d'un voyage avec solde restant et code alerte.
     */
    public Optional<VoyageBudgetSummaryDto> getBudgetSummary(Long voyageId) {
        return voyageRepository.findById(voyageId).map(voyage -> {
            List<Activite> activites = activiteRepository.findByVoyageIdOrderByJourAsc(voyageId);

            double budgetTotal = (voyage.getBudgetTND() != null) ? voyage.getBudgetTND() : 0.0;
            double totalDepenses = activites.stream()
                    .mapToDouble(a -> {
                        if (a.getCoutEstime() != null && a.getCoutEstime() > 0) {
                            return a.getCoutEstime();
                        }
                        double prix = (a.getPrixUnitaire() != null) ? a.getPrixUnitaire() : 0.0;
                        int nb = (a.getNbParticipants() != null && a.getNbParticipants() > 0) ? a.getNbParticipants() : 1;
                        return prix * nb;
                    })
                    .sum();

            double soldeRestant = budgetTotal - totalDepenses;
            double pctConsomme = (budgetTotal > 0) ? Math.round((totalDepenses / budgetTotal) * 1000.0) / 10.0 : 0.0;

            String codeAlerte;
            String messageAlerte;

            if (soldeRestant < 0) {
                codeAlerte = "ROUGE";
                messageAlerte = String.format("Alerte de surconsommation budgétaire ! Vous avez dépassé votre budget alloué de %.2f TND (%.1f%% consommé).",
                        Math.abs(soldeRestant), pctConsomme);
            } else if (pctConsomme >= 80.0) {
                codeAlerte = "ORANGE";
                messageAlerte = String.format("Attention au seuil critique : %.1f%% de votre budget est déjà engagé. Il vous reste %.2f TND.",
                        pctConsomme, soldeRestant);
            } else {
                codeAlerte = "VERT";
                messageAlerte = String.format("Budget parfaitement maîtrisé. Solde disponible de %.2f TND (%.1f%% engagé).",
                        soldeRestant, pctConsomme);
            }

            return VoyageBudgetSummaryDto.builder()
                    .voyageId(voyage.getId())
                    .destination(voyage.getDestination())
                    .budgetTotalTND(budgetTotal)
                    .totalDepensesTND(Math.round(totalDepenses * 100.0) / 100.0)
                    .soldeRestantTND(Math.round(soldeRestant * 100.0) / 100.0)
                    .pourcentageConsomme(pctConsomme)
                    .nbActivites(activites.size())
                    .alerteCode(codeAlerte)
                    .alerteMessage(messageAlerte)
                    .build();
        });
    }

    private void completerDonneesVoyage(Voyage voyage) {
        if (voyage.getLatitude() == null || voyage.getLongitude() == null ||
            (voyage.getLatitude() == 0.0 && voyage.getLongitude() == 0.0)) {
            double[] coords = resoudreCoordonnees(voyage.getDestination());
            voyage.setLatitude(coords[0]);
            voyage.setLongitude(coords[1]);
        }
    }

    private double[] resoudreCoordonnees(String destination) {
        if (destination == null || destination.isBlank()) {
            return new double[]{48.8566, 2.3522}; // Paris par défaut
        }
        String destLower = destination.toLowerCase(Locale.ROOT).trim();
        for (Map.Entry<String, double[]> entry : COORDONNEES_MONDIALES.entrySet()) {
            if (destLower.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        return new double[]{48.8566, 2.3522};
    }
}
