package com.wanderbudget.controller;

import com.wanderbudget.dto.PlaceDto;
import com.wanderbudget.service.PlacesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/places")
@RequiredArgsConstructor
public class PlacesController {

    private final PlacesService placesService;

    /**
     * GET /api/places?destination=Rome&categorie=pharmacy&lat=41.9028&lon=12.4964&radius=2000
     * Service Externe 4 : Places & Amenities API
     */
    @GetMapping
    public ResponseEntity<List<PlaceDto>> getPlaces(
            @RequestParam(required = false, defaultValue = "Rome") String destination,
            @RequestParam(required = false, defaultValue = "all") String categorie,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon,
            @RequestParam(required = false, defaultValue = "2500") Integer radius
    ) {
        List<PlaceDto> places = placesService.getPlaces(destination, categorie, lat, lon, radius);
        return ResponseEntity.ok(places);
    }
}
