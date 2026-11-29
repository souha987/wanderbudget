package com.wanderbudget.dto;

import com.wanderbudget.model.Voyage;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * Réponse composite complète produite par SmartTravelPlannerService (Orchestrateur SOA)
 * en agrégeant VoyageBudgetService (Service Interne 1) et les 4 Services Externes.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VoyageOrchestratedPlanDto {
    private Voyage voyage;
    private VoyageBudgetSummaryDto budgetSummary;
    private TravelPlanEstimationDto estimation;
    private Map<String, Object> wiki;
    private Map<String, Object> meteo;
    private Map<String, Object> devise;
    private List<PlaceDto> places;
}
