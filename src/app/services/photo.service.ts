import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Photo } from '../models/photo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private photos$ = new BehaviorSubject<Photo[] | null>(null);
  private selectedPhoto$ = new BehaviorSubject<Photo | null>(null);

  loadedCount = 12;
  searchText = '';
  selectedAuthor = '';
  selectedInstitution = '';

  constructor(private http: HttpClient) {}

  // Simulated API call
  private fetchPhotosFromApi() {
    this.http
      .get<Photo[]>('http://localhost:3000/photos')
      .subscribe((data) => this.photos$.next(data));
  }

  // List API (called once)
  getPhotos(): Observable<Photo[] | null> {
    if (!this.photos$.value) {
      this.fetchPhotosFromApi();
    }

    return this.photos$.asObservable();
  }

  clearCache() {
    this.photos$.next(null);
  }

  // // Filters dropdown data
  getAuthors() {
    return [...new Set(this.photos$.value?.map((p) => p.author))];
  }

  getInstitutions() {
    return [...new Set(this.photos$.value?.map((p) => p.institution))];
  }

  // Detail data sharing
  setSelectedPhoto(photo: Photo) {
    this.selectedPhoto$.next(photo);
  }

  getSelectedPhoto() {
    return this.selectedPhoto$.asObservable();
  }
}
