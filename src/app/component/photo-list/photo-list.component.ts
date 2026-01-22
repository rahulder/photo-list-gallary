import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Photo } from '../../models/photo';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PhotoService } from '../../services/photo.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-photo-list',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './photo-list.component.html',
  styleUrl: './photo-list.component.css',
})
export class PhotoListComponent implements OnInit, OnDestroy {
  photos: Photo[] = [];
  filteredPhotos: Photo[] = [];
  visiblePhotos: Photo[] = [];

  searchText: string = '';
  selectedAuthor: string = '';
  selectedInstitution: string = '';

  loadedCount: number = 12;

  authorCounts: { name: string; count: number }[] = [];
  institutionCounts: { name: string; count: number }[] = [];

  photoService = inject(PhotoService);
  private subscription: Subscription = new Subscription();

  ngOnInit() {
    // Restore state from service
    this.loadedCount = this.photoService.loadedCount;
    this.searchText = this.photoService.searchText;
    this.selectedAuthor = this.photoService.selectedAuthor;
    this.selectedInstitution = this.photoService.selectedInstitution;

    this.subscription = this.photoService.getPhotos().subscribe({
      next: (data) => {
        if (data) {
          this.photos = data;
          this.applyFilters();
        }
      },
    });
  }

  applyFilters() {
    // Apply ALL filters on FULL data
    this.filteredPhotos = this.photos.filter(
      (photo) =>
        photo.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
        (!this.selectedAuthor || photo.author === this.selectedAuthor) &&
        (!this.selectedInstitution ||
          photo.institution === this.selectedInstitution)
    );

    // Slice only 12 from filtered result
    this.updateVisiblePhotos();

    // Calculate counts for dropdowns
    this.calculateCounts();
  }

  calculateCounts() {
    const allAuthors = this.photoService.getAuthors();
    const allInstitutions = this.photoService.getInstitutions();

    this.authorCounts = this.getCounts(allAuthors, 'author');
    this.institutionCounts = this.getCounts(allInstitutions, 'institution');
  }

  getCounts(values: string[], key: 'author' | 'institution') {
    const countMap = new Map<string, number>();

    this.filteredPhotos.forEach((photo) => {
      countMap.set(photo[key], (countMap.get(photo[key]) || 0) + 1);
    });

    return values.map((name) => ({
      name,
      count: countMap.get(name) || 0,
    }));
  }

  viewDetails(photo: Photo) {
    this.saveState();
    this.photoService.setSelectedPhoto(photo);
  }

  canLoadMore(): boolean {
    return this.visiblePhotos.length < this.filteredPhotos.length;
  }

  loadMore() {
    this.loadedCount += 12;
    this.updateVisiblePhotos();
  }

  updateVisiblePhotos() {
    this.visiblePhotos = this.filteredPhotos.slice(0, this.loadedCount);
  }

  private saveState() {
    this.photoService.loadedCount = this.loadedCount;
    this.photoService.searchText = this.searchText;
    this.photoService.selectedAuthor = this.selectedAuthor;
    this.photoService.selectedInstitution = this.selectedInstitution;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
