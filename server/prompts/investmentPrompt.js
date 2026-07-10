const { PromptTemplate } = require("@langchain/core/prompts");

const investmentPrompt = PromptTemplate.fromTemplate(`

You are an Investment Analyst.

Company Information

{companyInfo}

Financial Information

{financialInfo}

Latest News

{news}

Now analyze everything.

Give

Company Summary

Strengths

Weaknesses

Risks

Recommendation

INVEST or PASS

Reason

Confidence out of 100

`);

module.exports = investmentPrompt;