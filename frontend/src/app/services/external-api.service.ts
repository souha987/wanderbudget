import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  DeviseResult,
  DeviseItem,
  MeteoResult,
  WikiResult,
  PlaceDto,
  TravelPlanRequest,
  TravelPlanEstimationDto,
  VoyageOrchestratedPlanDto
} from '../models/voyage.model';

export type DeviseResponse = DeviseResult;
export type MeteoResponse = MeteoResult;
export type WikiResponse = WikiResult;
export { DeviseResult, DeviseItem, MeteoResult, WikiResult, PlaceDto, TravelPlanRequest, TravelPlanEstimationDto, VoyageOrchestratedPlanDto };

@Injectable({
  providedIn: 'root'
})
export class ExternalApiService {
  private baseUrl = 'http://localhost:8082/api';

  constructor(private http: HttpClient) {}

  // SERVICE EXT. 2 : ER-API Devises (Pivot TND vers Devise sélectionnée)
  convertirDevise(montantTND: number, devise: string = 'EUR'): Observable<DeviseResult> {
    let params = new HttpParams()
      .set('montant', montantTND.toString())
      .set('devise', devise);
    return this.http.get<DeviseResult>(`${this.baseUrl}/devise`, { params });
  }

  // SERVICE EXT. 1 : Open-Meteo Satellite
  getMeteo(lat: number, lon: number, dateDepart: string, dateRetour: string): Observable<MeteoResult> {
    const params = new HttpParams()
      .set('lat', lat.toString())
      .set('lon', lon.toString())
      .set('dateDepart', dateDepart)
      .set('dateRetour', dateRetour);
    return this.http.get<MeteoResult>(`${this.baseUrl}/meteo`, { params });
  }

  // SERVICE EXT. 3 : Wikipedia FR Culture
  getWikiInfo(destination: string): Observable<WikiResult> {
    const params = new HttpParams().set('destination', destination);
    return this.http.get<WikiResult>(`${this.baseUrl}/wiki`, { params });
  }

  // SERVICE EXT. 4 : Places & Amenities API (OpenStreetMap / Geoapify)
  getPlaces(destination: string, categorie: string = 'all', lat?: number, lon?: number, radius: number = 2500): Observable<PlaceDto[]> {
    let params = new HttpParams()
      .set('destination', destination)
      .set('categorie', categorie)
      .set('radius', radius.toString());

    if (lat !== undefined && lat !== null) {
      params = params.set('lat', lat.toString());
    }
    if (lon !== undefined && lon !== null) {
      params = params.set('lon', lon.toString());
    }

    return this.http.get<PlaceDto[]>(`${this.baseUrl}/places`, { params });
  }

  // SERVICE INTERNE 2 : Smart Travel Planner (Composite Orchestrator)
  estimerPlan(request: TravelPlanRequest): Observable<TravelPlanEstimationDto> {
    return this.http.post<TravelPlanEstimationDto>(`${this.baseUrl}/planner/estimate`, request);
  }

  getOrchestratedVoyagePlan(
    voyageId: number,
    style: string = 'STANDARD',
    devise: string = 'EUR',
    categorie: string = 'all'
  ): Observable<VoyageOrchestratedPlanDto> {
    const params = new HttpParams()
      .set('style', style)
      .set('devise', devise)
      .set('categorie', categorie);
    return this.http.get<VoyageOrchestratedPlanDto>(`${this.baseUrl}/planner/voyage/${voyageId}`, { params });
  }
}
