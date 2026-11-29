package com.wanderbudget.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "activites")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Activite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer jour; // Jour numéro (ex: 1, 2, 3...)

    @Column(nullable = false)
    private String titre;

    private String lieu;

    private String quartier;

    private String categorie; // MUSEE, MONUMENT, PARC, GASTRONOMIE, LOISIRS, EXCURSION

    private Integer nbParticipants;

    private Double prixUnitaire;

    private Double coutEstime; // Coût total de l'activité (prixUnitaire * nbParticipants)

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "voyage_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Voyage voyage;

    public Activite(Long id, Integer jour, String titre, String lieu, Double coutEstime, Voyage voyage) {
        this.id = id;
        this.jour = jour;
        this.titre = titre;
        this.lieu = lieu;
        this.coutEstime = coutEstime;
        this.prixUnitaire = coutEstime;
        this.nbParticipants = 1;
        this.categorie = "MONUMENT";
        this.voyage = voyage;
    }

    public Activite(Long id, Integer jour, String titre, String lieu, String quartier, Double prixUnitaire, Integer nbParticipants, Voyage voyage) {
        this.id = id;
        this.jour = jour;
        this.titre = titre;
        this.lieu = lieu;
        this.quartier = quartier;
        this.prixUnitaire = prixUnitaire;
        this.nbParticipants = (nbParticipants != null && nbParticipants > 0) ? nbParticipants : 1;
        this.coutEstime = (prixUnitaire != null ? prixUnitaire : 0.0) * this.nbParticipants;
        this.categorie = "MONUMENT";
        this.voyage = voyage;
    }

    public Activite(Long id, Integer jour, String titre, String lieu, String quartier, String categorie, Double prixUnitaire, Integer nbParticipants, Voyage voyage) {
        this.id = id;
        this.jour = jour;
        this.titre = titre;
        this.lieu = lieu;
        this.quartier = quartier;
        this.categorie = categorie;
        this.prixUnitaire = prixUnitaire;
        this.nbParticipants = (nbParticipants != null && nbParticipants > 0) ? nbParticipants : 1;
        this.coutEstime = (prixUnitaire != null ? prixUnitaire : 0.0) * this.nbParticipants;
        this.voyage = voyage;
    }
}
