import { GetStaticPaths, GetStaticProps } from "next";
import { getEpisodeById, getEpisodePaths } from "../../utils/episode-utils";
import { Episode } from "../../data/episodes";

interface EpisodePageProps {
  episode: Episode;
}

export default function EpisodePage({ episode }: EpisodePageProps) {
  if (!episode) {
    return (
      <section className="page-section">
        <h1>Episode not found</h1>
        <p>
          We could not find that episode. Please return to the episode list.
        </p>
      </section>
    );
  }

  return (
    <article className="page-section episode-detail-page">
      <div className="episode-detail-hero">
        <img src={episode.coverImage} alt={episode.title} />
        <div>
          <p className="eyebrow">Episode {episode.episodeNumber}</p>
          <h1>{episode.title}</h1>
          <p className="episode-detail-meta">
            {episode.date} · {episode.duration ?? "Duration not available"}
          </p>
          <p>{episode.summary}</p>
        </div>
      </div>
      <section className="episode-show-notes">
        <h2>Show notes</h2>
        <p>{episode.description}</p>
        <div className="audio-placeholder">
          <p>Audio placeholder</p>
          <p>
            {episode.audioUrl
              ? "Audio is available"
              : "No audio source is available for this demo."}
          </p>
        </div>
      </section>
      <section className="episode-extra">
        <h2>Episode details</h2>
        <dl>
          <div>
            <dt>Episode</dt>
            <dd>{episode.episodeNumber}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{episode.date}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{episode.duration ?? "N/A"}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>{episode.guests?.join(", ") ?? "No guests listed"}</dd>
          </div>
        </dl>
      </section>
    </article>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getEpisodePaths();

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const id = context.params?.id as string;
  const episode = getEpisodeById(id) ?? null;

  return {
    props: {
      episode,
    },
  };
};
