function TransactionPinModal({
    showPinModal,
    setShowPinModal,
    transactionPin,
    setTransactionPin,
    pinLoading,
    handlePinVerification
}) {

    return (
        <>{showPinModal && (
            <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7">

                    <h2 className="text-xl font-bold text-slate-900">
                        Enter Transaction PIN
                    </h2>

                    <p className="text-sm text-slate-500 mt-2">
                        Enter your 4-digit PIN to authorize this transfer.
                    </p>

                    <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={transactionPin}
                        onChange={(e) => {

                            const value = e.target.value;

                            if (/^\d*$/.test(value)) {
                                setTransactionPin(value);
                            }

                        }}
                        placeholder="••••"
                        className="w-full mt-6 h-12 border border-slate-300
                rounded-lg px-4 text-center text-xl tracking-[0.5em]
                outline-none focus:border-blue-500
                focus:ring-4 focus:ring-blue-100"
                    />

                    <div className="flex gap-3 mt-6">

                        <button
                            onClick={() => {

                                setShowPinModal(false);
                                setTransactionPin("");

                            }}
                            disabled={pinLoading}
                            className="flex-1 h-11 rounded-lg
                    border border-slate-300
                    text-sm font-semibold text-slate-700
                    hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handlePinVerification}
                            disabled={
                                pinLoading ||
                                transactionPin.length !== 4
                            }
                            className="flex-1 h-11 rounded-lg
                    bg-blue-600 text-white
                    text-sm font-semibold
                    hover:bg-blue-700
                    disabled:opacity-50
                    disabled:cursor-not-allowed"
                        >
                            {pinLoading
                                ? "Verifying..."
                                : "Confirm Payment"}
                        </button>

                    </div>

                </div>

            </div>
        )}
        </>
    );
}

export default TransactionPinModal;