import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  LogOut,
  Plus,
  FileText,
  Clock3,
  CheckCircle2,
  MapPin,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";

const ITEMS_PER_PAGE = 5;

const formatStatus = (status) => {
  switch (status) {
    case "submitted":
      return "Submitted";
    case "under_review":
      return "Under review";
    case "resolved":
      return "Resolved";
    default:
      return "Unknown";
  }
};

function Dashboard() {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        navigate("/login");
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        throw error;
      }

      setComplaints(data || []);
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const pendingComplaints = complaints.filter(
    (complaint) => complaint.status !== "resolved"
  ).length;

  const completedComplaints = complaints.filter(
    (complaint) => complaint.status === "resolved"
  ).length;

  const userName =
    user?.user_metadata?.full_name?.split(" ")[0] || "there";

  // =====================================================
  // PAGINATION
  // =====================================================

  const totalPages = Math.ceil(
    complaints.length / ITEMS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * ITEMS_PER_PAGE;

  const endIndex =
    startIndex + ITEMS_PER_PAGE;

  const currentComplaints =
    complaints.slice(startIndex, endIndex);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((page) => page + 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((page) => page - 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-teal-100">
        <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/80 px-6 py-4 text-sm font-semibold text-slate-600 shadow-xl backdrop-blur">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          Loading your dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-teal-100 text-[#172033]">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-indigo-400/25 blur-[120px]" />

        <div className="absolute -right-48 top-[20%] h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[120px]" />

        <div className="absolute bottom-[-250px] left-[30%] h-[500px] w-[500px] rounded-full bg-violet-400/20 blur-[120px]" />

      </div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <button
          onClick={() => navigate("/dashboard")}
          className="text-xl font-extrabold tracking-[-0.5px] text-[#172033]"
        >
          SevaFlow
        </button>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-white/70 bg-white/60 px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-md"
        >
          <LogOut size={16} />
          Sign out
        </button>

      </header>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="mx-auto max-w-6xl px-6 pb-20">


        {/* ===================================================
            WELCOME
        =================================================== */}

        <section className="flex flex-col justify-between gap-7 pb-10 pt-10 md:flex-row md:items-end">

          <div>

            <div className="mb-4 inline-flex items-center rounded-full border border-indigo-200/70 bg-white/70 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.15em] text-indigo-600 shadow-sm backdrop-blur">
              YOUR DASHBOARD
            </div>

            <h1 className="text-4xl font-extrabold tracking-[-1.8px] sm:text-5xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-teal-500 bg-clip-text text-transparent">
                {userName}.
              </span>
            </h1>

            <p className="mt-3 text-base leading-7 text-slate-500 sm:text-lg">
              Here's an overview of your complaints.
            </p>

          </div>

          <button
            onClick={() => navigate("/complaints/new")}
            className="inline-flex w-fit items-center gap-2.5 rounded-xl bg-[#172033] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition duration-200 hover:-translate-y-1 hover:shadow-2xl"
          >
            <Plus size={18} />
            File a complaint
            <ArrowRight size={17} />
          </button>

        </section>


        {/* ===================================================
            STATS
        =================================================== */}

        <section className="grid gap-5 md:grid-cols-3">

          {/* Total */}

          <div className="group relative overflow-hidden rounded-2xl border border-indigo-100/80 bg-white/80 p-6 shadow-lg shadow-indigo-900/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-indigo-100/70 blur-2xl" />

            <div className="relative flex items-start justify-between">

              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total complaints
                </p>

                <p className="mt-3 text-4xl font-extrabold tracking-tight text-[#172033]">
                  {complaints.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <FileText size={21} />
              </div>

            </div>

          </div>


          {/* Pending */}

          <div className="group relative overflow-hidden rounded-2xl border border-amber-100/80 bg-white/80 p-6 shadow-lg shadow-amber-900/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-100/70 blur-2xl" />

            <div className="relative flex items-start justify-between">

              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Pending
                </p>

                <p className="mt-3 text-4xl font-extrabold tracking-tight text-[#172033]">
                  {pendingComplaints}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock3 size={21} />
              </div>

            </div>

          </div>


          {/* Resolved */}

          <div className="group relative overflow-hidden rounded-2xl border border-emerald-100/80 bg-white/80 p-6 shadow-lg shadow-emerald-900/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-100/70 blur-2xl" />

            <div className="relative flex items-start justify-between">

              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Resolved
                </p>

                <p className="mt-3 text-4xl font-extrabold tracking-tight text-[#172033]">
                  {completedComplaints}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={21} />
              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            COMPLAINTS
        =================================================== */}

        <section className="mt-14">

          <div className="mb-6 flex items-end justify-between">

            <div>

              <div className="flex items-center gap-2">

                <h2 className="text-2xl font-extrabold tracking-[-0.8px] sm:text-3xl">
                  Your complaints
                </h2>

                {complaints.length > 0 && (
                  <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-600">
                    {complaints.length}
                  </span>
                )}

              </div>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Track the complaints you've submitted.
              </p>

            </div>

          </div>


          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {complaints.length === 0 ? (

            <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/70 px-6 py-16 text-center shadow-xl shadow-indigo-900/5 backdrop-blur-xl sm:px-10">

              <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />

              <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-teal-200/30 blur-3xl" />

              <div className="relative">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600 shadow-sm">
                  <FileText size={27} />
                </div>

                <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.7px]">
                  No complaints yet
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
                  When you file a complaint, it will appear here so you can
                  follow its progress.
                </p>

                <button
                  onClick={() => navigate("/complaints/new")}
                  className="mt-7 inline-flex items-center gap-2.5 rounded-xl bg-[#172033] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  File your first complaint
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>

          ) : (

            <>

              {/* =================================================
                  COMPLAINT LIST
              ================================================= */}

              <div className="space-y-4">

                {currentComplaints.map((complaint) => (

                  <button
                    key={complaint.id}
                    onClick={() =>
                      navigate(`/complaints/${complaint.id}`)
                    }
                    className="group w-full rounded-2xl border border-white/80 bg-white/80 p-5 text-left shadow-lg shadow-slate-900/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-xl sm:p-6"
                  >

                    {/* Top */}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                      <div className="flex min-w-0 items-start gap-4">

                        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 sm:flex">
                          <FileText size={20} />
                        </div>

                        <div className="min-w-0">

                          <div className="mb-2 flex flex-wrap items-center gap-2">

                            <span className="text-xs font-extrabold tracking-wide text-slate-400">
                              {complaint.reference_number || "COMPLAINT"}
                            </span>

                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                complaint.status === "resolved"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : complaint.status === "under_review"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-indigo-100 text-indigo-700"
                              }`}
                            >
                              {formatStatus(complaint.status)}
                            </span>

                          </div>

                          <h3 className="text-lg font-extrabold tracking-[-0.4px] text-[#172033] sm:text-xl">
                            {complaint.category}
                          </h3>

                        </div>

                      </div>


                      <ChevronRight
                        size={21}
                        className="hidden shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500 sm:block"
                      />

                    </div>


                    {/* Summary */}

                    <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-500 sm:ml-[60px] sm:text-base">
                      {complaint.summary || complaint.description}
                    </p>


                    {/* Bottom */}

                    <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:ml-[60px] sm:flex-row sm:items-center sm:justify-between">

                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">

                        <span>
                          Submitted{" "}
                          {new Date(
                            complaint.created_at
                          ).toLocaleDateString()}
                        </span>

                        {complaint.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={13} />
                            {complaint.location}
                          </span>
                        )}

                      </div>

                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 transition group-hover:text-indigo-700">
                        View details
                        <ArrowRight
                          size={15}
                          className="transition group-hover:translate-x-0.5"
                        />
                      </span>

                    </div>

                  </button>

                ))}

              </div>


              {/* =================================================
                  PAGINATION
              ================================================= */}

              {totalPages > 1 && (

                <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/70 px-5 py-4 shadow-lg shadow-slate-900/5 backdrop-blur sm:flex-row">

                  {/* Page information */}

                  <p className="text-sm font-medium text-slate-500">
                    Showing{" "}
                    <span className="font-bold text-slate-700">
                      {startIndex + 1}
                    </span>
                    {" – "}
                    <span className="font-bold text-slate-700">
                      {Math.min(
                        endIndex,
                        complaints.length
                      )}
                    </span>
                    {" of "}
                    <span className="font-bold text-slate-700">
                      {complaints.length}
                    </span>
                  </p>


                  {/* Controls */}

                  <div className="flex items-center gap-2">

                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={16} />
                      Previous
                    </button>


                    {/* Page numbers */}

                    <div className="hidden items-center gap-1 sm:flex">

                      {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                      ).map((page) => (

                        <button
                          key={page}
                          onClick={() => {
                            setCurrentPage(page);

                            window.scrollTo({
                              top: 0,
                              behavior: "smooth",
                            });
                          }}
                          className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition ${
                            currentPage === page
                              ? "bg-[#172033] text-white shadow-md"
                              : "text-slate-500 hover:bg-white hover:text-indigo-600"
                          }`}
                        >
                          {page}
                        </button>

                      ))}

                    </div>


                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight size={16} />
                    </button>

                  </div>

                </div>

              )}

            </>

          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;