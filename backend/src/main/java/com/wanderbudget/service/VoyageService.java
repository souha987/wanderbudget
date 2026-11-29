package com.wanderbudget.service;

import com.wanderbudget.dto.VoyageBudgetSummaryDto;
import com.wanderbudget.model.Voyage;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service de compatibilité déléguant directement au VoyageBudgetService.
 */
@Service
@RequiredArgsConstructor
public class VoyageService {

    private final VoyageBudgetService voyageBudgetService;

    public List<Voyage> getAllVoyages() {
        return voyageBudgetService.getAllVoyages();
    }

    public Optional<Voyage> getVoyageById(Long id) {
        return voyageBudgetService.getVoyageById(id);
    }

    public Voyage createVoyage(Voyage voyage) {
        return voyageBudgetService.createVoyage(voyage);
    }

    public Optional<Voyage> updateVoyage(Long id, Voyage voyageMaj) {
        return voyageBudgetService.updateVoyage(id, voyageMaj);
    }

    public boolean deleteVoyage(Long id) {
        return voyageBudgetService.deleteVoyage(id);
    }

    public Optional<VoyageBudgetSummaryDto> getBudgetSummary(Long id) {
        return voyageBudgetService.getBudgetSummary(id);
    }
}
