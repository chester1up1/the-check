export type OdesliEntity = {
  id?: string;
  title?: string;
  artistName?: string;
  albumName?: string;
  durationMs?: number;
  isrc?: string;
  thumbnailUrl?: string;
};

export type OdesliLink = {
  url?: string;
  entityUniqueId?: string;
};

export type OdesliResponse = {
  entityUniqueId?: string;
  entitiesByUniqueId?: Record<string, OdesliEntity>;
  linksByPlatform?: Record<string, OdesliLink>;
};
