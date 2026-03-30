"use client";
import { useState } from "react";

const CATEGORIES = ["Housing", "Transportation", "Food & Groceries", "Utilities", "Insurance", "Debt Payments", "Savings", "Retirement Contributions", "Healthcare", "Entertainment & Dining", "Clothing", "Personal Care", "Education", "Gifts", "Travel", "Subscriptions", "Other"];
const RISK_TOLERANCES = ["Conservative", "Moderate", "Aggressive", "Very Aggressive"];
const TIME_HORIZONS = ["1-3 years", "3-5 years", "5-10 years", "10-20 years", "20+ years"];
const GOALS = ["Emergency Fund", "Retirement", "Home Purchase", "Debt Payoff", "Wealth Building", "Education", "Travel", "General Security"];

export default function BudgetPlannerPage() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState(
    Object.fromEntries(CATEGORIES.map((c) => [c, ""]))
  );
  const [financialGoals, setFinancialGoals] = useState("");
  const [riskTolerance, setRiskTolerance] = useState("Moderate");
  const [timeHorizon, setTimeHorizon] = useState("5-10 years");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const updateExpense = (cat: string, value: string) =>
    setExpenses((prev) => ({ ...prev, [cat]: value }));

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ income, ...expenses, financialGoals, riskTolerance, timeHorizon }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch {
      setOutput("Error generating budget plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(60°, 70%, 55%)" }}>AI Budget Planner</h1>
          <p className="text-gray-400">Build a comprehensive personal finance dashboard and budget plan</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-4">Income & Goals</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Monthly Income ($)</label>
                  <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="8500" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Risk Tolerance</label>
                  <select value={riskTolerance} onChange={(e) => setRiskTolerance(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {RISK_TOLERANCES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Time Horizon</label>
                  <select value={timeHorizon} onChange={(e) => setTimeHorizon(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {TIME_HORIZONS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Financial Goals</label>
                  <input value={financialGoals} onChange={(e) => setFinancialGoals(e.target.value)} placeholder="Retirement, Emergency Fund" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Monthly Expenses</h2>
              <div className="grid grid-cols-2 gap-3">
                {CATEGORIES.map((cat) => (
                  <div key={cat}>
                    <label className="text-xs text-gray-400 uppercase tracking-wide">{cat}</label>
                    <input type="number" value={expenses[cat]} onChange={(e) => updateExpense(cat, e.target.value)} placeholder="$0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                  </div>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(60°, 70%, 55%)" }}>
              {loading ? "Analyzing..." : "Generate Budget Plan"}
            </button>
          </div>

          {/* Output */}
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Your Finance Dashboard</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your personalized budget dashboard will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
