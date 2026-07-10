const companyTool = require("../tools/companyTool");
const financeTool = require("../tools/financeTool");
const newsTool = require("../tools/newsTool");

const investmentPrompt = require("../prompts/investmentPrompt");

const model = require("../services/gemini");

async function researchAgent(company) {

    const companyInfo = await companyTool(company);

    const financialInfo = await financeTool(company);

    const news = await newsTool(company);

    const prompt = await investmentPrompt.format({

        companyInfo: JSON.stringify(companyInfo),

        financialInfo: JSON.stringify(financialInfo),

        news

    });

    const response = await model.invoke(prompt);

    return response;

}

module.exports = researchAgent;