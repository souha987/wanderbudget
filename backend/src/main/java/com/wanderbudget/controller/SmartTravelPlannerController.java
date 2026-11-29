package com.wanderbudget.controller;

import com.wanderbudget.dto.TravelPlanEstimationDto;
import com.wanderbudget.dto.TravelPlanRequest;
import com.wanderbudget.dto.VoyageOrchestratedPlanDto;
import com.wanderbudget.service.SmartTravelPlannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Contrôleur REST pour le Service Composite SmartTravelPlannerService
 * Endpoint : /api/planner/estimate
 */
@RestController
@RequestMapping("/api/planner")
@RequiredArgsConstructor
public class SmartTravelPlannerController {

    private final SmartTravelPlannerService smartTravelPlannerService;

    /**
     * POST /api/planner/estimate
     * Prend une requête complète et retourne la synthèse orchestrée.
     */
    @PostMapping("/estimate")
    public ResponseEntity<TravelPlanEstimationDto> estimatePlanPost(@RequestBody TravelPlanRequest request) {
        TravelPlanEstimationDto dto = smartTravelPlannerService.generateSmartPlan(request);
        return ResponseEntity.ok(dto);
    }

    /**
     * GET /api/planner/estimate?destination=Istanbul&jours=5&style=STANDARD&voyageurs=2
     * Pour invocation rapide en GET.
     */
    @GetMapping("/estimate")
    public ResponseEntity<TravelPlanEstimationDto> estimatePlanGet(
            @RequestParam(required = false, defaultValue = "Rome") String destination,
            @RequestParam(required = false, defaultValue = "5") Integer jours,
            @RequestParam(required = false, defaultValue = "2") Integer voyageurs,
            @RequestParam(required = false, defaultValue = "STANDARD") String style,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon,
            @RequestParam(required = false, defaultValue = "all") String categorie,
            @RequestParam(required = false) Double budgetPrevu
    ) {
        TravelPlanRequest req = TravelPlanRequest.builder()
                .destination(destination)
                .nombreJours(jours)
                .nombreVoyageurs(voyageurs)
                .styleVoyage(style)
                .latitude(lat)
                .longitude(lon)
                .categorieLieux(categorie)
                .budgetPrevuTND(budgetPrevu)
                .build();

        TravelPlanEstimationDto dto = smartTravelPlannerService.generateSmartPlan(req);
        return ResponseEntity.ok(dto);
    }

    /**
     * GET /api/planner/voyage/{id}?style=STANDARD&devise=EUR&categorie=all
     * Orchestre un voyage enregistré complet en appelant VoyageBudgetService + les 4 services externes.
     */
    @GetMapping("/voyage/{id}")
    public ResponseEntity<VoyageOrchestratedPlanDto> getOrchestratedVoyagePlan(
            @PathVariable Long id,
            @RequestParam(required = false, defaultValue = "STANDARD") String style,
            @RequestParam(required = false, defaultValue = "EUR") String devise,
            @RequestParam(required = false, defaultValue = "all") String categorie
    ) {
        return smartTravelPlannerService.orchestrateVoyagePlan(id, style, devise, categorie)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
