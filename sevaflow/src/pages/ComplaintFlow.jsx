import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ProgressBar from "../components/complaint/ProgressBar";
import DescribeStep from "../components/complaint/DescribeStep";
import UnderstandingStep from "../components/complaint/UnderstandingStep";
import ReviewStep from "../components/complaint/ReviewStep";
import EvidenceStep from "../components/complaint/EvidenceStep";
import SubmissionStep from "../components/complaint/SubmissionStep";

import { supabase } from "../lib/supabaseClient";

function ComplaintFlow() {
  const navigate = useNavigate();

  // --------------------------------
  // Complaint state
  // --------------------------------

  const [step, setStep] = useState(1);

  const [description, setDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [location, setLocation] = useState("");

  const [evidenceFile, setEvidenceFile] = useState(null);

  const [analysisStatus, setAnalysisStatus] = useState("idle");
  const [submissionStatus, setSubmissionStatus] = useState("idle");

  // --------------------------------
  // Step 1 → Step 2
  // Actual backend API call
  // --------------------------------

  const analyzeComplaint = async () => {
    setAnalysisStatus("loading");

    try {
      const response = await axios.post(
        "https://sevaflow-server.onrender.com/api/analyze",
        {
          description,
        }
      );

      console.log("Analysis response:", response.data);

      setAnalysis(response.data.data);

      setAnalysisStatus("success");
      setStep(2);
    } catch (error) {
      console.error("Analysis failed:", error);

      setAnalysisStatus("error");
    }
  };

  // --------------------------------
  // Upload evidence + submit
  // --------------------------------

  const submitComplaint = async () => {
    setSubmissionStatus("submitting");
    setStep(5);

    try {
      // --------------------------------
      // Get authenticated user
      // --------------------------------

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("User is not authenticated");
      }

      // --------------------------------
      // Upload evidence if provided
      // --------------------------------

      let evidencePath = null;

      if (evidenceFile) {
        const fileExtension =
          evidenceFile.name.split(".").pop();

        const fileName = `${Date.now()}.${fileExtension}`;

        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } =
          await supabase.storage
            .from("complaint-evidence")
            .upload(filePath, evidenceFile, {
              cacheControl: "3600",
              upsert: false,
            });

        if (uploadError) {
          throw uploadError;
        }

        evidencePath = filePath;
      }

      // --------------------------------
      // Create complaint
      // --------------------------------

      const referenceNumber =
        "SF-" +
        Math.floor(10000 + Math.random() * 90000);

      const { data, error } = await supabase
        .from("complaints")
        .insert({
          user_id: user.id,

          description,

          summary: analysis.summary,

          category: analysis.category,

          department: analysis.department,

          priority: analysis.priority,

          location: location || null,

          evidence_path: evidencePath,

          status: "submitted",

          reference_number: referenceNumber,
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      console.log("Complaint created:", data);

      setSubmissionStatus("success");

      setTimeout(() => {
        navigate(`/complaints/${data.id}`);
      }, 1200);
    } catch (error) {
      console.error("Submission failed:", error);

      setSubmissionStatus("error");
    }
  };

  // --------------------------------
  // Render
  // --------------------------------

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-teal-100 text-[#172033]">

      {/* --------------------------------
          Background decoration
      -------------------------------- */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-indigo-400/20 blur-[120px]" />

        <div className="absolute -right-48 top-[20%] h-[600px] w-[600px] rounded-full bg-teal-400/20 blur-[120px]" />

        <div className="absolute bottom-[-250px] left-[30%] h-[500px] w-[500px] rounded-full bg-violet-400/20 blur-[120px]" />

      </div>

      {/* --------------------------------
          Progress
      -------------------------------- */}

      <ProgressBar currentStep={step} />

      {/* --------------------------------
          Main
      -------------------------------- */}

      <main className="mx-auto flex min-h-[calc(100vh-100px)] max-w-5xl justify-center px-6 py-12">

        {/* STEP 1 */}

        {step === 1 && (
          <DescribeStep
            description={description}
            setDescription={setDescription}
            onContinue={analyzeComplaint}
            loading={analysisStatus === "loading"}
          />
        )}

        {/* STEP 2 */}

        {step === 2 && analysis && (
          <UnderstandingStep
            description={description}
            analysis={analysis}
            onContinue={() => setStep(3)}
            onChange={() => {
              setAnalysisStatus("idle");
              setStep(1);
            }}
          />
        )}

        {/* STEP 3 — EVIDENCE */}

        {step === 3 && (
          <EvidenceStep
            location={location}
            setLocation={setLocation}
            evidenceFile={evidenceFile}
            setEvidenceFile={setEvidenceFile}
            onSkip={() => setStep(4)}
            onContinue={() => setStep(4)}
          />
        )}

        {/* STEP 4 — REVIEW */}

        {step === 4 && analysis && (
          <ReviewStep
            analysis={analysis}
            location={location}
            evidenceFile={evidenceFile}
            onBack={() => setStep(3)}
            onContinue={submitComplaint}
          />
        )}

        {/* STEP 5 — SUBMISSION */}

        {step === 5 && (
          <SubmissionStep
            status={submissionStatus}
            onRetry={submitComplaint}
            onDone={() => navigate("/dashboard")}
          />
        )}

      </main>

    </div>
  );
}

export default ComplaintFlow;