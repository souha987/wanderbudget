package com.wanderbudget.controller;

import com.wanderbudget.dto.VoyageBudgetSummaryDto;
import com.wanderbudget.model.Voyage;
import com.wanderbudget.service.VoyageBudgetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Contrôleur REST pour la gestion des voyages et le suivi budgétaire.
 * Service Interne 1 : VoyageBudgetService
 */
@RestController
@RequestMapping("/api/voyages")
@RequiredArgsConstructor
public class VoyageController {

    private final VoyageBudgetService voyageBudgetService;

    // GET /api/voyages — Liste tous les voyages
    @GetMapping
    public ResponseEntity<List<Voyage>> getAllVoyages() {
        return ResponseEntity.ok(voyageBudgetService.getAllVoyages());
    }

    // GET /api/voyages/{id} — Détail d'un voyage
    @GetMapping("/{id}")
    public ResponseEntity<Voyage> getVoyageById(@PathVariable Long id) {
        return voyageBudgetService.getVoyageById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/voyages/{id}/budget — Synthèse budgétaire (Solde restant, seuils, alertes)
    @GetMapping("/{id}/budget")
    public ResponseEntity<VoyageBudgetSummaryDto> getBudgetSummary(@PathVariable Long id) {
        return voyageBudgetService.getBudgetSummary(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/voyages — Créer un voyage
    @PostMapping
    public ResponseEntity<Voyage> createVoyage(@RequestBody Voyage voyage) {
        Voyage nouveau = voyageBudgetService.createVoyage(voyage);
        return ResponseEntity.status(HttpStatus.CREATED).body(nouveau);
    }

    // PUT /api/voyages/{id} — Modifier un voyage
    @PutMapping("/{id}")
    public ResponseEntity<Voyage> updateVoyage(@PathVariable Long id,
                                                @RequestBody Voyage voyage) {
        return voyageBudgetService.updateVoyage(id, voyage)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/voyages/{id} — Supprimer un voyage
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVoyage(@PathVariable Long id) {
        if (voyageBudgetService.deleteVoyage(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
