const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend running");
});

// URL configurable para WireMock
const PAYMENT_URL =
    process.env.PAYMENT_URL || "http://localhost:8081/payment";

app.get("/pay", async (req, res) => {

    const scenario = req.query.scenario || "approved";

    try {

        const response = await axios.get(
            `${PAYMENT_URL}?scenario=${scenario}`
        );

        res.json(response.data);

    } catch (error) {

        if (error.response) {

            return res.status(error.response.status).json({
                message: "Payment service returned an error."
            });

        }

        return res.status(500).json({
            message: "Unable to connect to payment service."
        });

    }

});
module.exports = app;