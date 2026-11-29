package com.wanderbudget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TravelPlanRequest {
    private String destination;
    private Double latitude;
    private Double longitude;
    private Integer nombreJours;
    private Integer nombreVoyageurs;
    private String styleVoyage; // "ECO", "STANDARD", "CONFORT"
    private String categorieLieux; // "pharmacy", "restaurant", "bank", "attraction", "all"
    private Double budgetPrevuTND; // Optionnel : budget alloué par le voyageur pour comparaison
}
