const model = require("../services/gemini");

async function newsTool(company) {

    const response = await model.invoke(`

Give latest important news about ${company}

Only 5 points.

`);

    return response.content;

}

module.exports = newsTool;