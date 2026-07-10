const yahooFinance = require("yahoo-finance2").default;

async function companyTool(company) {

    const search = await yahooFinance.search(company);

    if (!search.quotes.length) {
        return "Company Not Found";
    }

    const symbol = search.quotes[0].symbol;

    const quote = await yahooFinance.quote(symbol);

    return quote;
}

module.exports = companyTool;