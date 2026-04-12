import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";

const processingMessages = [
  "Reading document...",
  "Extracting text from PDF...",
  "Understanding agreement...",
  "Analyzing important clauses...",
  "Preparing summary...",
  "Almost ready...",
];

export const ProcessingPage = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const formId = queryParams.get("id");

  useEffect(() => {
    if (!formId) {
      navigate("/upload");
      return;
    }

    let isMounted = true;

    /* 🔁 Animated message interval */
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % processingMessages.length);
    }, 1200);

    /* 🔁 Polling interval */
    const pollingInterval = setInterval(async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/form/${formId}/status`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          console.log("Status API error:", res.status);
          return;
        }

        const data = await res.json();

        console.log("Current Status:", data.status);

        /* ✅ Final condition */
        if (data.status === "ai_done" && isMounted) {
          clearInterval(pollingInterval);
          clearInterval(messageInterval);
          navigate(`/result?id=${formId}`);
        }

        /* ❌ If failed */
        if (data.status === "failed") {
          clearInterval(pollingInterval);
          clearInterval(messageInterval);
          alert("Processing failed");
        }

      } catch (err) {
        console.error("Polling error:", err);
        // ❌ Don't redirect to upload here
      }
    }, 3000);

    return () => {
      isMounted = false;
      clearInterval(messageInterval);
      clearInterval(pollingInterval);
    };
  }, [formId, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
            <LoadingSpinner size="lg" className="mx-auto w-16 h-16" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Analyzing Your Document
          </h1>

          <div className="h-8 mb-8">
            <p className="text-lg text-gray-600 animate-pulse">
              {processingMessages[messageIndex]}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Document uploaded
                </span>
                <span className="text-green-600">✓</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  AI analysis in progress
                </span>
                <LoadingSpinner size="sm" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">
                  Generating report
                </span>
                <span className="text-gray-400">⋯</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-500">
            This usually takes less than 2 minutes. Please don't close this page.
          </p>
        </div>
      </div>
    </div>
  );
};