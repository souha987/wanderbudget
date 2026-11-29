package com.wanderbudget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TravelPlanEstimationDto {
    private String destination;
    private Integer dureeJours;
    private Integer nombreVoyageurs;
    private String styleVoyage;
    private String deviseLocale;
    private Double tauxTND;
    private Double budgetEstimeTotalTND;
    private Double budgetJournalierMoyenTND;
    private BudgetVentilationDto ventilation;
    private String conditionMeteoResume;
    private List<PlaceDto> lieuxRecommandes;
    private String avisFinancier;
    private String statutBudgetaire; // "EQUILIBRE", "SOUS_ESTIME", "GENEREUX"
}
