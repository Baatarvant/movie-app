import { MovieCard } from "@/components/MovieCard";
import { PopularMovies } from "@/components/PopularMovies";
import { UpcomingMovies } from "@/components/UpcomingMovies";
import { getPopularMovies, getUpcomingMovies } from "@/lib/api";

const Home = async () => {
  const { results: popular } = await getPopularMovies();
  const { results: upcoming } = await getUpcomingMovies();

  return (
    <div className="grid grid-cols-2">
      <PopularMovies movies={popular} />
      <UpcomingMovies movies={upcoming} />
    </div>
  );
};

export default Home;
