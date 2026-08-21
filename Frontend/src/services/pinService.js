export async function verifyTransactionPin(pin) {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/auth/verify-transaction-pin",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                pin
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "PIN verification failed"
        );
    }

    return data;
}
export async function manageTransactionPin(
    currentPin,
    newPin,
    confirmPin
) {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/auth/transaction-pin",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                currentPin,
                newPin,
                confirmPin
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to manage transaction PIN"
        );
    }

    return data;
}
export async function getTransactionPinStatus() {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/auth/transaction-pin/status",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to get PIN status"
        );
    }

    return data;
}