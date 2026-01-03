import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { response } from 'express';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Podcast {
  private cors = 'https://allorigins.win/raw?url=';

  constructor(private http: HttpClient) {}

  getTopPodcasts() {
    const url = 'https://itunes.apple.com/us/rss/toppodcasts/limit=10/genre=1310/json';

    return this.http.get<any>(this.cors + encodeURIComponent(url)).pipe(
      map((response) => {
      response.feed.entry.map((entry: any) => ({
        id: entry.id.attributes['im:id'],
        title: entry['im:name'].label,
        author: entry['im:artist'].label,
        image: entry['im:image'][2].label,
      }));
      })
    );
  }

  getPodcastDetails(podcastId: string) {
    const url = 'https://itunes.apple.com/lookup?id=${podcastId}';

    return this.http.get<any>(this.cors + encodeURIComponent(url)).pipe( 
      map((response) => {
        const result = response.results[0];
        return {
          id: result.collectionId,
          title: result.collectionName,
          author: result.artistName,
          image: result.artworkUrl600,
          description: result.description,
          feedUrl: result.feedUrl,
        }
      })
    );
  }

  getEpisodes(podcastId: string) {
    const url = 'https://itunes.apple.com/lookup?id=${podcastId}&entity=podcastEpisode';

    return this.http.get<any>(this.cors + encodeURIComponent(url)).pipe(
      map(response => 
        response.resulta
        .filter((item: any) => item.wrapperType === 'podcastEpisode')
        .map((episode: any) => ({
          id: episode.trackId,
          title: episode.trackName,
          description: episode.description || '',
          date: episode.releaseDate,
          audioUrl: episode.episodeUrl,
          duration: this.formatDuration(episode.trackTimeMillis),
        }))
      
      )
    );
  }

  private formatDuration(milliseconds: number): string {
    if (!milliseconds) return '00:00';
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

}
