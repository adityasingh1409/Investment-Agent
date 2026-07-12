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

async function companyTool(company) {

    try {

        const apiKey = process.env.FMP_API_KEY;

        let symbol = companyMap[company.toLowerCase()];

        // Search if not found in local map
        if (!symbol) {

            const search = await axios.get(

                `https://financialmodelingprep.com/stable/search-name?query=${company}&apikey=${apiKey}`

            );

            if (!search.data.length) {

                return null;

            }

            symbol = search.data[0].symbol;

        }

        // Company Profile
        const profile = await axios.get(

            `https://financialmodelingprep.com/stable/profile?symbol=${symbol}&apikey=${apiKey}`

        );

        if (!profile.data.length) {

            return null;

        }

        const companyData = profile.data[0];

        return {

            symbol: companyData.symbol,

            companyName: companyData.companyName,

            ceo: companyData.ceo,

            industry: companyData.industry,

            sector: companyData.sector,

            country: companyData.country,

            exchange: companyData.exchange,

            website: companyData.website,

            marketCap: companyData.marketCap,

            description: companyData.description,

        };

    }

    catch (error) {

        console.log("Company Tool Error");

        console.log(error.message);

        return null;

    }

}

module.exports = companyTool;