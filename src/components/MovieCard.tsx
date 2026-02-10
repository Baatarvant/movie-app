type MovieCardProps = {
  name: string;
  desc: string;
  rating: number;
  posterPath: string;
};

export const MovieCard = ({
  name,
  desc,
  rating,
  posterPath,
}: MovieCardProps) => {
  const posterUrl = `https://image.tmdb.org/t/p/w500/${posterPath}`;
  return (
    <div className="m-2 p-2 bg-gray-200 w-100">
      <img src={posterUrl} alt="" />
      <h1>{name}</h1>
      <p>{desc}</p>
      <p>{rating}</p>
    </div>
  );
};
