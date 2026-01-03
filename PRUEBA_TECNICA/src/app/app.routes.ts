import { Routes } from '@angular/router';
import { PodcastList } from './components/podcast-list/podcast-list';

export const routes: Routes = [
    {path: '', component: PodcastList},
    { path: '**', redirectTo: ''}
];
