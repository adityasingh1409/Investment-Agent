const { StateGraph, Annotation, START, END } = require("@langchain/langgraph");

const companyTool = require("../tools/companyTool");
const financeTool = require("../tools/financeTool");
const newsTool = require("../tools/newsTool");
const investmentPrompt = require("../prompts/investmentPrompt");
const model = require("../services/gemini");

const State = Annotation.Root({
    company: Annotation,
    companyInfo: Annotation,
    financialInfo: Annotation,
    news: Annotation,
    result: Annotation,
});

// ---------------- Nodes ----------------

async function getCompanyInfo(state) {

    const companyInfo = await companyTool(state.company);

    return {
        companyInfo,
    };
}

async function getFinanceInfo(state) {

    const financialInfo = await financeTool(state.company);

    return {
        financialInfo,
    };
}

async function getNews(state) {

    const news = await newsTool(state.company);

    return {
        news,
    };
}

async function analyze(state) {

    const prompt = await investmentPrompt.format({

        companyInfo: JSON.stringify(state.companyInfo, null, 2),

        financialInfo: JSON.stringify(state.financialInfo, null, 2),

        news: state.news,

    });

    const response = await model.invoke(prompt);

    return {

        result: response.content,

    };

}

const workflow = new StateGraph(State)

    .addNode("getCompanyInfo", getCompanyInfo)

    .addNode("getFinanceInfo", getFinanceInfo)

    .addNode("getNews", getNews)

    .addNode("analyze", analyze)

    .addEdge(START, "getCompanyInfo")

    .addEdge("getCompanyInfo", "getFinanceInfo")

    .addEdge("getFinanceInfo", "getNews")

    .addEdge("getNews", "analyze")

    .addEdge("analyze", END);

module.exports = workflow.compile();