export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center text-white px-4 pt-32 pb-20">
      <h1 className="max-w-3xl text-5xl md:text-6xl font-black leading-tight">
        Unlimited movies, shows, and more
      </h1>

      <p className="mt-4 text-lg md:text-2xl font-medium">
        Starts at ₹149. Cancel at any time.
      </p>

      <h3 className="mt-8 text-base md:text-lg font-normal">
        Ready to watch? Enter your email to create or restart your membership.
      </h3>

      <form className="mt-4 flex flex-col md:flex-row gap-4 w-full max-w-2xl">
        <div className="relative flex-1">
          <input
            type="email"
            placeholder=" "
            className="
              peer
              w-full
              h-14
              px-4
              pt-5
              bg-black/60
              border
              border-gray-500
              rounded
              text-white
              outline-none
              focus:border-white
            "
          />

          <label
            className="
              absolute
              left-4
              top-4
              text-gray-400
              transition-all
              pointer-events-none
              peer-focus:top-2
              peer-focus:text-xs
              peer-focus:text-white
              peer-[:not(:placeholder-shown)]:top-2
              peer-[:not(:placeholder-shown)]:text-xs
            "
          >
            Email address
          </label>
        </div>

        <button
          type="submit"
          className="
            flex
            items-center
            justify-center
            gap-2
            bg-[#E50914]
            hover:bg-[#C11119]
            text-white
            font-semibold
            text-2xl
            px-8
            h-14
            rounded
            transition
          "
        >
          Get Started
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              d="m15.586 12-7.293 7.293 1.414 1.414 8-8a1 1 0 0 0 0-1.414l-8-8-1.414 1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </form>
    </section>
  );
}
