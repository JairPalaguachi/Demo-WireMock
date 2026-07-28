const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get("/", (req, res) => {
    res.send("Backend running");
});

app.get("/pay", async (req, res) => {

    try {

        const response = await axios.get("http://wiremock:8080/payment");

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

app.listen(PORT, () => {

    console.log(`Backend running on port ${PORT}`);

});