import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Sparkles, Compass, ArrowRight } from "lucide-react";

const features = [
  {
    title: "Streams Explorer",
    description:
      "Explore Science, Commerce, Arts, and other educational streams based on your interests and goals.",
    path: "/streams",
    icon: "🎓",
  },
  {
    title: "Saved Paths",
    description:
      "Access your bookmarked career paths, courses, and recommendations for future reference.",
    path: "/saved",
    icon: "⭐",
  },
  {
    title: "Competitive Exams",
    description:
      "Discover UPSC, KPSC, SSC, Banking, and other competitive exams with preparation guidance.",
    path: "/competitive-exams",
    icon: "📚",
  },
  {
    title: "Programming Roadmaps",
    description:
      "Follow structured learning plans for Python, Java, JavaScript, and other technologies.",
    path: "/programming-roadmap",
    icon: "💻",
  },
  {
    title: "Internship Explorer",
    description:
      "Explore internship opportunities and understand the skills required for each role.",
    path: "/internships",
    icon: "🚀",
  },
  {
    title: "Career Path Planner",
    description:
      "Visualize complete career journeys from learning and projects to internships and jobs.",
    path: "/career-planner",
    icon: "🛤️",
  },
  {
    title: "AI Mentor",
    description:
      "Future AI-powered assistant that will provide personalized career and learning guidance.",
    path: "/ai-mentor",
    icon: "🤖",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <Header />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 bg-white overflow-hidden">
        {/* Soft Light Ambient Glow Effect */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-violet-500/5 via-fuchsia-500/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          {/* Elegant Minimalist Light Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 text-xs font-bold tracking-wider text-slate-600 border border-slate-200/60 shadow-sm animate-fade-in group hover:border-violet-500/30 transition-colors cursor-default">
            <Sparkles className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
            <span className="bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent uppercase tracking-[0.15em]">
              Intelligent Career Guidance
            </span>
          </div>

          {/* High-Contrast Modern Typography */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-8 leading-[1.1] tracking-tight text-slate-900 max-w-4xl">
            Discover Your Perfect{" "}
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 bg-clip-text text-transparent">
              Career Pathway
            </span>
          </h1>

          {/* Clean, Highly-Legible Subtitle */}
          <p className="text-slate-500 text-sm sm:text-base md:text-lg mt-6 max-w-2xl leading-relaxed font-medium">
            MargaVeda decodes academic complexity into clear, step-by-step
            sequential roadmaps—mapping pipelines from core streams to your
            dream graduation tracks and jobs.
          </p>

          {/* Action Control Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto justify-center px-4">
            {/* Primary Action Button */}
            <Link
              to="/streams"
              className="group bg-slate-950 hover:bg-slate-900 text-white px-6 py-3.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98"
            >
              <Compass className="w-4 h-4 text-white group-hover:rotate-45 transition-transform duration-300" />
              Explore Streams
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {/* Secondary Action Outline Button */}
            <button className="px-6 py-3.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-98">
              Learn Platform Architecture
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-5xl font-black text-slate-900 tracking-tight">
              The Marga Veda <span className="text-blue-600">Ecosystem</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              A comprehensive intelligent platform designed to streamline your
              academic sequences, skill development, and professional career
              trajectory.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
              >
                {/* Icon Area */}
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                  {feature.description}
                </p>

                {/* Action Button */}
                <button
                  onClick={() => navigate(feature.path)}
                  className="w-full py-3 bg-slate-900 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-900/10 active:scale-95"
                >
                  Explore Module
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-28 px-10">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Why Choose MargaVeda?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl">
              🎯
            </div>

            <h3 className="text-2xl font-bold mt-6 text-gray-800">
              Career Guidance
            </h3>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Explore multiple career opportunities based on your interests,
              skills, and educational background.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
              🛣️
            </div>

            <h3 className="text-2xl font-bold mt-6 text-gray-800">
              Learning Roadmaps
            </h3>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Get structured step-by-step roadmaps to achieve your dream career
              in technology, commerce, science, and more.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl">
              🚀
            </div>

            <h3 className="text-2xl font-bold mt-6 text-gray-800">
              Future Ready Skills
            </h3>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Learn modern industry skills and discover trending careers with
              real-world opportunities and growth.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
