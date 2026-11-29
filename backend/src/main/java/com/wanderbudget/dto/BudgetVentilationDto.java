package com.wanderbudget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetVentilationDto {
    private Double hebergementTND;
    private Double restaurationTND;
    private Double transportTND;
    private Double loisirsEtVisitesTND;
}
