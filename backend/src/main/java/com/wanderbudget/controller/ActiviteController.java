package com.wanderbudget.controller;

import com.wanderbudget.model.Activite;
import com.wanderbudget.service.ActiviteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/voyages/{voyageId}/activites")
@RequiredArgsConstructor
public class ActiviteController {

    private final ActiviteService activiteService;

    // GET /api/voyages/{voyageId}/activites — Lister les activités d'un voyage
    @GetMapping
    public ResponseEntity<List<Activite>> getActivites(@PathVariable Long voyageId) {
        return ResponseEntity.ok(activiteService.getActivitesByVoyage(voyageId));
    }

    // POST /api/voyages/{voyageId}/activites — Ajouter une activité
    @PostMapping
    public ResponseEntity<Activite> addActivite(@PathVariable Long voyageId,
                                                 @RequestBody Activite activite) {
        return activiteService.addActivite(voyageId, activite)
                .map(a -> ResponseEntity.status(HttpStatus.CREATED).body(a))
                .orElse(ResponseEntity.notFound().build());
    }

    // PUT /api/voyages/{voyageId}/activites/{id} — Modifier ou déplacer une activité vers un autre jour
    @PutMapping("/{id}")
    public ResponseEntity<Activite> updateActivite(@PathVariable Long voyageId,
                                                    @PathVariable Long id,
                                                    @RequestBody Activite activite) {
        return activiteService.updateActivite(id, activite)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/voyages/{voyageId}/activites/{id} — Supprimer une activité
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteActivite(@PathVariable Long voyageId,
                                                @PathVariable Long id) {
        if (activiteService.deleteActivite(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}

