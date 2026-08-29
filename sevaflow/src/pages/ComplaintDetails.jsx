import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  MapPin,
  Building2,
  Tag,
  Flag,
  FileText,
  CalendarDays,
  Copy,
  Check,
  Image as ImageIcon,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient";

const getStatusText = (status) => {
  switch (status) {
    case "submitted":
      return "Complaint submitted";
    case "under_review":
      return "Under review";
    case "resolved":
      return "Complaint resolved";
    default:
      return "Status unavailable";
  }
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [evidenceUrl, setEvidenceUrl] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadComplaint();
  }, [id]);

  const loadComplaint = async () => {
    try {
      // --------------------------------
      // Get authenticated user
      // --------------------------------

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        navigate("/login");
        return;
      }

      // --------------------------------
      // Load complaint
      // --------------------------------

      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single();

      if (error) {
        console.error(error);
        setError("We couldn't find this complaint.");
        return;
      }

      setComplaint(data);

      // --------------------------------
      // Generate signed evidence URL
      // --------------------------------

      if (data.evidence_path) {
        const { data: signedData, error: signedError } =
          await supabase.storage
            .from("complaint-evidence")
            .createSignedUrl(data.evidence_path, 60 * 60);

        if (signedError) {
          console.error(
            "Could not load evidence:",
            signedError
          );
        } else {
          setEvidenceUrl(signedData.signedUrl);
        }
      }
    } catch (error) {
      console.error("Complaint details error:", error);
      setError("Something went wrong while loading this complaint.");
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // Copy reference
  // --------------------------------

  const copyReference = async () => {
    if (!complaint?.reference_number) return;

    await navigator.clipboard.writeText(
      complaint.reference_number
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  // --------------------------------
  // Loading
  // --------------------------------

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7ff]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-500" />

          <p className="text-sm font-medium text-slate-500">
            Loading complaint...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------
  // Error
  // --------------------------------

  if (error || !complaint) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7ff] px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <FileText size={25} />
          </div>

          <h2 className="text-2xl font-extrabold text-[#172033]">
            Complaint not found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            We couldn't find the complaint you're looking for.
          </p>

          <button
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#172033] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>

        </div>
      </div>
    );
  }

  // --------------------------------
  // Status
  // --------------------------------

  const underReview =
    complaint.status === "under_review" ||
    complaint.status === "resolved";

  const resolved =
    complaint.status === "resolved";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f7ff] text-[#172033]">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-indigo-400/20 blur-[120px]" />

        <div className="absolute right-[-250px] top-[25%] h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[120px]" />

        <div className="absolute bottom-[-250px] left-[30%] h-[600px] w-[600px] rounded-full bg-violet-400/15 blur-[120px]" />

      </div>

      {/* =========================================
          NAVBAR
      ========================================= */}

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <button
          onClick={() => navigate("/dashboard")}
          className="text-xl font-extrabold tracking-tight text-[#172033] transition hover:opacity-70"
        >
          SevaFlow
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-[#172033]"
        >
          <ArrowLeft size={16} />
          Dashboard
        </button>

      </header>

      {/* =========================================
          MAIN
      ========================================= */}

      <main className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-6 sm:pt-12">

        {/* Back */}

        <button
          onClick={() => navigate("/dashboard")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to complaints
        </button>

        {/* =========================================
            HEADER
        ========================================= */}

        <section className="mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-indigo-600">
            <FileText size={14} />
            COMPLAINT
          </div>

          <h1 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
            {complaint.category}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} />

              Submitted on{" "}
              {new Date(
                complaint.created_at
              ).toLocaleDateString()}
            </span>

            <span className="hidden text-slate-300 sm:block">
              •
            </span>

            <span className="inline-flex items-center gap-2">
              <Building2 size={15} />
              {complaint.department}
            </span>

          </div>

        </section>

        {/* =========================================
            STATUS CARD
        ========================================= */}

        <section className="mb-7 overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-6 shadow-xl shadow-indigo-900/5 backdrop-blur sm:p-8">

          {/* Status heading */}

          <div className="flex flex-col gap-5 border-b border-slate-100 pb-7 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <span className="text-xs font-extrabold tracking-wider text-indigo-500">
                CURRENT STATUS
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-[#172033]">
                {getStatusText(complaint.status)}
              </h2>

            </div>

            <div
              className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                complaint.status === "resolved"
                  ? "bg-emerald-50 text-emerald-600"
                  : complaint.status === "under_review"
                  ? "bg-amber-50 text-amber-600"
                  : "bg-indigo-50 text-indigo-600"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  complaint.status === "resolved"
                    ? "bg-emerald-500"
                    : complaint.status === "under_review"
                    ? "bg-amber-500"
                    : "bg-indigo-500"
                }`}
              />

              {getStatusText(complaint.status)}
            </div>

          </div>

          {/* Timeline */}

          <div className="relative mt-8">

            <div className="absolute left-[17px] top-5 h-[calc(100%-40px)] w-px bg-slate-200" />

            {/* Submitted */}

            <div className="relative flex gap-5 pb-9">

              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 ring-8 ring-white">
                <CheckCircle2 size={19} />
              </div>

              <div className="pt-1">

                <h3 className="font-bold text-[#172033]">
                  Complaint submitted
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Your complaint has been received successfully.
                </p>

              </div>

            </div>

            {/* Under review */}

            <div className="relative flex gap-5 pb-9">

              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-8 ring-white ${
                  underReview
                    ? "bg-amber-100 text-amber-600"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {underReview ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <Circle size={19} />
                )}
              </div>

              <div className="pt-1">

                <h3
                  className={`font-bold ${
                    underReview
                      ? "text-[#172033]"
                      : "text-slate-400"
                  }`}
                >
                  Under review
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  The responsible department will review your complaint.
                </p>

              </div>

            </div>

            {/* Resolution */}

            <div className="relative flex gap-5">

              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-8 ring-white ${
                  resolved
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {resolved ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <Circle size={19} />
                )}
              </div>

              <div className="pt-1">

                <h3
                  className={`font-bold ${
                    resolved
                      ? "text-[#172033]"
                      : "text-slate-400"
                  }`}
                >
                  Resolution
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  The complaint will be marked resolved once the issue is addressed.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* =========================================
            COMPLAINT DETAILS
        ========================================= */}

        <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-xl shadow-indigo-900/5 backdrop-blur">

          <div className="border-b border-slate-100 px-6 py-6 sm:px-8">

            <h2 className="text-2xl font-extrabold tracking-tight">
              Complaint details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Information associated with this complaint.
            </p>

          </div>

          <div className="px-6 sm:px-8">

            {/* Description */}

            <div className="border-b border-slate-100 py-7">

              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-wider text-indigo-500">
                <FileText size={14} />
                YOUR COMPLAINT
              </div>

              <p className="text-base leading-7 text-slate-700">
                {complaint.description}
              </p>

            </div>

            {/* Category */}

            <DetailRow
              icon={<Tag size={18} />}
              label="Category"
              value={complaint.category}
              iconClass="bg-indigo-50 text-indigo-500"
            />

            {/* Department */}

            <DetailRow
              icon={<Building2 size={18} />}
              label="Department"
              value={complaint.department}
              iconClass="bg-teal-50 text-teal-500"
            />

            {/* Priority */}

            <div className="flex items-center justify-between gap-5 border-b border-slate-100 py-5">

              <div className="flex items-center gap-4">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <Flag size={18} />
                </div>

                <span className="text-sm font-semibold text-slate-500">
                  Priority
                </span>

              </div>

              <span
                className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${
                  complaint.priority?.toLowerCase() === "high"
                    ? "bg-red-50 text-red-600"
                    : complaint.priority?.toLowerCase() === "medium"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                {complaint.priority}
              </span>

            </div>

            {/* Location */}

            <DetailRow
              icon={<MapPin size={18} />}
              label="Location"
              value={complaint.location || "Not provided"}
              iconClass="bg-cyan-50 text-cyan-500"
              last={!complaint.evidence_path}
            />

            {/* =========================================
                EVIDENCE
            ========================================= */}

            {complaint.evidence_path && (
              <div className="border-t border-slate-100 py-7">

                <div className="mb-4 flex items-center gap-2 text-xs font-extrabold tracking-wider text-cyan-600">
                  <ImageIcon size={15} />
                  EVIDENCE
                </div>

                {evidenceUrl ? (
                  <div className="overflow-hidden rounded-2xl border border-cyan-100 bg-slate-50">

                    <img
                      src={evidenceUrl}
                      alt="Evidence submitted with complaint"
                      className="max-h-[500px] w-full object-contain"
                    />

                    <div className="border-t border-slate-100 bg-white px-4 py-3">

                      <p className="text-xs font-medium text-slate-400">
                        Photo submitted with this complaint
                      </p>

                    </div>

                  </div>
                ) : (
                  <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10">

                    <div className="text-center">

                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                        <ImageIcon size={22} />
                      </div>

                      <p className="mt-3 text-sm font-semibold text-slate-500">
                        Evidence could not be loaded
                      </p>

                    </div>

                  </div>
                )}

              </div>
            )}

          </div>

        </section>

        {/* =========================================
            REFERENCE
        ========================================= */}

        <section className="mt-7 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-white to-teal-50/70 px-5 py-5 shadow-sm sm:px-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <span className="text-xs font-extrabold tracking-wider text-slate-400">
                COMPLAINT REFERENCE
              </span>

              <div className="mt-1 font-mono text-base font-bold text-[#172033]">
                {complaint.reference_number || "Not available"}
              </div>

            </div>

            {complaint.reference_number && (
              <button
                onClick={copyReference}
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-indigo-600"
              >
                {copied ? (
                  <>
                    <Check size={15} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    Copy reference
                  </>
                )}
              </button>
            )}

          </div>

        </section>

      </main>

    </div>
  );
}

/* =========================================
   DETAIL ROW COMPONENT
========================================= */

function DetailRow({
  icon,
  label,
  value,
  iconClass,
  last = false,
}) {
  return (
    <div
      className={`flex items-center justify-between gap-5 py-5 ${
        !last ? "border-b border-slate-100" : ""
      }`}
    >

      <div className="flex items-center gap-4">

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>

        <span className="text-sm font-semibold text-slate-500">
          {label}
        </span>

      </div>

      <strong className="max-w-[60%] text-right text-sm font-bold text-[#172033] sm:text-base">
        {value}
      </strong>

    </div>
  );
}

export default ComplaintDetails;