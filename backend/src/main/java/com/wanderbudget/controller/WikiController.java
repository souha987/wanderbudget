package com.wanderbudget.controller;

import com.wanderbudget.service.WikiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/wiki")
@RequiredArgsConstructor
public class WikiController {

    private final WikiService wikiService;

    /**
     * GET /api/wiki?destination=Istanbul
     * Retourne le résumé et la photo Wikipedia de la destination.
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getInfo(
            @RequestParam String destination) {
        return ResponseEntity.ok(wikiService.getDestinationInfo(destination));
    }
}

