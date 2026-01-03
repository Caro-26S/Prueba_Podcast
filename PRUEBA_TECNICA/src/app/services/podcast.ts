import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Podcast } from '../models/podcast';
import { Episode } from '../models/episode';

@Injectable({
  providedIn: 'root',
})
export class PodcastService {
  private cors = 'https://api.allorigins.win/get?url=';

  constructor(private http: HttpClient) {}

  getTopPodcasts(): Observable<Podcast[]> {
    const url = 'https://itunes.apple.com/us/rss/toppodcasts/limit=10/genre=1310/json';

    return this.http.get<any>(this.cors + encodeURIComponent(url))
    .pipe(
        map(response => {
          const data = JSON.parse(response.contents);
        return data.feed.entry.map((entry: any): Podcast => ({
          id: entry.id.attributes['im:id'],
          title: entry['im:name'].label,
          author: entry['im:artist'].label,
          image: entry['im:image'][2].label,
        }))
      }) 
    );
  }

  getPodcastDetails(podcastId: string): Observable<Podcast> {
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

  getEpisodes(podcastId: string): Observable<Episode[]> {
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
