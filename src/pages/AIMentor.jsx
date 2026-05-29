import React, { useState } from "react";
import {
  MessageSquare,
  Bot,
  Sparkles,
  ChevronRight,
  BrainCircuit,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function AIMentor() {
  const [question, setQuestion] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold tracking-widest uppercase border border-cyan-100">
            <BrainCircuit className="w-4 h-4" /> Marga Veda Intelligence
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">
            Ask Your <span className="text-cyan-600">AI Career Mentor</span>
          </h1>
          <p className="text-slate-500 text-lg">
            Personalized, intelligent guidance for your professional journey.
          </p>
        </div>

        {/* Input Area */}
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
          <textarea
            placeholder="What is your career goal today? Ask anything..."
            className="w-full bg-white border border-slate-200 rounded-2xl p-6 h-32 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all resize-none"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button
            onClick={() => setShowAnswer(true)}
            className="mt-6 w-full py-4 bg-slate-900 text-white font-black uppercase tracking-widest text-xs rounded-xl hover:bg-cyan-600 transition-all flex items-center justify-center gap-2"
          >
            Launch Mentor Consultation <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* AI Response Area */}
        {showAnswer && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center text-white">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900">Marga AI</h3>
                  <p className="text-xs text-cyan-600 font-bold uppercase tracking-widest">
                    Consulting Status: Initializing
                  </p>
                </div>
              </div>

              <p className="text-slate-600 mb-8 leading-relaxed">
                This feature is currently being engineered. In the future
                version, Marga AI will utilize your profile data to provide:
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Analyze Profile", icon: "📊" },
                  { label: "Career Mapping", icon: "🎯" },
                  { label: "Resource Library", icon: "📚" },
                  { label: "Internship Matching", icon: "🚀" },
                  { label: "Progress Tracking", icon: "📈" },
                  { label: "Job Recommendations", icon: "💼" },
                  { label: "Skill Gap Analysis", icon: "🔍" },
                  { label: "Resume Optimization", icon: "📄" },
                  { label: "Interview Simulation", icon: "🎙️" },
                  { label: "Salary Benchmarking", icon: "💰" },
                  { label: "Networking Insights", icon: "🌐" },
                  { label: "Exam Preparation", icon: "🎓" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center gap-2 text-center hover:border-cyan-200 transition-all"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default AIMentor;