import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PodcastService } from '../../services/podcast';
import { Podcast } from '../../models/podcast';
import { Episode } from '../../models/episode';

@Component({
  selector: 'app-podcast-detail',
  imports: [],
  templateUrl: './podcast-detail.html',
  styleUrl: './podcast-detail.css',
})
export class PodcastDetail implements OnInit {
  podcast!: Podcast;
  episodes: Episode[] = [];
  loading: boolean = true;

  constructor(private route: ActivatedRoute, private podcastService: PodcastService) {}

  ngOnInit(): void {
    const podcastId = this.route.snapshot.paramMap.get('podcastId')!;
    
      this.podcastService.getPodcastDetails(podcastId).subscribe((data) => {
        this.podcast = data;
        this.podcastService.getEpisodes(podcastId).subscribe((episodes) => {
          this.episodes = episodes;
          this.loading = false;
        });
      });
    
  }

}
