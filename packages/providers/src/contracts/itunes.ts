export type ItunesSearchResult = {
  results?: Array<{
    trackId?: number;
    trackName?: string;
    artistName?: string;
    collectionName?: string;
    trackTimeMillis?: number;
    trackViewUrl?: string;
    artworkUrl100?: string;
    releaseDate?: string;
  }>;
};
