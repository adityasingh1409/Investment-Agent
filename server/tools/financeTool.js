const yahooFinance = require("yahoo-finance2").default;

async function financeTool(company) {

    const search = await yahooFinance.search(company);

    const symbol = search.quotes[0].symbol;

    const data = await yahooFinance.quoteSummary(symbol, {
        modules: ["financialData"]
    });

    return data.financialData;

}

module.exports = financeTool;