import { Routes } from '@angular/router';
import { PhotoListComponent } from './component/photo-list/photo-list.component';
import { PhotoDetailComponent } from './component/photo-detail/photo-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'photos', pathMatch: 'full' },
  { path: 'photos', component: PhotoListComponent },
  { path: 'photos/:id', component: PhotoDetailComponent },
];
