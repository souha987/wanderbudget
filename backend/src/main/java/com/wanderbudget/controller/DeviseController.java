package com.wanderbudget.controller;

import com.wanderbudget.service.DeviseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/devise")
@RequiredArgsConstructor
public class DeviseController {

    private final DeviseService deviseService;

    /**
     * GET /api/devise?montant=1500&devise=EUR
     * Convertit le montant en TND vers la devise choisie (EUR, USD, GBP, MAD, SAR, AED, TRY, JPY, etc.).
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> convertir(
            @RequestParam Double montant,
            @RequestParam(required = false, defaultValue = "EUR") String devise) {
        return ResponseEntity.ok(deviseService.convertirBudget(montant, devise));
    }
}
