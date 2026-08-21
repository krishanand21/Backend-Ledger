export async function getAccountBalance() {

    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

    const response = await fetch(
        "http://localhost:3000/api/accounts/balance/",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log("BALANCE STATUS:", response.status);

    const data = await response.json();

    console.log("BALANCE RESPONSE:", data);

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch balance");
    }

    return data;
}
export async function getUserAccounts() {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/accounts",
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
            data.message || "Failed to fetch accounts"
        );
    }

    return data;
}
export async function createAccount() {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://localhost:3000/api/accounts/",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to create account"
        );
    }

    return data;
}