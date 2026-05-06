import Link from "next/link";
import { Episode } from "../data/episodes";

interface EpisodeCardProps {
  episode: Episode;
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <article className="episode-card">
      <div className="episode-card-image">
        <img src={episode.coverImage} alt={episode.title} />
      </div>
      <div className="episode-card-body">
        <p className="episode-meta">
          Episode {episode.episodeNumber} • {episode.date}
        </p>
        <h3>{episode.title}</h3>
        <p>{episode.summary}</p>
        <Link href={`/episodes/${episode.id}`} className="button-link">
          View episode
        </Link>
      </div>
    </article>
  );
}
