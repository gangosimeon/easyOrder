import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UploadService {
  private http           = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  /** `cover` : image affichée sur toute la largeur, enregistrée en plus grand que les autres. */
  upload(file: File, usage?: 'cover'): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    if (usage) formData.append('usage', usage);
    return this.http
      .post<{ url: string }>(`${this.apiUrl}/upload`, formData)
      .pipe(map(r => r.url));
  }
}
