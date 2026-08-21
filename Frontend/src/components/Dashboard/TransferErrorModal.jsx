function TransferErrorModal({
    showTransferError,
    setShowTransferError,
    transferMessage
}) {

    return (
        <>{showTransferError && (
            <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7 text-center">

                    {/* Error Icon */}

                    <div className="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">

                        <span className="text-3xl text-red-600">
                            ✕
                        </span>

                    </div>


                    {/* Heading */}

                    <h2 className="text-2xl font-bold text-slate-900 mt-5">
                        Transfer Failed
                    </h2>


                    {/* Error Message */}

                    <p className="text-sm text-slate-500 mt-3">
                        {transferMessage}
                    </p>


                    {/* Close */}

                    <button
                        onClick={() => setShowTransferError(false)}
                        className="w-full mt-7 h-11 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition"
                    >
                        Close
                    </button>

                </div>

            </div>
        )}
        </>
    );
}

export default TransferErrorModal;