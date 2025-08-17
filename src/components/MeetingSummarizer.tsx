import { useState } from "react";
import { generateGroqSummary } from "../lib/groq";
import { sendSummaryEmailJS } from "../lib/emailjs";
import toast, { Toaster } from "react-hot-toast";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/solid";

export default function MeetingSummarizer() {
  const [transcript, setTranscript] = useState("");
  const [instruction, setInstruction] = useState("");
  const [summary, setSummary] = useState("");
  const [emails, setEmails] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");

  // Use environment variables for API keys and IDs
  const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || "";
  const EMAILJS_USER_ID = import.meta.env.VITE_EMAILJS_USER_ID || "";
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setTranscript(content);
      };
      reader.readAsText(file);
    } else {
      setMessage("Please select a valid text file (.txt)");
    }
  };

  const handleGenerateSummary = async () => {
    if (!transcript.trim()) {
      toast.error("Please provide a meeting transcript");
      return;
    }
    if (!instruction.trim()) {
      toast.error("Please provide summarization instructions");
      return;
    }
    setIsGenerating(true);
    setMessage("");
    try {
      const result = await generateGroqSummary(
        transcript,
        instruction,
        GROQ_API_KEY
      );
      setSummary(result);
      toast.success("Summary generated successfully!");
    } catch (error) {
      toast.error(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendSummary = async () => {
    if (!summary.trim()) {
      toast.error("Please generate a summary first");
      return;
    }
    if (!emails.trim()) {
      toast.error("Please provide email addresses");
      return;
    }
    setIsSending(true);
    setMessage("");
    try {
      const emailList = emails
        .split(",")
        .map((email) => email.trim())
        .filter(Boolean);
      await sendSummaryEmailJS(
        emailList,
        "Meeting Summary",
        summary.trim(),
        EMAILJS_USER_ID,
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID
      );
      toast.success(`Summary sent successfully to: ${emailList.join(", ")}`);
    } catch (error) {
      toast.error(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-900 text-gray-100 p-0 m-0">
      <Toaster position="top-right" />
      <div className="w-full max-w-4xl flex flex-col gap-10 bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-10 mt-8 mb-8">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-100 tracking-wide">
          Meeting Summarizer
        </h1>
        {/* Transcript Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-gray-200">
            <PaperAirplaneIcon className="w-5 h-5 text-blue-400" /> 1. Meeting
            Transcript
          </h2>
          <input
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-100 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-900 file:text-blue-200 hover:file:bg-blue-800 border border-gray-700 bg-gray-900 rounded-lg focus:ring-2 focus:ring-blue-600 transition"
          />
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste your meeting transcript here..."
            rows={8}
            className="w-full p-3 border border-gray-700 rounded-lg bg-gray-900 text-gray-100 focus:ring-2 focus:ring-blue-600 transition shadow-sm"
          />
        </div>
        {/* Instructions Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-gray-200">
            <CheckCircleIcon className="w-5 h-5 text-green-400" /> 2.
            Summarization Instructions
          </h2>
          <input
            type="text"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="e.g., 'Summarize in bullet points for executives'"
            className="w-full p-3 border border-gray-700 rounded-lg bg-gray-900 text-gray-100 focus:ring-2 focus:ring-green-600 transition shadow-sm"
          />
        </div>
        {/* Generate Summary Button */}
        <div className="text-center">
          <button
            onClick={handleGenerateSummary}
            disabled={isGenerating}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-bold text-lg transition-all duration-300 border border-blue-600"
          >
            {isGenerating ? "Generating..." : "Generate Summary"}
          </button>
        </div>
        {/* Summary Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-gray-200">
            <ExclamationCircleIcon className="w-5 h-5 text-yellow-400" /> 3.
            Generated Summary (Editable)
          </h2>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={10}
            className="w-full p-3 border border-gray-700 rounded-lg bg-gray-900 text-gray-100 focus:ring-2 focus:ring-yellow-600 transition shadow-sm"
          />
        </div>
        {/* Email Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-gray-200">
            <PaperAirplaneIcon className="w-5 h-5 text-purple-400" /> 4. Send
            Summary via Email
          </h2>
          <input
            type="text"
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            placeholder="Enter email addresses (comma-separated)"
            className="w-full p-3 border border-gray-700 rounded-lg bg-gray-900 text-gray-100 focus:ring-2 focus:ring-purple-600 transition shadow-sm"
          />
        </div>
        {/* Send Email Button */}
        <div className="text-center">
          <button
            onClick={handleSendSummary}
            disabled={isSending || !summary}
            className="px-8 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-bold text-lg transition-all duration-300 border border-green-600 flex items-center justify-center gap-2"
          >
            <PaperAirplaneIcon className="w-5 h-5 text-white" />
            {isSending ? "Sending..." : "Send Summary"}
          </button>
        </div>
      </div>
    </div>
  );
}
