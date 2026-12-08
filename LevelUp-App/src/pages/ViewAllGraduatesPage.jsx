import { getCurrentYear } from "../utils/date.js";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { paths } from "../routes/paths.js";
/**
 * Lists every graduate. Connects to: GET /api/graduates
 * Design: levelup-designs/{desktop,mobile}/view_all_graduates_page.png
 * Deleting is done from this page with a confirmation popup (delete_graduate_popup.png),
 * which connects to: DELETE /api/graduates/{id}
 */
function ViewAllGraduatesPage() {
  const [graduates, setGraduates] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const [graduateToDelete, setGraduateToDelete] = useState(null);

  async function fetchGraduates() {
    try{
      const response = await fetch('http://localhost:5045/api/graduates');

      if (!response.ok) {
        throw new Error('Failed to fetch graduates')
      }

      const data = await response.json();

      setGraduates(data);
    } 
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGraduates();
  }, []);

  async function handleConfirmDelete() {
    if (!graduateToDelete) return;

    try{
      const response = await fetch(
        `http://localhost:5045/api/graduates/${graduateToDelete.graduateId}`,
         {
          method: "DELETE"
         }
        );

        if (response.ok) {
          setGraduates((prev) => prev.filter((g) => g.graduateId !== graduateToDelete.graduateId));

          setGraduateToDelete(null);
        }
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
      Graduate List
    </h1>
  </div>

  <div className="relative z-10 min-w-0 flex-1 pb-1" aria-hidden="true">
    <div className="retro-stripes w-full" />
  </div>
</div>
    

      {/* TODO: Recreate the design and load the graduates from the API. */}

      {loading && <p>Loading Graduates...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="overflow-hidden rounded-t-xl border border-white/20 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-[#dff2d8] text-black uppercase">
            <tr>
              <th className="px-4 py-3"><div className="flex items-center gap-2">Full Name/Names<img src="/assets/icons/rocket_black.webp" className="h-4 w-auto" /></div></th>
              <th className="hidden md:table-cell px-4 py-3"><div className="flex items-center gap-2">Contact Details<img src="/assets/icons/rocket_black.webp" className="h-4 w-auto" /></div></th>
              <th className="px-4 py-3 text-center"><div className="flex items-center gap-2">Actions</div></th>
            </tr>
          </thead>

          <tbody className="bg-transparent divide-y divide-white/20 text-white">
            {graduates.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-4 py-4 text-center text-gray-500">
                  No records found.
                </td>
              </tr>
            ) : (
              graduates.map((grad) => (
                <tr key={grad.graduateId} className="hover:bg-white/5">
                  <td className="align-top pt-5 md:align-middle md:py-4 px-4 py-3 font-medium text-white">
                    {grad.firstName} {grad.lastName}
                  </td>

                  <td className="hidden md:table-cell px-4 py-3">
                    {grad.emailAddress || grad.phoneNumber ? (
                      grad.emailAddress || grad.phoneNumber
                    ) : (
                      <span className="text-red-500">Field Empty</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-end gap-2.5 md:flex-row md:items-center md:justify-center md:gap-3">
                    <button onClick={() => navigate(paths.viewGraduate(grad.graduateId))} className="w-32 text-center md:w-auto cursor-pointer rounded-full border border-orange-400 px-5 py-1.5 text-xs uppercase tracking-wider text-orange-400 transition hover:bg-orange-400/15 hover:scale-95 active:scale-90">
                      VIEW MODE
                    </button>
                    <button onClick={() => navigate(paths.updateGraduate(grad.graduateId))} className="w-32 text-center md:w-auto cursor-pointer rounded-full border border-green-400 text-green-400 hover:bg-green-400/15 px-5 py-1.5 text-xs uppercase tracking-wider transition hover:scale-95 active:scale-90">
                      UPDATE
                    </button>
                    <button onClick={() => setGraduateToDelete(grad)} className="w-32 text-center md:w-auto cursor-pointer rounded-full border border-red-500 px-5 py-1.5 text-xs uppercase tracking-wider text-red-500 transition hover:bg-red-500/15 hover:scale-95 active:scale-90">
                      DELETE
                    </button>
                    </div>
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>

      {graduateToDelete && (
        <div className="animate-backdrop fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="animate-mac-popup w-full max-w-md bg-[#dff2d8] px-6 py-10 sm:px-8 sm:py-12 text-center text-black shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-widest">DELETE GRADUATE</p>
            <p className="mt-2 text-4xl font-bold uppercase tracking-wider">DELETE</p>
            <p className="mt-2 text-2xl"><strong className="font-bold">{graduateToDelete.firstName}</strong>{" "}{graduateToDelete.lastName}</p>

            <div className="mt-8 flex w-full flex-col items-center gap-4">
            <button onClick={handleConfirmDelete} className="w-full max-w-64 cursor-pointer rounded-full border-2 border-[#ea1d24] py-2.5 text-sm font-bold uppercase tracking-wider text-[#ea1d24] transition hover:bg-[#ea1d24] hover:text-white">
              DELETE
            </button>
            <button onClick={() => setGraduateToDelete(null)} className="w-full max-w-64 cursor-pointer rounded-full border-2 border-[#68b684] py-2.5 text-sm font-bold uppercase tracking-wider text-[#68b684] transition hover:bg-[#68b684] hover:text-white">
              CANCEL
            </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default ViewAllGraduatesPage;
