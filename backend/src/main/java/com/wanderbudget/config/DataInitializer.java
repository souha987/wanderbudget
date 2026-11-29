package com.wanderbudget.config;

import com.wanderbudget.model.Activite;
import com.wanderbudget.model.Voyage;
import com.wanderbudget.repository.VoyageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final VoyageRepository voyageRepository;

    @Override
    public void run(String... args) {
        if (voyageRepository.count() > 0) {
            return;
        }

        log.info("Initialisation des données de test pour WanderBudget avec destinations mondiales...");

        // Voyage 1 : Kyoto (Japon)
        Voyage kyoto = new Voyage();
        kyoto.setDestination("Kyoto");
        kyoto.setDateDepart(LocalDate.now().plusDays(15));
        kyoto.setDateRetour(LocalDate.now().plusDays(22));
        kyoto.setBudgetTND(5600.0);
        kyoto.setNbVoyageurs(2);
        kyoto.setLatitude(35.0116);
        kyoto.setLongitude(135.7681);
        kyoto.setActivites(new ArrayList<>());
        kyoto.getActivites().addAll(List.of(
            new Activite(null, 1, "Sanctuaire Fushimi Inari-taisha & Torii", "Fushimi Inari", "Fushimi", "MONUMENT", 50.0, 2, kyoto),
            new Activite(null, 2, "Pavillon d'Or Kinkaku-ji & Jardin Zen", "Kinkaku-ji", "Kita-ku", "MUSEE", 35.0, 2, kyoto),
            new Activite(null, 3, "Forêt de Bambous d'Arashiyama & Singes", "Arashiyama", "Ukyo-ku", "PARC", 45.0, 2, kyoto),
            new Activite(null, 4, "Cérémonie du thé & spectacle Maiko à Gion", "Gion Shirakawa", "Gion / Higashiyama", "LOISIRS", 60.0, 2, kyoto)
        ));

        // Voyage 2 : Istanbul
        Voyage istanbul = new Voyage();
        istanbul.setDestination("Istanbul");
        istanbul.setDateDepart(LocalDate.now().plusDays(10));
        istanbul.setDateRetour(LocalDate.now().plusDays(17));
        istanbul.setBudgetTND(3500.0);
        istanbul.setNbVoyageurs(2);
        istanbul.setLatitude(41.0082);
        istanbul.setLongitude(28.9784);
        istanbul.setActivites(new ArrayList<>());
        istanbul.getActivites().addAll(List.of(
            new Activite(null, 1, "Visite de Sainte-Sophie & Mosquée Bleue", "Place Sultanahmet", "Sultanahmet", "MONUMENT", 65.0, 2, istanbul),
            new Activite(null, 2, "Croisière sur le Bosphore au coucher du soleil", "Embarcadère Eminönü", "Eminönü", "EXCURSION", 75.0, 2, istanbul),
            new Activite(null, 3, "Hammam traditionnel & découverte du Grand Bazar", "Hammam Kılıç Ali Paşa", "Beyazıt", "LOISIRS", 60.0, 2, istanbul)
        ));

        // Voyage 3 : Paris
        Voyage paris = new Voyage();
        paris.setDestination("Paris");
        paris.setDateDepart(LocalDate.now().plusDays(30));
        paris.setDateRetour(LocalDate.now().plusDays(36));
        paris.setBudgetTND(4800.0);
        paris.setNbVoyageurs(2);
        paris.setLatitude(48.8566);
        paris.setLongitude(2.3522);
        paris.setActivites(new ArrayList<>());
        paris.getActivites().addAll(List.of(
            new Activite(null, 1, "Tour Eiffel et balade au Champ de Mars", "Tour Eiffel", "Champ de Mars / 7e arr.", "MONUMENT", 95.0, 2, paris),
            new Activite(null, 2, "Visite du Musée du Louvre", "Palais du Louvre", "1er arrondissement", "MUSEE", 75.0, 2, paris),
            new Activite(null, 3, "Soirée à Montmartre et Basilique du Sacré-Cœur", "Place du Tertre", "Montmartre / 18e arr.", "PARC", 40.0, 2, paris)
        ));

        // Voyage 4 : Tokyo (Japon)
        Voyage tokyo = new Voyage();
        tokyo.setDestination("Tokyo");
        tokyo.setDateDepart(LocalDate.now().plusDays(40));
        tokyo.setDateRetour(LocalDate.now().plusDays(48));
        tokyo.setBudgetTND(6200.0);
        tokyo.setNbVoyageurs(2);
        tokyo.setLatitude(35.6762);
        tokyo.setLongitude(139.6503);
        tokyo.setActivites(new ArrayList<>());
        tokyo.getActivites().addAll(List.of(
            new Activite(null, 1, "Traversée de Shibuya & Observatoire Shibuya Sky", "Shibuya Scramble", "Shibuya", "LOISIRS", 70.0, 2, tokyo),
            new Activite(null, 2, "Quartier électronique et manga d'Akihabara", "Akihabara Electric Town", "Chiyoda", "LOISIRS", 55.0, 2, tokyo),
            new Activite(null, 3, "Temple Senso-ji et dégustation à Asakusa", "Senso-ji", "Asakusa / Taito", "MONUMENT", 35.0, 2, tokyo)
        ));

        // Voyage 5 : Rome
        Voyage rome = new Voyage();
        rome.setDestination("Rome");
        rome.setDateDepart(LocalDate.now().plusDays(60));
        rome.setDateRetour(LocalDate.now().plusDays(65));
        rome.setBudgetTND(2800.0);
        rome.setNbVoyageurs(2);
        rome.setLatitude(41.9028);
        rome.setLongitude(12.4964);
        rome.setActivites(new ArrayList<>());
        rome.getActivites().addAll(List.of(
            new Activite(null, 1, "Colisée, Forum Romain & Mont Palatin", "Colisée", "Celio / Centro Storico", "MONUMENT", 85.0, 2, rome),
            new Activite(null, 2, "Musées du Vatican & Chapelle Sixtine", "Musées du Vatican", "Prati / Vatican", "MUSEE", 95.0, 2, rome),
            new Activite(null, 3, "Dégustation Street Food italienne à Trastevere", "Piazza di Santa Maria", "Trastevere", "GASTRONOMIE", 45.0, 2, rome)
        ));

        voyageRepository.saveAll(List.of(kyoto, istanbul, paris, tokyo, rome));
        log.info("Données de test initialisées avec succès avec prix unitaires et quartiers réels !");
    }
}
