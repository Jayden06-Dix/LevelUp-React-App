import { useParams } from "react-router";
import { getCurrentYear } from "../utils/date.js";
import { useState } from "react";
import { useEffect } from "react";

/**
 * Shows one graduate's details. Connects to: GET /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_graduate_page.png
 */
function ViewGraduatePage() {
  const { graduateId } = useParams();
  const [graduate, setGraduate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchGraduate() {
      try {
        const res = await fetch(`http://localhost:5045/api/graduates/${graduateId}`);

        if (!res.ok) {
          throw new Error("Failed to fetch graduate details");
        }

        const data = await res.json();

        setGraduate(data);
      } 
      catch (err) {
        setError(err.message)
      }
      finally {
        setLoading(false);
      }
    }

    fetchGraduate();
  }, [graduateId]);

  return (
    <section className="px-6 py-16 md:px-16">
      <div className="mb-10 flex w-full items-end gap-3 md:mb-16 md:gap-6">
        <div className="animate-title shrink-0">
          <p className="text-sm uppercase md:text-lg">Level Up {getCurrentYear()}</p>
          <h1 className="whitespace-nowrap text-[5.5vw] uppercase leading-none sm:text-4xl md:text-5xl lg:text-7xl">
          View Graduate <span className="hidden md:inline">Details</span>
          </h1>
        </div>

        <div className="relative z-10 min-w-0 flex-1 pb-1" aria-hidden="true">
          <div className="retro-stripes w-full" />
        </div>
      </div>

      {/* TODO: Recreate the design and load the graduate from the API. */}

      {loading && <p>Loading Graduates...</p>}
      {error && <p className="text-red-500">{error}</p>}


      {graduate && (
        <div>
          <div className="w-full rounded-lg bg-[#dff2d8] px-6 py-3 text-xl text-black">
            <strong className="font-bold">{graduate.firstName}</strong> {graduate.lastName}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-y-6 border-b border-white/20 pb-8 md:flex-nowrap md:gap-x-12">
            <div className="order-1">
              <p className="text-xs uppercase tracking-wider text-orange-400">Phone Number</p>
              <p className="mt-1 text-lg text-white">
                {graduate.phoneNumber || <span className="text-red-500">Field Empty</span>}
              </p>
            </div>

            <div className="order-2 mx-6 h-10 w-px bg-white/20 md:mx-0" />

            <div className="order-3 md:order-5">
              <p className="text-xs uppercase tracking-wider text-orange-400">Age</p>
              <p className="mt-1 text-lg text-white">{graduate.age}</p>
            </div>

            <div className="order-4 h-px w-full bg-white/20 md:hidden" />

            <div className="order-5 w-full md:order-3 md:w-auto">
              <p className="text-xs uppercase tracking-wider text-orange-400">Email Address</p>
              <p className="mt-1 text-lg text-white">{graduate.emailAddress}</p>
            </div>

            <div className="hidden h-10 w-px bg-white/20 md:order-4 md:block" />
          </div>

          <div className="mt-8 flex flex-row items-center gap-6 pb-8 md:gap-12 md:border-b border-white/20">
            <div>
              <p className="text-xs uppercase tracking-wider text-orange-400">Date Created</p>
              <p className="mt-1 text-lg text-white">
                {new Date(graduate.dateCreated).toLocaleDateString()}
              </p>
            </div>

           <div className="h-10 w-px bg-white/20" />

           <div>
             <p className="text-xs uppercase tracking-wider text-orange-400">Last Edited</p>
             <p className="mt-1 text-lg text-white">
               {graduate.dateEdited ? new Date(graduate.dateEdited).toLocaleDateString() : "Never edited"}
             </p>
           </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ViewGraduatePage;
