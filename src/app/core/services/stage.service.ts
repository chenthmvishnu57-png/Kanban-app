import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stage } from '../models/stage.model';

@Injectable({
  providedIn: 'root'
})
export class StageService {
  private apiUrl = 'http://localhost:3001/stages';

  constructor(private http: HttpClient) {}

  getStages(): Observable<Stage[]> {
    return this.http.get<Stage[]>(this.apiUrl);
  }

  addStage(stage: Stage): Observable<Stage> {
    return this.http.post<Stage>(this.apiUrl, stage);
  }

  updateStage(stage: Stage): Observable<Stage> {
    return this.http.put<Stage>(`${this.apiUrl}/${stage.id}`, stage);
  }

  deleteStage(stageId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${stageId}`);
  }

  removeStage(stage: Stage): Observable<void> {
    return this.deleteStage(stage.id);
  }
}