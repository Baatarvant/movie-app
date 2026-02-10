import { Movie } from "@/lib/types";
import { MovieCard } from "./MovieCard";

type UpcomingMoviesProps = {
  movies: Movie[];
};

export const UpcomingMovies = ({ movies }: UpcomingMoviesProps) => {
  return (
    <div>
      <h1>Upcoming</h1>
      {movies.map((movie) => {
        return (
          <MovieCard
            key={movie.id}
            name={movie.title}
            desc={movie.overview}
            rating={movie.vote_average}
            posterPath={movie.poster_path}
          />
        );
      })}
    </div>
  );
};
