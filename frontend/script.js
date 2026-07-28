const payBtn = document.getElementById("payBtn");
const result = document.getElementById("result");
const BACKEND_URL = "http://localhost:3001";

payBtn.addEventListener("click", async () => {

    payBtn.disabled = true;

    result.className = "result loading";
    result.classList.remove("hidden");
    result.textContent = "Processing payment...";

    try {

        const scenario = document.getElementById("scenarioSelect").value;

        const response = await fetch(
            `${BACKEND_URL}/pay?scenario=${scenario}`
        );
        const data = await response.json();

        if (response.ok && data.status === "APPROVED") {

            result.className = "result success";
            result.innerHTML = `
            ✅ <b>Payment Approved</b><br><br>

            Transaction:
            <b>${data.transactionId}</b>

            <br><br>

            ${data.message}
            `;

        } else if (response.ok && data.status === "DECLINED") {

            result.className = "result error";
            result.innerHTML = `
            ❌ Payment Declined<br>
            ${data.message}
`           ;

        } else {

            result.className = "result error";
            result.textContent = data.message || "Unknown error";
        }

    } catch (error) {

        result.className = "result error";
        result.textContent = "Unable to connect to backend.";
    }

    payBtn.disabled = false;
});