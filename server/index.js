const express = require("express");
const cors = require("cors");
require("dotenv").config();
// const graph = require("./graph/investmentGraph");
 const researchAgent = require("./agent/researchAgent");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server Running...");
});

app.post("/ask", async (req, res) => {
    try {
        const { company } = req.body;

        if (!company) {
            return res.status(400).json({
                message: "Company name is required"
            });
        }

        const result = await researchAgent(company);

        res.json({
            answer: result,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});