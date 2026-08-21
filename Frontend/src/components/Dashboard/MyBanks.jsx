import { useEffect, useState } from "react";
import {
    CreditCard,
    Copy,
    Plus,
    CheckCircle
} from "lucide-react";

import {
    getAccountBalance,
    getUserAccounts,
    createAccount
} from "../../services/accountServices";




function MyBanks() {

    const [accounts, setAccounts] = useState([]);
    const [balance, setBalance] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [creatingAccount, setCreatingAccount] = useState(false);


    async function handleAddBank() {

        try {

            setCreatingAccount(true);

            const data = await createAccount();

            console.log("New account created:", data);

            // Refresh accounts
            const accountData = await getUserAccounts();

            setAccounts(accountData.accounts);

            alert("Bank account created successfully");

        } catch (error) {

            console.error("Create account error:", error);

            alert(
                error.message || "Failed to create bank account"
            );

        } finally {

            setCreatingAccount(false);

        }
    }

    useEffect(() => {

        async function loadBanks() {

            try {

                // Get user's accounts
                const accountData = await getUserAccounts();

                console.log("My Banks accounts:", accountData);

                if (
                    !accountData.accounts ||
                    accountData.accounts.length === 0
                ) {
                    setError("No bank account found");
                    return;
                }

                setAccounts(accountData.accounts);


                // Get current balance
                const balanceData = await getAccountBalance();

                console.log("My Banks balance:", balanceData);

                setBalance(balanceData.balance);

            } catch (error) {

                console.error("My Banks error:", error);

                setError(
                    error.message || "Failed to load bank accounts"
                );

            } finally {

                setLoading(false);

            }

        }

        loadBanks();

    }, []);


    // Loading state
    if (loading) {

        return (
            <div className="text-slate-500">
                Loading accounts...
            </div>
        );

    }


    // Error state
    if (error) {

        return (
            <div className="bg-red-50 border border-red-200
                            rounded-xl p-5 text-red-600">
                {error}
            </div>
        );

    }


    return (

        <div>

            {/* ================= HEADER ================= */}

            <div className="flex items-start justify-between mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        My Banks
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Manage your Ledger accounts.
                    </p>

                </div>


                <button
                    onClick={handleAddBank}
                    disabled={creatingAccount}
                    className="
        flex items-center gap-2
        h-11 px-5
        rounded-lg
        bg-blue-600
        text-white
        text-sm font-semibold
        hover:bg-blue-700
        disabled:opacity-50
        disabled:cursor-not-allowed
        transition
    "
                >
                    <Plus size={18} />

                    {creatingAccount
                        ? "Creating..."
                        : "Add Bank"}
                </button>

            </div>


            {/* ================= ACCOUNTS ================= */}

            <div className="space-y-5">

                {accounts.map((account) => (

                    <div
                        key={account._id}
                        className="
                            bg-white
                            border border-slate-200
                            rounded-2xl
                            shadow-sm
                            overflow-hidden
                        "
                    >

                        {/* ================= CARD HEADER ================= */}

                        <div
                            className="
                                bg-gradient-to-r
                                from-blue-600
                                to-indigo-600
                                p-6
                                text-white
                            "
                        >

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-4">

                                    <div
                                        className="
                                            w-12 h-12
                                            rounded-xl
                                            bg-white/20
                                            flex items-center justify-center
                                        "
                                    >
                                        <CreditCard size={24} />
                                    </div>


                                    <div>

                                        <p className="text-sm text-blue-100">
                                            BANK ACCOUNT
                                        </p>

                                        <h2 className="text-xl font-bold">
                                            Ledger Bank
                                        </h2>

                                    </div>

                                </div>


                                {/* Status */}

                                <span
                                    className="
                                        px-3 py-1
                                        rounded-full
                                        bg-white/20
                                        text-xs
                                        font-semibold
                                    "
                                >

                                    <CheckCircle
                                        size={13}
                                        className="inline mr-1"
                                    />

                                    {account.status}

                                </span>

                            </div>

                        </div>


                        {/* ================= CARD BODY ================= */}

                        <div className="p-6">

                            {/* Balance */}

                            <p className="text-sm text-slate-500">
                                Current Balance
                            </p>

                            <p className="text-3xl font-bold text-slate-900 mt-1">
                                ₹{account.balance}
                            </p>


                            {/* Account ID */}

                            <div
                                className="
                                    mt-6
                                    pt-5
                                    border-t border-slate-100
                                "
                            >

                                <p className="text-xs text-slate-500">
                                    ACCOUNT ID
                                </p>


                                <div
                                    className="
                                        flex items-center
                                        justify-between
                                        gap-4
                                        mt-2
                                    "
                                >

                                    <p
                                        className="
                                            text-sm
                                            font-medium
                                            text-slate-900
                                            break-all
                                        "
                                    >
                                        {account._id}
                                    </p>


                                    <button
                                        onClick={() =>
                                            navigator.clipboard.writeText(
                                                account._id
                                            )
                                        }
                                        className="
                                            flex-shrink-0
                                            text-slate-400
                                            hover:text-blue-600
                                            transition
                                        "
                                        title="Copy account ID"
                                    >
                                        <Copy size={18} />
                                    </button>

                                </div>

                            </div>


                            {/* Currency */}

                            <div
                                className="
                                    flex justify-between
                                    items-center
                                    mt-6
                                "
                            >

                                <span className="text-sm text-slate-500">
                                    Currency
                                </span>

                                <span
                                    className="
                                        text-sm
                                        font-semibold
                                        text-slate-900
                                    "
                                >
                                    {account.currency}
                                </span>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default MyBanks;