export async function getTransactionHistory(page = 1, limit = 2, type = "") {

    const token = localStorage.getItem("token");

    const response = await fetch(
        `http://localhost:3000/api/transactions/history?page=${page}&limit=${limit}&type=${type}`,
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
            data.message || "Failed to fetch transaction history"
        );
    }

    return data;
}
export async function getTransactionDetails(transactionId) {

    const token = localStorage.getItem("token");

    const response = await fetch(
        `http://localhost:3000/api/transactions/${transactionId}`,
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
            data.message || "Failed to fetch transaction details"
        );
    }

    return data;
}
export async function createTransaction(
    toAccount,
    amount,
    idempotencyKey
) {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/transactions/",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                toAccount,
                amount,
                idempotencyKey
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Transaction failed"
        );
    }

    return data;
}