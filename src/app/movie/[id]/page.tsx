import { getMovieFullDetails } from "@/app/lib/tmdb";
import Image from "next/image";
import Link from "next/link";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";
const POSTER_URL = "https://image.tmdb.org/t/p/w500";
const PROFILE_URL = "https://image.tmdb.org/t/p/w185";

export default async function MoviePage({ params }: Props) {
  const { id } = await params;

  let movie;

  try {
    movie = await getMovieFullDetails(id);
  } catch (error) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-2xl font-bold">Failed to load movie details</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative min-h-[80vh]">
        {movie.backdrop_path && (
          <Image
            src={`${BACKDROP_URL}${movie.backdrop_path}`}
            alt={movie.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 flex items-end min-h-[80vh] px-6 md:px-16 pb-16">
          <div className="flex flex-col md:flex-row gap-8 items-end md:items-center">
            {/* Poster */}
            {movie.poster_path && (
              <div className="relative w-56 h-[340px] md:w-72 md:h-[420px] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={`${POSTER_URL}${movie.poster_path}`}
                  alt={movie.title}
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Movie Info */}
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-6xl font-bold">{movie.title}</h1>

              {movie.tagline && (
                <p className="mt-3 text-lg italic text-gray-300">
                  {movie.tagline}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-5 text-sm md:text-base">
                <span className="text-green-500 font-semibold">
                  ★ {movie.vote_average?.toFixed(1)}
                </span>

                <span>{movie.release_date?.split("-")[0]}</span>

                <span>{movie.runtime} min</span>

                <span>{movie.vote_count?.toLocaleString()} votes</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {movie.genres?.map((genre: any) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 border border-gray-600 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-gray-300 leading-relaxed max-w-3xl">
                {movie.overview}
              </p>

              <div className="flex gap-4 mt-8">
                <button className="bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition">
                  ▶ Play
                </button>

                <button className="bg-gray-700/70 px-8 py-3 rounded-md font-semibold hover:bg-gray-600 transition">
                  + My List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      {movie.credits?.cast?.length > 0 && (
        <section className="px-6 md:px-16 py-12">
          <h2 className="text-2xl font-bold mb-6">Top Cast</h2>

          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
            {movie.credits.cast.slice(0, 12).map((person: any) => (
              <div key={person.id} className="flex-shrink-0 w-32">
                <div className="relative w-32 h-48 rounded-lg overflow-hidden bg-zinc-800">
                  {person.profile_path ? (
                    <Image
                      src={`${PROFILE_URL}${person.profile_path}`}
                      alt={person.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-800" />
                  )}
                </div>

                <p className="mt-2 font-medium line-clamp-1">{person.name}</p>

                <p className="text-sm text-gray-400 line-clamp-2">
                  {person.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Similar Movies */}
      {movie.similar?.results?.length > 0 && (
        <section className="px-6 md:px-16 pb-20">
          <h2 className="text-2xl font-bold mb-6">More Like This</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movie.similar.results
              .filter((item: any) => item.poster_path)
              .slice(0, 12)
              .map((item: any) => (
                <Link
                  key={item.id}
                  href={`/movie/${item.id}`}
                  className="group"
                >
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
                    <Image
                      src={`${POSTER_URL}${item.poster_path}`}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-2 text-sm line-clamp-2">{item.title}</p>
                </Link>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
