function TransferConfirmModal({
    showTransferConfirm,
    setShowTransferConfirm,

    receiverAccount,
    transferAmount,

    transferLoading,
    setTransactionPin,
    setShowPinModal

}) {

    return (
        <>
            {showTransferConfirm && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

                    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">

                        <h2 className="text-xl font-bold text-slate-900">
                            Confirm Transfer
                        </h2>

                        <p className="text-sm text-slate-500 mt-2">
                            Please verify the details before sending the money.
                        </p>


                        <div className="mt-6 space-y-4">

                            <div className="flex justify-between gap-4">
                                <span className="text-sm text-slate-500">
                                    Receiver
                                </span>

                                <span className="text-sm font-medium text-right break-all">
                                    {receiverAccount}
                                </span>
                            </div>


                            <div className="flex justify-between">
                                <span className="text-sm text-slate-500">
                                    Amount
                                </span>

                                <span className="text-lg font-bold text-slate-900">
                                    ₹{transferAmount}
                                </span>
                            </div>

                        </div>


                        <div className="flex gap-3 mt-7">

                            <button
                                onClick={() => setShowTransferConfirm(false)}
                                className="flex-1 h-11 rounded-lg border border-slate-300
                    text-sm font-semibold text-slate-700
                    hover:bg-slate-50"
                            >
                                Cancel
                            </button>


                            <button
                                onClick={() => {

                                    setShowTransferConfirm(false);

                                    setTransactionPin("");

                                    setShowPinModal(true);

                                }}
                                disabled={transferLoading}
                                className="flex-1 h-11 rounded-lg bg-blue-600
    text-white text-sm font-semibold
    hover:bg-blue-700
    disabled:opacity-50"
                            >
                                Confirm Transfer
                            </button>

                        </div>

                    </div>

                </div>
            )}
        </>
    );
}

export default TransferConfirmModal;