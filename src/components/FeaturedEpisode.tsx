import Link from "next/link";
import { Episode } from "../data/episodes";

interface FeaturedEpisodeProps {
  episode: Episode;
}

export default function FeaturedEpisode({ episode }: FeaturedEpisodeProps) {
  return (
    <section className="featured-episode">
      <div className="featured-image">
        <img src={episode.coverImage} alt={episode.title} />
      </div>
      <div className="featured-copy">
        <span className="eyebrow">Featured episode</span>
        <h1>{episode.title}</h1>
        <p className="featured-meta">
          Episode {episode.episodeNumber} · {episode.date}
        </p>
        <p>{episode.summary}</p>
        <Link href={`/episodes/${episode.id}`} className="button-primary">
          Listen now
        </Link>
      </div>
    </section>
  );
}
