function PaymentTransfer({
    receiverAccount,
    setReceiverAccount,
    transferAmount,
    setTransferAmount,
    transferLoading,
    transferMessage,
    transferSuccess,
    setTransferSuccess,
    setTransferMessage,
    setShowTransferError,
    setShowTransferConfirm
}) {

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm mb-8">

            <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                    Payment Transfer
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    Send money to another Ledger account.
                </p>
            </div>


            <div className="grid grid-cols-2 gap-5">

                {/* Receiver Account */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Receiver Account ID
                    </label>

                    <input
                        type="text"
                        value={receiverAccount}
                        onChange={(e) => setReceiverAccount(e.target.value)}
                        placeholder="Enter receiver account ID"
                        className="w-full h-12 px-4 rounded-lg border border-slate-300
        outline-none text-sm
        focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                </div>


                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Amount
                    </label>

                    <input
                        type="number"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        placeholder="Enter amount"
                        min="1"
                        className="w-full h-12 px-4 rounded-lg border border-slate-300
        outline-none text-sm
        focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                </div>

            </div>


            {/* Message */}
            {transferMessage && (
                <div
                    className={`mt-4 px-4 py-3 rounded-lg text-sm font-medium ${transferSuccess
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                        }`}
                >
                    {transferMessage}
                </div>
            )}


            {/* Transfer Button */}
            <button
                onClick={() => {
                    if (!receiverAccount || !transferAmount) {
                        setTransferSuccess(false);
                        setTransferMessage("Please enter receiver account and amount");
                        setShowTransferError(true);
                        return;
                    }

                    if (Number(transferAmount) <= 0) {
                        setTransferSuccess(false);
                        setTransferMessage("Amount must be greater than 0");
                        setShowTransferError(true);
                        return;
                    }

                    setTransferMessage("");
                    setShowTransferConfirm(true);
                }}
                disabled={transferLoading}
                className="mt-6 h-12 px-6 rounded-lg bg-blue-600 text-white
text-sm font-semibold hover:bg-blue-700
disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
                {transferLoading
                    ? "Processing..."
                    : "Transfer Money"}
            </button>

        </div>
    );
}

export default PaymentTransfer;