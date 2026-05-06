import EpisodeCard from "../../components/EpisodeCard";
import { getAllEpisodes } from "../../utils/episode-utils";

export default function EpisodeLibrary() {
  const episodes = getAllEpisodes();

  return (
    <section className="page-section episode-library">
      <div className="page-header">
        <p className="eyebrow">Episode library</p>
        <h1>All episodes</h1>
        <p>
          Browse the full collection of 20 mocked podcast episodes, discover
          story-driven topics, and open any episode detail page.
        </p>
      </div>
      <div className="episode-grid">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
    </section>
  );
}
