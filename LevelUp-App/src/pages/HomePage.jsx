import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-1 flex-col justify-between overflow-hidden bg-space">
      
      <header className="relative z-20 flex justify-center pt-10 md:pt-8">
        <img
          src="/assets/logos/softserve-logo.webp"
          alt="Softserve"
          className="h-8 w-auto md:h-10"
        />
      </header>

      <div className="relative z-20 flex flex-col items-start gap-6 px-6 py-8 md:my-auto md:px-16">
        <img
          src="/assets/logos/time-to-level-up.webp"
          alt="Time to Level Up! The Graduate Experience"
          className="w-full max-w-[330px] sm:max-w-md md:max-w-[500px] lg:max-w-[580px] h-auto"
        />

        <Link
          to={paths.graduates}
          className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#ea1d24] px-8 py-3.5 text-white transition-transform duration-200 hover:scale-95 active:scale-90"
        >
          <span>View Graduates</span>

          <img
            src="/assets/icons/rocket_white.webp"
            alt=""
            className="h-5 w-auto transition-transform duration-300 ease-out group-hover:-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>

      {/* TODO: Recreate the landing page design. */}

      <div className="relative mt-auto w-full pt-4 md:static">
        <div
          className="absolute bottom-14 left-0 z-10 w-full md:bottom-16"
          aria-hidden="true"
        >
          <div className="retro-stripes w-full" />
        </div>

        <img
          src="/assets/illustrations/cover.webp"
          alt="Retro sci-fi graduates wearing visors"
          className="pointer-events-none relative bottom-0 right-0 z-20 ml-auto block w-[92%] max-w-md object-contain md:absolute md:w-[50%] md:max-w-3xl"
        />
      </div>

    </main>
  );
}

export default HomePage;
