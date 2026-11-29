package com.wanderbudget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlaceDto {
    private String nom;
    private String categorie;
    private String adresse;
    private Integer distanceMetres;
    private Boolean estOuvert;
    private Double latitude;
    private Double longitude;
}
