const yahooFinance = require("yahoo-finance2").default;

async function test() {
    try {
        const result = await yahooFinance.search("Apple");
        console.log(result);
    } catch (err) {
        console.error(err);
    }
}

test();