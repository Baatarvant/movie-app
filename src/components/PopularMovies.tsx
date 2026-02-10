import { Movie } from "@/lib/types";
import { MovieCard } from "./MovieCard";

type PopularMoviesProps = {
  movies: Movie[];
};

export const PopularMovies = ({ movies }: PopularMoviesProps) => {
  return (
    <div>
      <h1>Popular</h1>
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
