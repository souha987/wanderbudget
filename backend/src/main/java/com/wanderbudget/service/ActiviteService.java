package com.wanderbudget.service;

import com.wanderbudget.model.Activite;
import com.wanderbudget.model.Voyage;
import com.wanderbudget.repository.ActiviteRepository;
import com.wanderbudget.repository.VoyageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ActiviteService {

    private final ActiviteRepository activiteRepository;
    private final VoyageRepository voyageRepository;

    // Lister les activités d'un voyage, triées par jour
    public List<Activite> getActivitesByVoyage(Long voyageId) {
        return activiteRepository.findByVoyageIdOrderByJourAsc(voyageId);
    }

    // Ajouter une activité à un voyage
    public Optional<Activite> addActivite(Long voyageId, Activite activite) {
        Optional<Voyage> voyageOpt = voyageRepository.findById(voyageId);
        if (voyageOpt.isEmpty()) {
            return Optional.empty();
        }
        Voyage voyage = voyageOpt.get();
        activite.setVoyage(voyage);

        // Validation et calcul automatique du coût
        int participants = (activite.getNbParticipants() != null && activite.getNbParticipants() > 0)
                ? activite.getNbParticipants()
                : (voyage.getNbVoyageurs() != null ? voyage.getNbVoyageurs() : 1);
        activite.setNbParticipants(participants);

        if (activite.getCategorie() == null || activite.getCategorie().isBlank()) {
            activite.setCategorie("MONUMENT");
        }

        if (activite.getPrixUnitaire() != null && activite.getPrixUnitaire() > 0) {
            activite.setCoutEstime(activite.getPrixUnitaire() * participants);
        } else if (activite.getCoutEstime() != null && activite.getCoutEstime() > 0) {
            activite.setPrixUnitaire(Math.round((activite.getCoutEstime() / participants) * 100.0) / 100.0);
        } else {
            activite.setPrixUnitaire(0.0);
            activite.setCoutEstime(0.0);
        }

        return Optional.of(activiteRepository.save(activite));
    }

    // Mettre à jour une activité existante (changer le jour, le titre, les participants, etc.)
    public Optional<Activite> updateActivite(Long id, Activite maj) {
        return activiteRepository.findById(id).map(act -> {
            if (maj.getJour() != null && maj.getJour() > 0) {
                act.setJour(maj.getJour());
            }
            if (maj.getTitre() != null && !maj.getTitre().isBlank()) {
                act.setTitre(maj.getTitre());
            }
            if (maj.getLieu() != null) {
                act.setLieu(maj.getLieu());
            }
            if (maj.getQuartier() != null) {
                act.setQuartier(maj.getQuartier());
            }
            if (maj.getCategorie() != null && !maj.getCategorie().isBlank()) {
                act.setCategorie(maj.getCategorie());
            }
            if (maj.getNbParticipants() != null && maj.getNbParticipants() > 0) {
                act.setNbParticipants(maj.getNbParticipants());
            }
            if (maj.getPrixUnitaire() != null && maj.getPrixUnitaire() >= 0) {
                act.setPrixUnitaire(maj.getPrixUnitaire());
            }

            int part = (act.getNbParticipants() != null && act.getNbParticipants() > 0) ? act.getNbParticipants() : 1;
            double prix = (act.getPrixUnitaire() != null) ? act.getPrixUnitaire() : 0.0;
            act.setCoutEstime(Math.round(prix * part * 100.0) / 100.0);

            return activiteRepository.save(act);
        });
    }

    // Supprimer une activité
    public boolean deleteActivite(Long id) {
        if (activiteRepository.existsById(id)) {
            activiteRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
