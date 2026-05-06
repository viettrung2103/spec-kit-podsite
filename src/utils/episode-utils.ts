import { Episode, episodes } from "../data/episodes";

export function getAllEpisodes(): Episode[] {
  return episodes;
}

export function getEpisodeById(id: string): Episode | undefined {
  return episodes.find((episode) => episode.id === id);
}

export function getEpisodePaths() {
  return episodes.map((episode) => ({
    params: {
      id: episode.id
    }
  }));
}

export function getFeaturedEpisode(): Episode {
  return episodes[0];
}
