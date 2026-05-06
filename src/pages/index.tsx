import FeaturedEpisode from "../components/FeaturedEpisode";
import { getFeaturedEpisode } from "../utils/episode-utils";

export default function Home() {
  const featuredEpisode = getFeaturedEpisode();

  return (
    <div className="home-page">
      <FeaturedEpisode episode={featuredEpisode} />
      <section className="home-intro">
        <h2>Welcome to Podsite</h2>
        <p>
          Explore a sleek static podcast website featuring a curated selection
          of episodes, thoughtful storytelling, and fast page load experience.
        </p>
      </section>
    </div>
  );
}
