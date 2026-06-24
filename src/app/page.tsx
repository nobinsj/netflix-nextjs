import NetflixLogo from "./components/NetflixLogo";
import Hero from "./components/Hero";
import HeroCurve from "./components/HeroCurve";
import Trending from "./Home/Trending";

export default async function Home() {


  return (
    <main className="min-h-screen bg-black text-white">
      <div className="h-screen bg-[linear-gradient(to_bottom,rgba(0,0,0,0.85),rgba(0,0,0,0.5)_50%,rgba(0,0,0,0.85)),url('https://assets.nflxext.com/ffe/siteui/vlv3/a565a928-abda-47bd-860a-55be00b7fefc/web/IN-en-20260615-TRIFECTA-perspective_7ffb95f0-7b86-4dfa-9920-7f5651418d65_large.jpg')] bg-cover bg-center">
        <header className="w-full h-[80px] px-[120px] flex flex-row justify-between items-center">
          <NetflixLogo />
          <div className="flex flex-row gap-[20px] items-center">
            <div className="relative">
              <select
                className="
      appearance-none
      bg-black/60
      border border-gray-500
      text-white
      rounded
      pl-10
      pr-8
      py-1.5
      text-sm
      cursor-pointer
      focus:outline-none
    "
                defaultValue="en"
              >
                <option value="en">English</option>
                <option value="ml">Malayalam</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
              </select>
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white">
                🌐
              </span>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none">
                ▼
              </span>
            </div>
            <button
              className="
    bg-[#E50914]
    hover:bg-[#C11119]
    text-white
    text-sm
    font-medium
    px-4
    py-1.5
    rounded-md
    transition
    cursor-pointer
  "
            >
              Sign In
            </button>
          </div>
        </header>
        <Hero />
        <HeroCurve />
      </div>
      <div className=" px-[120px] ">
        <Trending />
      </div>
    </main>
  );
}
