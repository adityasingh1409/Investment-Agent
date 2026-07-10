require('dotenv').config();
const { ChatGoogleGenerativeAI } = require('@langchain/google-genai');
const { StateGraph, START, END, Annotation } = require("@langchain/langgraph");

const AgentState = Annotation.Root({
  company: Annotation(),
  researchData: Annotation(),
  finalJson: Annotation()
});

const llm = new ChatGoogleGenerativeAI({
  model: 'gemini-2.5-flash',
  apiKey: process.env.GEMINI_API_KEY,
});

async function researchNode(state) {
  const prompt = `Research: ${state.company}`;
  const response = await llm.invoke(prompt);
  return { researchData: response.content };
}

async function run() {
  const builder = new StateGraph(AgentState)
    .addNode("research", researchNode)
    .addEdge(START, "research")
    .addEdge("research", END);
  const workflow = builder.compile();
  
  console.log("Running...");
  const res = await workflow.invoke({ company: "Tesla" });
  console.log(res);
}

run().catch(console.error);
