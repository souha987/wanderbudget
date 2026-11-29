package com.wanderbudget.controller;

import com.wanderbudget.service.MeteoService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/meteo")
@RequiredArgsConstructor
public class MeteoController {

    private final MeteoService meteoService;

    /**
     * GET /api/meteo?lat=48.85&lon=2.35&dateDepart=10/06/2025&dateRetour=20/06/2025
     * Retourne les prévisions météo Open-Meteo pour la période du voyage.
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getMeteo(
            @RequestParam Double lat,
            @RequestParam Double lon,
            @RequestParam @DateTimeFormat(pattern = "dd/MM/yyyy") LocalDate dateDepart,
            @RequestParam @DateTimeFormat(pattern = "dd/MM/yyyy") LocalDate dateRetour) {

        Map<String, Object> meteo = meteoService.getMeteo(lat, lon, dateDepart, dateRetour);
        return ResponseEntity.ok(meteo);
    }
}

