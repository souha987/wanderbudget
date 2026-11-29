package com.wanderbudget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VoyageBudgetSummaryDto {
    private Long voyageId;
    private String destination;
    private Double budgetTotalTND;
    private Double totalDepensesTND;
    private Double soldeRestantTND;
    private Double pourcentageConsomme;
    private Integer nbActivites;
    private String alerteCode;    // "VERT", "ORANGE", "ROUGE"
    private String alerteMessage; // Conseils & alertes de dépassement
}
