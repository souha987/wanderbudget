import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Activite, Voyage, VoyageBudgetSummaryDto } from '../models/voyage.model';

@Injectable({
  providedIn: 'root'
})
export class VoyageService {
  private apiUrl = 'http://localhost:8082/api/voyages';

  constructor(private http: HttpClient) {}

  getAllVoyages(): Observable<Voyage[]> {
    return this.http.get<Voyage[]>(this.apiUrl);
  }

  getVoyages(): Observable<Voyage[]> {
    return this.getAllVoyages();
  }

  getVoyageById(id: number): Observable<Voyage> {
    return this.http.get<Voyage>(`${this.apiUrl}/${id}`);
  }

  // SERVICE INTERNE 1 : Synthèse budgétaire temps réel et alertes
  getBudgetSummary(id: number): Observable<VoyageBudgetSummaryDto> {
    return this.http.get<VoyageBudgetSummaryDto>(`${this.apiUrl}/${id}/budget`);
  }

  createVoyage(voyage: Voyage): Observable<Voyage> {
    return this.http.post<Voyage>(this.apiUrl, voyage);
  }

  updateVoyage(id: number, voyage: Voyage): Observable<Voyage> {
    return this.http.put<Voyage>(`${this.apiUrl}/${id}`, voyage);
  }

  deleteVoyage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getActivites(voyageId: number): Observable<Activite[]> {
    return this.http.get<Activite[]>(`${this.apiUrl}/${voyageId}/activites`);
  }

  addActivite(voyageId: number, activite: Activite): Observable<Activite> {
    return this.http.post<Activite>(`${this.apiUrl}/${voyageId}/activites`, activite);
  }

  updateActivite(voyageId: number, activiteId: number, activite: Activite): Observable<Activite> {
    return this.http.put<Activite>(`${this.apiUrl}/${voyageId}/activites/${activiteId}`, activite);
  }

  deleteActivite(voyageId: number, activiteId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${voyageId}/activites/${activiteId}`);
  }
}
