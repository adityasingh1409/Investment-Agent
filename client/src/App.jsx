import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { FiSearch } from "react-icons/fi";

function App() {
  const [company, setCompany] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const confidence =
    answer.match(/CONFIDENCE_SCORE:\s*(\d+)/i)?.[1] ||
    answer.match(/## Confidence[\s\S]*?(\d+)/i)?.[1] ||
    "";

  const handleSubmit = async () => {
    if (!company.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
        }),
      });

      const data = await response.json();
      console.log(data);
      console.log(data.answer);

      setAnswer(data.answer);
    } catch (error) {
      setAnswer("❌ Unable to fetch company analysis.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Heading */}

        <h1 className="text-5xl font-bold text-center">
          AI Investment Research Agent
        </h1>

        <p className="text-center text-slate-400 mt-4">
          Analyze any public company using AI, LangChain & LangGraph
        </p>
        {confidence && (
          <div className="mt-4 flex justify-center">
            <div className="bg-blue-600 px-5 py-2 rounded-full font-semibold">
              Confidence : {confidence}%
            </div>
          </div>
        )}

        {/* Search */}

        <div className="mt-10 flex gap-4">

          <div className="flex items-center flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4">

            <FiSearch className="text-slate-400 text-xl" />

            <input
              className="w-full bg-transparent p-4 outline-none"
              placeholder="Enter Company Name..."
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
            />

          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-8 rounded-xl font-semibold"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>

        </div>

        {/* Loading */}

        {loading && (
          <div className="mt-10 bg-slate-900 rounded-xl p-6 border border-slate-700">

            <div className="flex items-center gap-4">

              <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

              <p className="text-slate-300">
                AI is researching <b>{company}</b>...
              </p>

            </div>

          </div>
        )}
        
        {!answer && !loading && (
          <div className="mt-16 text-center text-slate-500">

            <h2 className="text-2xl font-semibold">
              Start Your Investment Research
            </h2>

            <p className="mt-3">
              Enter a company name like Apple, Microsoft, Tesla or Nvidia.
            </p>

          </div>
        )}



        {/* Result */}

        {answer && !loading && /\bINVEST\b/i.test(answer) && (
          <div className="mt-8 bg-green-600 rounded-xl p-4 text-center text-2xl font-bold shadow-lg">
            🟢 INVEST
          </div>
        )}

        {answer && !loading && /\bPASS\b/i.test(answer) && (
          <div className="mt-8 bg-red-600 rounded-xl p-4 text-center text-2xl font-bold shadow-lg">
            🔴 PASS
          </div>
        )}

        {answer && !loading && (
          <div className="mt-8 bg-slate-900 border border-slate-700 rounded-2xl p-8">

            <div className="prose prose-invert max-w-none">

              <ReactMarkdown>
                {answer}
              </ReactMarkdown>

            </div>

          </div>
        )}
        <div className="text-center text-slate-500 mt-10 text-sm">
          Built with React • Express • LangChain • LangGraph • Gemini • Financial Modeling Prep
        </div>

      </div>
      

    </div>
  );
}

export default App;