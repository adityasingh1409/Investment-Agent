const model = require("../services/gemini");

async function newsTool(company) {

    const prompt = `
You are a Financial News Analyst.

Provide the latest 5 important news related to ${company}.

For every news mention:

1. Title
2. One line summary
3. Investment Impact

Rules:

- Only factual information.
- No fake financial numbers.
- No unnecessary explanation.
- Keep each point short.
`;

    const response = await model.invoke(prompt);

    return response.content;

}

module.exports = newsTool;