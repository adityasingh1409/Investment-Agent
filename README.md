# 🚀 AI Investment Research Agent

An AI-powered Investment Research Agent that analyzes publicly listed companies and generates professional investment research reports using Google Gemini, LangChain, LangGraph, and real-time financial data.

The application provides an **INVEST** or **PASS** recommendation along with a confidence score based on company information, financial metrics, and recent news.

---

# 📌 Overview

The objective of this project is to automate the investment research process using Large Language Models (LLMs).

Instead of manually researching a company from multiple financial websites, the user simply enters a company name and the application generates a detailed investment report including:

- Company Summary
- Strengths
- Weaknesses
- Financial Analysis
- Risk Analysis
- Final Recommendation (INVEST / PASS)
- Confidence Score

The project uses Financial Modeling Prep (FMP) APIs for financial information and Google Gemini for AI-powered analysis.

---

# 🛠 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- React Markdown

## Backend

- Node.js
- Express.js

## AI

- Google Gemini
- LangChain
- LangGraph

## APIs

- Financial Modeling Prep (FMP)

## Deployment

- Frontend: Vercel
- Backend: Render

---

# ⚙️ How to Run

## Clone Repository

```bash
git clone https://github.com/adityasingh1409/Investment-Agent.git

cd Investment-Agent
```

---

## Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the **server** folder.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

FMP_API_KEY=YOUR_FMP_API_KEY
```

Start Backend

```bash
npm start
```

---

## Frontend Setup

```bash
cd client

npm install
```

Create a `.env` file inside the **client** folder.

```env
VITE_API_URL=http://localhost:5000
```

Run Frontend

```bash
npm run dev
```

---

# 🏗 How It Works

The application follows a modular AI workflow using LangGraph.

```
User

↓

React Frontend

↓

Express Backend

↓

Research Agent

↓

Company Tool

↓

Finance Tool

↓

News Tool

↓

Prompt Template

↓

Google Gemini

↓

Investment Report
```

### Workflow

1. User enters a company name.
2. Company Tool fetches company profile from FMP.
3. Finance Tool fetches real-time financial metrics.
4. News Tool generates recent news using Google Gemini.
5. LangGraph coordinates the workflow.
6. LangChain creates the final prompt.
7. Gemini analyzes all collected information.
8. The final report is displayed on the frontend.

---

# 🎯 Key Decisions & Trade-offs

## Decisions

### Why Google Gemini?

Google Gemini provides fast inference, excellent reasoning capability, and integrates seamlessly with LangChain.

### Why LangGraph?

LangGraph allows the application to execute AI tasks as a workflow instead of writing everything inside a single function. This makes the project modular and easier to extend.

### Why Financial Modeling Prep?

Initially Yahoo Finance was used, but compatibility issues with newer Node.js versions caused instability. Financial Modeling Prep offers a more reliable REST API for company profiles and financial data.

### Why React?

React provides a fast and responsive frontend with reusable components and an excellent developer experience.

---

## Trade-offs

To keep the project lightweight:

- News is generated using Gemini instead of integrating a dedicated News API.
- Historical stock charts were not included.
- Portfolio analysis and multi-company comparison were intentionally left out.
- User authentication was not implemented because it was outside the assignment scope.

---

# 📊 Example Runs

## Apple

Recommendation

**INVEST**

Confidence

**90**

---

## Microsoft

Recommendation

**INVEST**

Confidence

**88**

---

## NVIDIA

Recommendation

**INVEST**

Confidence

**90**

---

# 🚀 API Endpoint

### POST /ask

Request

```json
{
    "company":"Apple"
}
```

Response

```json
{
    "answer":"Investment Research Report..."
}
```

---

# 🔮 What I Would Improve With More Time

If given more time, I would implement:

- Real-time News API integration
- Historical stock price charts
- Company comparison feature
- Portfolio analysis
- Download report as PDF
- Search history
- Authentication & User Accounts
- Caching for faster responses
- Better confidence scoring using financial ratios

---

# 🤖 AI / LLM Development Process (Bonus)

This project was developed with the assistance of ChatGPT.

The LLM was used for:

- Project architecture planning
- LangChain implementation
- LangGraph workflow design
- Prompt engineering
- Backend development
- API integration
- Frontend UI improvements
- Debugging
- Deployment on Render
- Deployment on Vercel
- README documentation

The development process involved iterative prompting, testing, debugging, and refining the application until all modules worked together successfully.

---

# 📂 Project Structure

```
Investment-Agent

│

├── client

│ ├── src

│ ├── public

│ └── package.json

│

├── server

│ ├── agent

│ ├── graph

│ ├── prompts

│ ├── services

│ ├── tools

│ ├── index.js

│ └── package.json

│

└── README.md
```

---

# 🌐 Deployment

Frontend

https://investment-agent-lac.vercel.app

Backend

https://investment-agent-1.onrender.com

---

# 👨‍💻 Author

**Aditya Singh**

GitHub

https://github.com/adityasingh1409

LinkedIn

https://linkedin.com/in/aditya-singh12