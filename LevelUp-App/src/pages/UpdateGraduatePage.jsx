import { useParams } from "react-router";
import { getCurrentYear } from "../utils/date.js";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { paths } from "../routes/paths.js";

/**
 * Form to edit a graduate. Connects to: GET /api/graduates/{id} and PUT /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/update_graduate_page.png
 */
function UpdateGraduatePage() {
  const { graduateId } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({firstName: "", lastName: "", emailAddress: "", phoneNumber: "", dateOfBirth: ""});

  useEffect(() => {
      async function fetchGraduate() {
        try {
          const res = await fetch(`http://localhost:5045/api/graduates/${graduateId}`);

          if (!res.ok) {
            throw new Error("Failed to fetch graduate details");
          }
  
          const data = await res.json();
  
          setFormData({ firstName: data.firstName, lastName: data.lastName, emailAddress: data.emailAddress, phoneNumber: data.phoneNumber || "", dateOfBirth: data.dateOfBirth });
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

    function handleChange(e) {
      const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    async function handleSubmit(e) {
      e.preventDefault();

      setError(null);

      try{
        const res = await fetch(`http://localhost:5045/api/graduates/${graduateId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData),
        });

        if(!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to update graduate");
        }

        navigate(paths.graduates);
      } catch (err) {
        setError(err.message);
      }
    }

  return (
    <section className="px-6 py-16 md:px-16">
      <div className="mb-10 flex w-full items-end gap-3 md:mb-16 md:gap-6">
        <div className="animate-title shrink-0">
          <p className="text-sm uppercase md:text-lg">Level Up {getCurrentYear()}</p>
            <h1 className="whitespace-nowrap text-[5.5vw] uppercase leading-none sm:text-4xl md:text-5xl lg:text-7xl">
              Update Graduate
            </h1>
        </div>

        <div className="relative z-10 min-w-0 flex-1 pb-1" aria-hidden="true">
          <div className="retro-stripes w-full" />
        </div>
      </div>

      {loading && <p>Loading Graduates...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* TODO: Recreate the design, load the graduate and send the changes to the API. */}
      <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-y-9 md:grid-cols-2 md:gap-x-20 md:gap-y-14"
      >
        <div className="flex flex-col">
          <label
            htmlFor="Graduatename"
            className="mb-4 text-xs font-bold tracking-widest text-[#e68a1e] uppercase"
          >
            Name
          </label>
          <input
            id="Graduatename"
            name="firstName"
            type="text"
            required
            value={formData.firstName}
            onChange={handleChange}
            className="border-b border-neutral-600 bg-transparent py-2 text-white outline-none transition-colors focus:border-[#e68a1e]"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="Graduatesurname"
            className="mb-4 text-xs font-bold tracking-widest text-[#e68a1e] uppercase"
          >
            Surname
          </label>
          <input
            id="Graduatesurname"
            name="lastName"
            type="text"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="border-b border-neutral-600 bg-transparent py-2 text-white outline-none transition-colors focus:border-[#e68a1e]"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="Graduatenumber"
            className="mb-4 text-xs font-bold tracking-widest text-[#e68a1e] uppercase"
          >
            Phone Number
          </label>
          <input
            id="Graduatenumber"
            name="phoneNumber"
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={handleChange}
            className="border-b border-neutral-600 bg-transparent py-2 text-white outline-none transition-colors focus:border-[#e68a1e]"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="GraduateEmail"
            className="mb-4 text-xs font-bold tracking-widest text-[#e68a1e] uppercase"
          >
            Email Address
          </label>
          <input
            id="GraduateEmail"
            name="emailAddress"
            type="email"
            required
            value={formData.emailAddress}
            onChange={handleChange}
            className="border-b border-neutral-600 bg-transparent py-2 text-white outline-none transition-colors focus:border-[#e68a1e]"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="GraduateDOB"
            className="mb-4 text-xs font-bold tracking-widest text-[#e68a1e] uppercase"
          >
            Date of Birth
          </label>
          <input
            id="GraduateDOB"
            name="dateOfBirth"
            type="date"
            required
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="border-b border-neutral-600 bg-transparent py-2 text-white outline-none transition-colors focus:border-[#e68a1e] [color-scheme:dark]"
          />
        </div>

        <div className="mt-2 flex justify-center md:mt-0 md:items-end md:justify-end">
          <button
          type="submit"
          className="group inline-flex w-[85%] cursor-pointer items-center justify-center gap-6 rounded-full bg-[#ea1d24] px-6 py-3 font-['Micro_5'] text-2xl font-bold uppercase tracking-wider text-white transition-transform duration-200 hover:scale-95 hover:bg-[#c8141a] active:scale-90 md:w-auto md:gap-3 md:px-8 md:py-3.5 md:text-3xl"
          >
            <span>Update Graduate</span>
            <img  src="/assets/icons/rocket_white.webp" 
                  alt="" 
                  className="h-5 w-auto transition-transform duration-300 ease-out group-hover:-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </form>
    </section>
  );
}

export default UpdateGraduatePage;
