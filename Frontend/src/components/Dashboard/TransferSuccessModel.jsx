function TransferSuccessModal({
    showTransferSuccess,
    setShowTransferSuccess,
    completedTransaction
}) {

    return (
        <>{showTransferSuccess && (
            <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7 text-center">

                    {/* Success Icon */}

                    <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">

                        <span className="text-3xl text-green-600">
                            ✓
                        </span>

                    </div>


                    {/* Heading */}

                    <h2 className="text-2xl font-bold text-slate-900 mt-5">
                        Transfer Successful
                    </h2>


                    {/* Amount */}

                    <p className="text-3xl font-bold text-green-600 mt-3">
                        ₹{completedTransaction?.amount}
                    </p>
                    {completedTransaction && (
                        <div className="mt-6 text-left space-y-3">

                            <div className="flex justify-between gap-4">
                                <span className="text-sm text-slate-500">
                                    Status
                                </span>

                                <span className="text-sm font-semibold text-green-600">
                                    {completedTransaction.status}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-sm text-slate-500">
                                    Receiver
                                </span>

                                <span className="text-sm font-medium break-all text-right">
                                    {completedTransaction.toAccount}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-sm text-slate-500">
                                    Transaction ID
                                </span>

                                <span className="text-sm font-medium break-all text-right">
                                    {completedTransaction._id}
                                </span>
                            </div>

                        </div>
                    )}


                    <p className="text-sm text-slate-500 mt-2">
                        Your transaction has been completed successfully.
                    </p>


                    {/* Done */}

                    <button
                        onClick={() => setShowTransferSuccess(false)}
                        className="w-full mt-7 h-11 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                    >
                        Done
                    </button>

                </div>

            </div>
        )}
        </>
    );
}

export default TransferSuccessModal;