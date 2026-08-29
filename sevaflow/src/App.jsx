import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ComplaintFlow from "./pages/ComplaintFlow";
import ComplaintDetails from "./pages/ComplaintDetails";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/complaints/new" element={<ProtectedRoute><ComplaintFlow /></ProtectedRoute>} />

        <Route path="/complaints/:id" element={<ProtectedRoute><ComplaintDetails /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
/*import { useState, useEffect } from "react";
import axios from "axios";
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import "./App.css";
const DEMO_MODE = true;

function App() {
  const [step, setStep] = useState("home");
  const [description, setDescription] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [analysis, setAnalysis] = useState(null);
  const [analysisStatus, setAnalysisStatus] = useState("idle");
  const [location, setLocation] = useState("");

  useEffect(() => {
    if (step === "submitting") {
      submitComplaint();
    }
  }, [step]);

  const submitComplaint = async () => {
    setSubmissionStatus("submitting");

    if (DEMO_MODE) {
      setTimeout(() => {
        setSubmissionStatus("success");
        setStep("submitted");
      }, 1000);

      return;
    }

    const slowTimer = setTimeout(() => {
      setSubmissionStatus("slow");
    }, 2000);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/complaints",
        {
          description,
          category: analysis.category,
          department: analysis.department,
          priority: analysis.priority,
          summary: analysis.summary,
          location,
        },
      );

      clearTimeout(slowTimer);

      console.log(response.data);

      setSubmissionStatus("success");
      setStep("submitted");
    } catch (error) {
      clearTimeout(slowTimer);

      console.error(error);
      setSubmissionStatus("error");
    }
  };

  const analyzeComplaint = async () => {
    setAnalysisStatus("loading");

    if (DEMO_MODE) {
      setTimeout(() => {
        setAnalysis({
          category: "Road / Pothole",
          department: "Municipal Services",
          priority: "Medium",
          summary:
            "A large pothole has been reported outside the user's apartment and has remained unresolved for several months.",
        });

        setAnalysisStatus("success");
        setStep("understanding");
      }, 500);

      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/analyze", {
        description,
      });

      setAnalysis(response.data.data);
      setAnalysisStatus("success");
      setStep("understanding");
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalysisStatus("error");
    }
  };
  if (step === "home") {
    return (
      <div className="app">
        <header className="navbar">
          <div className="brand">
            <div className="brand-mark">S</div>
            <span>SevaFlow</span>
          </div>

          <div className="nav-status">
            <span className="status-dot"></span>
            Public service assistant
          </div>
        </header>

        <main className="hero">
          <section className="hero-content">
            <div className="eyebrow">
              <Sparkles size={16} />A simpler way to reach government services
            </div>

            <h1>
              Tell us what's wrong.
              <br />
              <span>We'll figure out the rest.</span>
            </h1>

            <p className="hero-description">
              Describe a problem in your own words. SevaFlow helps identify the
              right department, prepares your complaint, and keeps your progress
              safe.
            </p>

            <button
              className="primary-button"
              onClick={() => setStep("describe")}
            >
              Report a problem
              <ArrowRight size={19} />
            </button>

            <div className="trust-row">
              <div>
                <ShieldCheck size={17} />
                No complicated forms
              </div>

              <div>
                <MapPin size={17} />
                Location when you need it
              </div>
            </div>
          </section>

          <section className="example-card">
            <div className="example-header">
              <span>Try saying</span>
              <span className="example-badge">Example</span>
            </div>

            <div className="example-text">
              "The streetlights near my house haven't worked for two weeks."
            </div>

            <div className="example-result">
              <div className="result-icon">💡</div>

              <div>
                <div className="result-label">We can help with</div>
                <div className="result-title">Street lighting complaint</div>
              </div>

              <div className="result-arrow">
                <ArrowRight size={18} />
              </div>
            </div>
          </section>
        </main>

        <footer>
          <span>SevaFlow</span>
          <span>Prototype • Built for Build What Moves India</span>
        </footer>
      </div>
    );
  }

  if (step === "describe") {
    return (
      <div className="flow-page">
        <div className="flow-container">
          <div className="step-label">STEP 1 OF 5</div>

          <h1>Report a problem</h1>

          <p className="page-description">
            Describe the problem in your own words. Don't worry about using
            official terminology.
          </p>

          <div className="form-card">
            <label htmlFor="description">What's wrong?</label>

            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="There is a huge pothole outside..."
              maxLength={500}
            />

            <div className="character-count">{description.length} / 500</div>
          </div>

          {analysisStatus === "error" && (
            <div className="error-message">
              We couldn't understand the complaint right now. Please try again.
            </div>
          )}

          <div className="action-row">
            <button
              className="primary-button"
              disabled={
                description.trim().length === 0 || analysisStatus === "loading"
              }
              onClick={analyzeComplaint}
            >
              {analysisStatus === "loading"
                ? "Understanding..."
                : "Understand my complaint"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "understanding" && analysis) {
    return (
      <div className="flow-page">
        <div className="flow-container">
          <div className="step-label">STEP 2 OF 5</div>

          <h1>Here's what we understood</h1>

          <p className="page-description">
            We turned your description into a complaint that can be routed to
            the right department.
          </p>

          <div className="result-card">
            <div className="result-section">
              <span className="result-label">YOUR DESCRIPTION</span>
              <p>{description}</p>
            </div>

            <div className="result-grid">
              <div>
                <span className="result-label">CATEGORY</span>
                <strong>{analysis.category}</strong>
              </div>

              <div>
                <span className="result-label">DEPARTMENT</span>
                <strong>{analysis.department}</strong>
              </div>

              <div>
                <span className="result-label">PRIORITY</span>
                <strong>{analysis.priority}</strong>
              </div>
            </div>

            <div className="result-section">
              <span className="result-label">SUMMARY</span>
              <p>{analysis.summary}</p>
            </div>
          </div>

          <div className="action-row">
            <button
              className="secondary-button"
              onClick={() => setStep("describe")}
            >
              Change description
            </button>

            <button
              className="primary-button"
              onClick={() => setStep("review")}
            >
              Yes, continue <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (step === "review" && analysis) {
    return (
      <div className="flow-page">
        <div className="flow-container">
          <div className="step-label">STEP 3 OF 5</div>

          <h1>Review your complaint</h1>

          <p className="page-description">
            Make sure everything looks correct before we submit it.
          </p>

          <div className="review-card">
            <div>
              <span className="result-label">COMPLAINT</span>
              <p>{analysis.summary}</p>
            </div>

            <div className="review-row">
              <span>Category</span>
              <strong>{analysis.category}</strong>
            </div>

            <div className="review-row">
              <span>Department</span>
              <strong>{analysis.department}</strong>
            </div>

            <div className="review-row">
              <span>Priority</span>
              <strong>{analysis.priority}</strong>
            </div>

            <div className="review-row">
              <span>Location</span>
              <strong>{location || "Not provided"}</strong>
            </div>
          </div>

          <div className="action-row">
            <button
              className="secondary-button"
              onClick={() => setStep("describe")}
            >
              Go back
            </button>

            <button
              className="primary-button"
              onClick={() => setStep("evidence")}
            >
              Continue <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "evidence") {
    return (
      <div className="flow-page">
        <div className="flow-container">
          <div className="step-label">STEP 4 OF 5</div>

          <h1>Add evidence</h1>

          <p className="page-description">
            A photo or location can help the department understand the problem.
            Both are optional.
          </p>

          <div className="form-card">
            <label>Photo</label>

            <input type="file" />

            <label className="location-label">Location</label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
            />
          </div>

          <div className="action-row">
            <button
              className="secondary-button"
              onClick={() => setStep("submitting")}
            >
              Skip
            </button>

            <button
              className="primary-button"
              onClick={() => setStep("submitting")}
            >
              Continue <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "submitting") {
    return (
      <div className="flow-page">
        <div className="flow-container submitting-container">
          <div className="step-label">STEP 5 OF 5</div>

          <div className="status-icon loading-icon">
            <div className="loader"></div>
          </div>

          <h1>Submitting your complaint</h1>

          {submissionStatus === "submitting" && (
            <div className="status-content">
              <p className="page-description">
                We're securely sending your complaint to the service.
              </p>

              <div className="submission-card">
                <div className="submission-row">
                  <span>Complaint</span>
                  <strong>{analysis?.category}</strong>
                </div>

                <div className="submission-row">
                  <span>Department</span>
                  <strong>{analysis?.department}</strong>
                </div>

                <div className="submission-row">
                  <span>Location</span>
                  <strong>{location || "Not provided"}</strong>
                </div>
              </div>

              <p className="safe-message">
                Please don't close or refresh this page.
              </p>
            </div>
          )}

          {submissionStatus === "slow" && (
            <div className="status-content">
              <p className="page-description">
                The government service is taking longer than usual.
              </p>

              <div className="slow-card">
                <strong>Your complaint is still being processed.</strong>

                <p>
                  This may take a little longer. Please keep this page open.
                </p>
              </div>

              <p className="safe-message">
                Your complaint won't be lost if the service is temporarily slow.
              </p>
            </div>
          )}

          {submissionStatus === "error" && (
            <div className="status-content">
              <div className="error-card">
                <h2>We couldn't complete the submission</h2>

                <p>
                  The government service is temporarily unavailable. Your
                  complaint has not been submitted.
                </p>

                <button className="primary-button" onClick={submitComplaint}>
                  Try again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (step === "submitted") {
    return (
      <div className="flow-page">
        <div className="flow-container submitted-container">
          <div className="success-icon">✓</div>

          <div className="step-label">COMPLETED</div>

          <h1>Complaint submitted</h1>

          <p className="page-description">
            Your complaint has been successfully submitted and is ready to be
            tracked.
          </p>

          <div className="reference-card">
            <span className="result-label">COMPLAINT REFERENCE</span>

            <strong>SF-48291</strong>

            <p>Keep this reference number for future updates.</p>
          </div>

          <div className="submitted-details">
            <div>
              <span>Category</span>
              <strong>{analysis?.category}</strong>
            </div>

            <div>
              <span>Department</span>
              <strong>{analysis?.department}</strong>
            </div>
          </div>

          <div className="action-row submitted-actions">
            <button
              className="primary-button"
              onClick={() => setStep("tracking")}
            >
              Track complaint
              <ArrowRight size={18} />
            </button>
          </div>

          <p className="confirmation-note">
            You can use your reference number to check the status of this
            complaint.
          </p>
        </div>
      </div>
    );
  }

  if (step === "tracking") {
    return (
      <div className="flow-page">
        <p>Complaint #SF-48291</p>

        <h1>Complaint status</h1>

        <div>
          <p>✓ Complaint submitted</p>
          <p>✓ Sent to the responsible department</p>
          <p>○ Under review</p>
          <p>○ Resolution</p>
        </div>
      </div>
    );
  }
}

export default App;
*/
