import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Folder } from '../models/folder.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FolderService {
  private apiUrl = `${environment.apiUrl}/folders`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getAllFolders(): Observable<Folder[]> {
    return this.http.get<Folder[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getFolderById(id: number): Observable<Folder> {
    return this.http.get<Folder>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  createFolder(folder: Folder): Observable<Folder> {
    return this.http.post<Folder>(this.apiUrl, folder, { headers: this.getHeaders() });
  }

  updateFolder(id: number, folder: Folder): Observable<Folder> {
    return this.http.put<Folder>(`${this.apiUrl}/${id}`, folder, { headers: this.getHeaders() });
  }

  deleteFolder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
