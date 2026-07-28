const request = require("supertest");
const app = require("../app");

describe("Payment Integration Tests", () => {

    test("GET / should return Backend running", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Backend running");

    });

    test("Approved payment", async () => {

        const response = await request(app)
            .get("/pay?scenario=approved");

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            status: "APPROVED",
            transactionId: "TX-123456",
            message: "Payment approved by WireMock"
        });

    });

    test("Declined payment", async () => {

        const response = await request(app)
            .get("/pay?scenario=declined");

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            status: "DECLINED",
            transactionId: "TX-654321",
            message: "Payment declined by WireMock"
        });

    });

    test("Payment service error", async () => {

        const response = await request(app)
            .get("/pay?scenario=error");

        expect(response.statusCode).toBe(500);

        expect(response.body).toEqual({
            message: "Payment service returned an error."
        });

    });

    test("Payment service should respond after a delay", async () => {

        const start = Date.now();

        const response = await request(app)
            .get("/pay?scenario=timeout");

        const elapsed = Date.now() - start;

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("APPROVED");
        expect(elapsed).toBeGreaterThanOrEqual(3000);

    });

});