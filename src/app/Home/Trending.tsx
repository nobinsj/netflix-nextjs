import MovieCard from "../components/MovieCard";
import { getTrendingMovies } from "../lib/tmdb";

const Trending = async () => {
  const data = await getTrendingMovies();

  const movies = data?.results ?? [];

  return (
    <div className="flex flex-col gap-[20px]">
      <p className="font-medium text-[20px]">Trending Now</p>
      <div>
        {movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          <div className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide pl-6">
            {movies.map((movie: any, index: number) => (
              <div
                key={movie.id}
                className="relative flex-shrink-0 w-40 md:w-48 snap-start"
              >
                <div className="absolute bottom-28 -left-4 z-10">
                  <span
                    className="text-[6rem] font-black leading-none text-black"
                    style={{
                      WebkitTextStroke: "3px white",
                      textShadow: "0 0 20px rgba(0,0,0,0.6)",
                    }}
                  >
                    {index + 1}
                  </span>
                </div>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trending;
