import { Component, OnInit } from '@angular/core';
import { PodcastService } from '../../services/podcast';
import { Podcast } from '../../models/podcast';
import { RouterModule } from '@angular/router';
import { Loader } from '../loader/loader';

@Component({
  selector: 'app-podcast-list',
  imports: [RouterModule, Loader],
  templateUrl: './podcast-list.html',
  styleUrl: './podcast-list.css',
})
export class PodcastList implements OnInit {
  podcasts: Podcast[] = [];
  filtered: Podcast[] = [];
  loading: boolean = true;
  
  constructor(private podcastService: PodcastService) {}

  ngOnInit(): void {
    this.podcastService.getTopPodcasts().subscribe((data) => {
      this.podcasts = data;
      console.log("Data: " + data);
      this.filtered = data;
      this.loading = false;
    });
  }

  filter(value: string) {
    const text = value.toLowerCase();
    this.filtered = this.podcasts.filter(
      (podcast) =>
        podcast.title.toLowerCase().includes(text) ||
        podcast.author.toLowerCase().includes(text)
    );
  }

}
