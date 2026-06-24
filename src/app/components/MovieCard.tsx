import Link from "next/link";

interface MovieProps {
  movie: {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
  };
}

export default function MovieCard({ movie }: MovieProps) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="rounded-lg overflow-hidden shadow-lg cursor-pointer">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="p-3">
          <h3 className="font-semibold">{movie.title}</h3>

          <p>⭐ {movie.vote_average}</p>
        </div>
      </div>
    </Link>
  );
}
