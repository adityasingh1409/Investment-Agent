const companyTool = require("../tools/companyTool");
const financeTool = require("../tools/financeTool");
const newsTool = require("../tools/newsTool");

const investmentPrompt = require("../prompts/investmentPrompt");
const model = require("../services/gemini");

async function researchAgent(company) {
    try {

        // Company Information
        const companyInfo = await companyTool(company);

        if (companyInfo === "Company Not Found") {
            return "❌ Company not found. Please enter a valid company name.";
        }

        // Financial Information
        const financialInfo = await financeTool(company);

        let financialSummary = "Financial data not available.";

        if (financialInfo) {
            financialSummary = `
Current Price : ${financialInfo.price ?? "N/A"}

Market Cap : ${financialInfo.marketCap ?? "N/A"}

PE Ratio : ${financialInfo.pe ?? "N/A"}

EPS : ${financialInfo.eps ?? "N/A"}

52 Week High : ${financialInfo.yearHigh ?? "N/A"}

52 Week Low : ${financialInfo.yearLow ?? "N/A"}

Volume : ${financialInfo.volume ?? "N/A"}
`;
        }
        // Latest News
        const news = await newsTool(company);

        // Create Prompt
        const finalPrompt = await investmentPrompt.format({
            companyInfo: JSON.stringify(companyInfo, null, 2),
            financialInfo: financialSummary,
            news,
        });

        // Gemini Analysis
        const response = await model.invoke(finalPrompt);
        console.log("========== COMPANY ==========");
        console.log(companyInfo);

        console.log("========== FINANCE ==========");
        console.log(financialInfo);

        console.log("========== NEWS ==========");
        console.log(news);

        console.log("========== PROMPT ==========");
        console.log(finalPrompt);

        return response.content;

    } catch (error) {
        console.error("Research Agent Error:", error);

        return "❌ Unable to analyze the company. Please try again later.";
    }
}

module.exports = researchAgent;