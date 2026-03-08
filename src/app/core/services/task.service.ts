import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TasksResponse, StatisticsResponse } from '../models/models';

/**
 * Service responsible for retrieving tasks and statistics data.
 * Fetches static JSON from the assets folder to simulate API calls.
 */
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly dataPath = 'assets/data/';

  constructor(private http: HttpClient) {}

  /**
   * Retrieves all tasks.
   * Returns an observable that emits the parsed tasks response.
   * @returns Observable emitting TasksResponse
   */
  getTasks(): Observable<TasksResponse> {
    return this.http.get<TasksResponse>(this.dataPath + 'tasks.json');
  }

  /**
   * Retrieves overall statistics for the dashboard.
   * Returns an observable that emits the parsed statistics response.
   * @returns Observable emitting StatisticsResponse
   */
  getStatistics(): Observable<StatisticsResponse> {
    return this.http.get<StatisticsResponse>(this.dataPath + 'statistics.json');
  }
}
