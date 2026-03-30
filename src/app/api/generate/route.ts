import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });
    const { income, housing, transportation, food, utilities, insurance, debtPayments, savings, retirement, healthcare, entertainment, clothing, personalCare, education, gifts, travel, subscriptions, otherExpenses, financialGoals, riskTolerance, timeHorizon } = await req.json();

    const expenses = [
      { category: "Housing", amount: housing },
      { category: "Transportation", amount: transportation },
      { category: "Food & Groceries", amount: food },
      { category: "Utilities", amount: utilities },
      { category: "Insurance", amount: insurance },
      { category: "Debt Payments", amount: debtPayments },
      { category: "Savings", amount: savings },
      { category: "Retirement Contributions", amount: retirement },
      { category: "Healthcare", amount: healthcare },
      { category: "Entertainment & Dining", amount: entertainment },
      { category: "Clothing", amount: clothing },
      { category: "Personal Care", amount: personalCare },
      { category: "Education", amount: education },
      { category: "Gifts", amount: gifts },
      { category: "Travel", amount: travel },
      { category: "Subscriptions", amount: subscriptions },
      { category: "Other", amount: otherExpenses },
    ].filter((e) => e.amount && Number(e.amount) > 0);

    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const monthlyIncome = Number(income) || 0;
    const surplus = monthlyIncome - totalExpenses;

    const expenseBreakdown = expenses
      .map((e) => `- ${e.category}: $${Number(e.amount).toLocaleString()}/mo`)
      .join("\n");

    const prompt = `You are an expert personal finance advisor and budget planner. Generate a comprehensive personal finance dashboard and budget plan based on the following data:

**Monthly Income:** $${monthlyIncome.toLocaleString()}

**Monthly Expenses:**
${expenseBreakdown}

**Total Monthly Expenses:** $${totalExpenses.toLocaleString()}
**Monthly Surplus/Deficit:** $${surplus.toLocaleString()}

**Financial Goals:** ${financialGoals || "Not specified"}
**Risk Tolerance:** ${riskTolerance || "Moderate"}
**Time Horizon:** ${timeHorizon || "5-10 years"}

Generate a comprehensive budget analysis and personal finance dashboard including:
1. **Budget Overview** - income vs. expenses summary with surplus/deficit analysis
2. **50/30/20 Rule Analysis** - how current spending compares to the classic framework
3. **Expense Category Breakdown** - percentage of income per category with recommendations
4. **Needs vs. Wants Analysis** - identify areas to cut discretionary spending
5. **Savings & Emergency Fund Recommendations** - target fund sizes and timelines
6. **Debt Payoff Strategy** - avalanche vs. snowball recommendations
7. **Retirement Roadmap** - based on ${timeHorizon || "5-10 year"} horizon and ${riskTolerance || "moderate"} risk tolerance
8. **Financial Goals Action Plan** - specific steps to reach ${financialGoals || "financial security"}
9. **Monthly Cash Flow Forecast** - 3-month projection
10. **Top 3 Action Items** - immediate steps to improve financial health

Format as clean markdown with tables and visual indicators (emoji).`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const output = completion.choices[0].message.content;
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
