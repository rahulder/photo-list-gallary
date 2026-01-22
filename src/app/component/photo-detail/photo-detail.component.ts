import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Photo } from '../../models/photo';
import { PhotoService } from '../../services/photo.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-photo-detail',
  standalone: true,
  imports: [],
  templateUrl: './photo-detail.component.html',
  styleUrl: './photo-detail.component.css',
})
export class PhotoDetailComponent implements OnInit, OnDestroy {
  photo: Photo | null = null;

  router = inject(Router);
  photoService = inject(PhotoService);

  private subscription: Subscription = new Subscription();

  ngOnInit() {
    this.subscription = this.photoService.getSelectedPhoto().subscribe({
      next: (data) => {
        if (data) {
          this.photo = data;
        } else {
          this.goBack();
        }
      },
      error: (error) => {
        alert('Error fetching photo details');
        this.goBack();
      },
      complete: () => {
        // Completed
        console.log('Photo detail subscription completed');
      },
    });
  }

  goBack() {
    this.router.navigate(['/photos']);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
