const axios = require("axios");

const companyMap = {
    apple: "AAPL",
    microsoft: "MSFT",
    google: "GOOGL",
    alphabet: "GOOGL",
    tesla: "TSLA",
    amazon: "AMZN",
    meta: "META",
    facebook: "META",
    nvidia: "NVDA",
};

async function financeTool(company) {

    try {

        const apiKey = process.env.FMP_API_KEY;

        let symbol = companyMap[company.toLowerCase()];

        if (!symbol) {

            const search = await axios.get(
                `https://financialmodelingprep.com/stable/search-name?query=${company}&apikey=${apiKey}`
            );

            if (!search.data.length) {
                return null;
            }

            symbol = search.data[0].symbol;
        }

        const quote = await axios.get(
            `https://financialmodelingprep.com/stable/quote?symbol=${symbol}&apikey=${apiKey}`
        );

        if (!quote.data.length) {
            return null;
        }

        const data = quote.data[0];
        console.log("Finance API Response:");
        console.log(data);

        return {

            symbol: data.symbol,

            companyName: data.name,

            price: data.price,

            change: data.change,

            changePercentage: data.changesPercentage,

            marketCap: data.marketCap,

            pe: data.pe,

            eps: data.eps,

            yearHigh: data.yearHigh,

            yearLow: data.yearLow,

            volume: data.volume,

            avgVolume: data.avgVolume,

            exchange: data.exchange,

        };

    }

    catch (error) {

        console.log("Finance Tool Error");

        console.log(error.message);

        return null;

    }

}

module.exports = financeTool;