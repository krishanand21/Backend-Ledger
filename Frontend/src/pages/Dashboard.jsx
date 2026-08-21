import { useEffect, useState } from "react";

import { getAccountBalance } from "../services/accountServices";
import { getTransactionHistory, getTransactionDetails, createTransaction } from "../services/transactionService";
import { manageTransactionPin, verifyTransactionPin, getTransactionPinStatus } from "../services/pinService";
import SetTransactionPinModal from "../components/Dashboard/setTransactionPinModel";
import TransferConfirmModal from "../components/Dashboard/TransferConfirmModal";
import TransferSuccessModal from "../components/Dashboard/TransferSuccessModel";
import TransferErrorModal from "../components/Dashboard/TransferErrorModal";
import TransactionPinModal from "../components/Dashboard/TransactionPinModal";
import TransactionDetailsModal from "../components/Dashboard/TransactionDetailsModal";
import PaymentTransfer from "../components/Dashboard/PaymentTransfer";
import RecentTransactions from "../components/Dashboard/RecentTransactions";
import RightSidebar from "../components/Dashboard/RightSidebar";
import Sidebar from "../components/Dashboard/Sidebar";
import Welcome from "../components/Dashboard/Welcome";
import BalanceCard from "../components/Dashboard/BalanceCard";
import MyBanks from "../components/Dashboard/MyBanks";
import Profile from "../components/Dashboard/Profile";

function Dashboard() {

    const [balance, setBalance] = useState(null);
    const [user, setUser] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [hasPreviousPage, setHasPreviousPage] = useState(false);
    const [transactionType, setTransactionType] = useState("");
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [accountId, setAccountId] = useState(null);

    const [receiverAccount, setReceiverAccount] = useState("");
    const [transferAmount, setTransferAmount] = useState("");
    const [transferLoading, setTransferLoading] = useState(false);
    const [transferMessage, setTransferMessage] = useState("");
    const [transferSuccess, setTransferSuccess] = useState(false);

    const [showTransferConfirm, setShowTransferConfirm] = useState(false);
    const [showTransferSuccess, setShowTransferSuccess] = useState(false);
    const [completedTransaction, setCompletedTransaction] = useState(null);
    const [showTransferError, setShowTransferError] = useState(false);


    const [showPinModal, setShowPinModal] = useState(false);
    const [transactionPin, setTransactionPin] = useState("");
    const [pinLoading, setPinLoading] = useState(false);

    const [showSetPinModal, setShowSetPinModal] = useState(false);
    const [currentTransactionPin, setCurrentTransactionPin] = useState("");
    const [newTransactionPin, setNewTransactionPin] = useState("");
    const [confirmTransactionPin, setConfirmTransactionPin] = useState("");
    const [pinSetupLoading, setPinSetupLoading] = useState(false);

    const [hasTransactionPin, setHasTransactionPin] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    async function loadTransactions(page, type = transactionType) {

        try {

            const transactionData = await getTransactionHistory(
                page,
                2,
                type
            );

            setTransactions(transactionData.history);
            setCurrentPage(transactionData.currentPage);
            setTotalPages(transactionData.totalPages);
            setHasNextPage(transactionData.hasNextPage);
            setHasPreviousPage(transactionData.hasPreviousPage);

        } catch (error) {
            console.error("Transaction error:", error);
        }
    }

    async function handleTransactionClick(transactionId) {

        console.log("1. ID received by handleTransactionClick:", transactionId);

        try {

            const data = await getTransactionDetails(transactionId);

            console.log("2. API response:", data);

            setSelectedTransaction(data.transaction);

        } catch (error) {

            console.error("3. Transaction details error:", error);

        }
    }

    async function handleTransfer() {

        const numericAmount = Number(transferAmount);
        if (transferLoading) {
            return;
        }

        if (!transferAmount || !receiverAccount) {
            setTransferSuccess(false);
            setTransferMessage(
                "Please enter receiver account and amount"
            );
            setShowTransferError(true);
            return;
        }

        if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
            setTransferSuccess(false);
            setTransferMessage(
                "Amount must be greater than 0"
            );
            setShowTransferError(true);
            return;
        }

        try {

            setTransferLoading(true);
            setTransferMessage("");
            setTransferSuccess(false);

            const idempotencyKey = crypto.randomUUID();

            const data = await createTransaction(
                receiverAccount,
                Number(transferAmount),
                idempotencyKey
            );
            setCompletedTransaction(data.transaction);

            console.log("Transfer successful:", data);

            setTransferSuccess(true);
            setTransferMessage("Transaction completed successfully");
            setShowTransferSuccess(true);

            setReceiverAccount("");
            setTransferAmount("");


            // Refresh balance
            const balanceData = await getAccountBalance();
            setBalance(balanceData.balance);

            // Refresh transactions
            await loadTransactions(1);

        } catch (error) {

            console.error("Transfer error:", error);

            setTransferSuccess(false);
            setTransferMessage(error.message);

            setShowTransferError(true);

        } finally {

            setTransferLoading(false);

        }
    }

    async function handlePinVerification() {

        try {

            setPinLoading(true);

            const data = await verifyTransactionPin(transactionPin);

            console.log("PIN verified:", data);

            // Close PIN modal
            setShowPinModal(false);

            // Clear PIN
            setTransactionPin("");

            // Now actually transfer money
            await handleTransfer();

        } catch (error) {

            console.error("PIN verification error:", error);

            setShowPinModal(false);
            setTransactionPin("");

            setTransferSuccess(false);
            setTransferMessage(
                error.message || "Invalid transaction PIN"
            );

            setShowTransferError(true);

        } finally {

            setPinLoading(false);

        }
    }
    async function handleSetTransactionPin() {

        if (newTransactionPin.length !== 4) {
            setTransferMessage("PIN must be exactly 4 digits");
            setShowTransferError(true);
            return;
        }

        if (newTransactionPin !== confirmTransactionPin) {
            setTransferMessage("PINs do not match");
            setShowTransferError(true);
            return;
        }

        try {

            setPinSetupLoading(true);

            const data = await manageTransactionPin(
                currentTransactionPin,
                newTransactionPin,
                confirmTransactionPin
            );

            console.log("PIN response:", data);
            setHasTransactionPin(true);

            setShowSetPinModal(false);

            setCurrentTransactionPin("");
            setNewTransactionPin("");
            setConfirmTransactionPin("");

            setTransferMessage(data.message);

            alert(data.message);

        } catch (error) {

            console.error("PIN setup/change error:", error);

            setTransferMessage(
                error.message || "Failed to update transaction PIN"
            );

            setShowTransferError(true);

        } finally {

            setPinSetupLoading(false);

        }
    }


    useEffect(() => {
        async function loadDashboard() {

            try {

                const balanceData = await getAccountBalance();

                setAccountId(balanceData.accountId);
                setBalance(balanceData.balance);

                await loadTransactions(1);

                const pinStatus = await getTransactionPinStatus();

                setHasTransactionPin(
                    pinStatus.hasTransactionPin
                );

            } catch (error) {

                console.error("Dashboard error:", error);

            }
        }

        loadDashboard();

        // Get logged-in user from localStorage
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }


    }, []);


    return (

        <div className="min-h-screen bg-slate-50 flex text-slate-900">

            {/* ================= SIDEBAR ================= */}
            <Sidebar
                user={user}
                activeSection={activeSection}
                setActiveSection={setActiveSection}
            />



            {/* ================= MAIN ================= */}

            <main className="flex-1 p-8">

                {/* Welcome */}
                {/* ================= HOME ================= */}

                {activeSection === "home" && (
                    <>
                        <Welcome user={user} />

                        <BalanceCard balance={balance} />

                        {/* ================= QUICK ACTIONS ================= */}

                        <div className="mt-8 mb-8">

                            <div className="flex items-center gap-4">

                                {/* Change / Set PIN */}
                                <button
                                    onClick={() => setShowSetPinModal(true)}
                                    className="
                h-12 px-6
                rounded-xl
                border border-slate-200
                bg-white
                text-blue-600
                text-sm font-semibold
                shadow-sm
                hover:bg-blue-50
                hover:border-blue-200
                active:scale-[0.98]
                transition-all duration-200
            "
                                >
                                    {hasTransactionPin
                                        ? "Change Transaction PIN"
                                        : "Set Transaction PIN"}
                                </button>


                                {/* Transfer Money */}
                                <button
                                    onClick={() => setActiveSection("transfer")}
                                    className="
                h-12 px-7
                rounded-xl
                bg-blue-600
                text-white
                text-sm font-semibold
                shadow-sm
                hover:bg-blue-700
                hover:shadow-md
                active:scale-[0.98]
                transition-all duration-200
            "
                                >
                                    Transfer Money
                                </button>

                            </div>

                        </div>

                        <RecentTransactions
                            transactions={transactions}
                            transactionType={transactionType}
                            setTransactionType={setTransactionType}
                            loadTransactions={loadTransactions}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            hasNextPage={hasNextPage}
                            hasPreviousPage={hasPreviousPage}
                            handleTransactionClick={handleTransactionClick}
                        />
                    </>
                )}


                {/* ================= PAYMENT TRANSFER ================= */}

                {activeSection === "transfer" && (
                    <>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold">
                                Payment Transfer
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Send money securely to another Ledger account.
                            </p>
                        </div>

                        <PaymentTransfer
                            receiverAccount={receiverAccount}
                            setReceiverAccount={setReceiverAccount}

                            transferAmount={transferAmount}
                            setTransferAmount={setTransferAmount}

                            transferLoading={transferLoading}

                            transferMessage={transferMessage}
                            transferSuccess={transferSuccess}

                            setTransferSuccess={setTransferSuccess}
                            setTransferMessage={setTransferMessage}

                            setShowTransferError={setShowTransferError}
                            setShowTransferConfirm={setShowTransferConfirm}
                        />
                    </>
                )}


                {/* ================= TRANSACTION HISTORY ================= */}

                {activeSection === "transactions" && (
                    <>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold">
                                Transaction History
                            </h1>

                            <p className="text-slate-500 mt-2">
                                View and manage all your transactions.
                            </p>
                        </div>

                        <RecentTransactions
                            transactions={transactions}

                            transactionType={transactionType}
                            setTransactionType={setTransactionType}

                            loadTransactions={loadTransactions}

                            currentPage={currentPage}
                            totalPages={totalPages}

                            hasNextPage={hasNextPage}
                            hasPreviousPage={hasPreviousPage}

                            handleTransactionClick={handleTransactionClick}
                        />
                    </>
                )}

                {activeSection === "banks" && (
                    <MyBanks />
                )}
                {activeSection === "profile" && (
                <Profile user={user} />
            )}

                <>
                    <TransferConfirmModal
                        showTransferConfirm={showTransferConfirm}
                        setShowTransferConfirm={setShowTransferConfirm}

                        receiverAccount={receiverAccount}
                        transferAmount={transferAmount}

                        transferLoading={transferLoading}

                        setTransactionPin={setTransactionPin}
                        setShowPinModal={setShowPinModal}
                    />
                    <TransactionPinModal
                        showPinModal={showPinModal}
                        setShowPinModal={setShowPinModal}

                        transactionPin={transactionPin}
                        setTransactionPin={setTransactionPin}

                        pinLoading={pinLoading}

                        handlePinVerification={handlePinVerification}
                    />
                    <TransferSuccessModal
                        showTransferSuccess={showTransferSuccess}
                        setShowTransferSuccess={setShowTransferSuccess}
                        completedTransaction={completedTransaction}
                    />
                    <TransferErrorModal
                        showTransferError={showTransferError}
                        setShowTransferError={setShowTransferError}
                        transferMessage={transferMessage}
                    />
                    <SetTransactionPinModal
                        showSetPinModal={showSetPinModal}
                        setShowSetPinModal={setShowSetPinModal}

                        hasTransactionPin={hasTransactionPin}

                        currentTransactionPin={currentTransactionPin}
                        setCurrentTransactionPin={setCurrentTransactionPin}

                        newTransactionPin={newTransactionPin}
                        setNewTransactionPin={setNewTransactionPin}

                        confirmTransactionPin={confirmTransactionPin}
                        setConfirmTransactionPin={setConfirmTransactionPin}

                        pinSetupLoading={pinSetupLoading}

                        handleSetTransactionPin={handleSetTransactionPin}
                    />


                </>

            </main>


            {/* ================= RIGHT SIDEBAR ================= */}
            
            <RightSidebar
                user={user}
                setActiveSection={setActiveSection}
            />
            


            <TransactionDetailsModal
                selectedTransaction={selectedTransaction}
                setSelectedTransaction={setSelectedTransaction}
            />
        </div>
    );
}


export default Dashboard;