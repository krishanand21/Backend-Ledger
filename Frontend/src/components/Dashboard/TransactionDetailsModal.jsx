function TransactionDetailsModal({
    selectedTransaction,
    setSelectedTransaction
}) {

    return (
        <>{selectedTransaction && (
            <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">

                        <h2 className="text-xl font-bold text-slate-900">
                            Transaction Details
                        </h2>

                        <button
                            onClick={() => setSelectedTransaction(null)}
                            className="text-slate-400 hover:text-slate-700 text-xl"
                        >
                            ✕
                        </button>

                    </div>


                    {/* Amount */}
                    <div className="text-center mb-7">

                        <div
                            className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center text-2xl
                    ${selectedTransaction.type === "CREDIT"
                                    ? "bg-green-100 text-green-600"
                                    : "bg-red-100 text-red-600"
                                }`}
                        >
                            {selectedTransaction.type === "CREDIT" ? "↓" : "↑"}
                        </div>

                        <p
                            className={`text-3xl font-bold mt-3
                    ${selectedTransaction.type === "CREDIT"
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                        >
                            {selectedTransaction.type === "CREDIT" ? "+" : "-"}
                            ₹{selectedTransaction.amount}
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                            {selectedTransaction.type === "CREDIT"
                                ? "Money Received"
                                : "Money Sent"}
                        </p>

                    </div>


                    {/* Details */}
                    <div className="space-y-4">

                        <DetailRow
                            label="Status"
                            value={selectedTransaction.transaction.status}
                        />

                        <DetailRow
                            label="Transaction ID"
                            value={selectedTransaction.transaction._id}
                        />

                        <DetailRow
                            label="Date"
                            value={new Date(
                                selectedTransaction.createdAt
                            ).toLocaleString()}
                        />

                        <DetailRow
                            label="From Account"
                            value={selectedTransaction.transaction.fromAccount}
                        />

                        <DetailRow
                            label="To Account"
                            value={selectedTransaction.transaction.toAccount}
                        />

                    </div>


                    {/* Close */}
                    <button
                        onClick={() => setSelectedTransaction(null)}
                        className="w-full mt-7 h-11 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                    >
                        Close
                    </button>

                </div>

            </div>
        )}
        </>
    );
}


function DetailRow({ label, value }) {

    return (
        <div className="flex justify-between gap-5 border-b border-slate-100 pb-3">

            <span className="text-sm text-slate-500">
                {label}
            </span>

            <span className="text-sm font-medium text-slate-900 text-right break-all">
                {value}
            </span>

        </div>
    );
}

export default TransactionDetailsModal;