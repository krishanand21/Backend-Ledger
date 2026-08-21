function SetTransactionPinModal({
    showSetPinModal,
    setShowSetPinModal,

    hasTransactionPin,

    currentTransactionPin,
    setCurrentTransactionPin,

    newTransactionPin,
    setNewTransactionPin,

    confirmTransactionPin,
    setConfirmTransactionPin,

    pinSetupLoading,

    handleSetTransactionPin
}) {

    return (
        <> {showSetPinModal && (
            <div className="fixed inset-0 z-[70] bg-black/40 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7">

                    {/* Header */}
                    <div className="flex items-center justify-between">

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                {hasTransactionPin
                                    ? "Change Transaction PIN"
                                    : "Set Transaction PIN"}
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                {hasTransactionPin
                                    ? "Enter your current PIN and create a new one."
                                    : "Create a 4-digit PIN to authorize transactions."}
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setShowSetPinModal(false);
                                setCurrentTransactionPin("");
                                setNewTransactionPin("");
                                setConfirmTransactionPin("");
                            }}
                            className="text-slate-400 hover:text-slate-700 text-xl"
                        >
                            ✕
                        </button>

                    </div>


                    {/* Current PIN - ONLY when changing */}
                    {hasTransactionPin && (
                        <div className="mt-6">

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Current PIN
                            </label>

                            <input
                                type="password"
                                inputMode="numeric"
                                maxLength={4}
                                value={currentTransactionPin}
                                onChange={(e) => {

                                    if (/^\d*$/.test(e.target.value)) {
                                        setCurrentTransactionPin(e.target.value);
                                    }

                                }}
                                placeholder="Enter current PIN"
                                className="w-full h-12 border border-slate-300
                        rounded-lg px-4 text-center text-xl
                        tracking-[0.5em] outline-none
                        focus:border-blue-500
                        focus:ring-4 focus:ring-blue-100"
                            />

                        </div>
                    )}


                    {/* New PIN */}
                    <div className="mt-5">

                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            New PIN
                        </label>

                        <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={newTransactionPin}
                            onChange={(e) => {

                                if (/^\d*$/.test(e.target.value)) {
                                    setNewTransactionPin(e.target.value);
                                }

                            }}
                            placeholder="Enter new PIN"
                            className="w-full h-12 border border-slate-300
                    rounded-lg px-4 text-center text-xl
                    tracking-[0.5em] outline-none
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100"
                        />

                    </div>


                    {/* Confirm PIN */}
                    <div className="mt-5">

                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Confirm New PIN
                        </label>

                        <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={confirmTransactionPin}
                            onChange={(e) => {

                                if (/^\d*$/.test(e.target.value)) {
                                    setConfirmTransactionPin(e.target.value);
                                }

                            }}
                            placeholder="Confirm new PIN"
                            className="w-full h-12 border border-slate-300
                    rounded-lg px-4 text-center text-xl
                    tracking-[0.5em] outline-none
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100"
                        />

                    </div>


                    {/* Buttons */}
                    <div className="flex gap-3 mt-7">

                        <button
                            onClick={() => {

                                setShowSetPinModal(false);

                                setCurrentTransactionPin("");
                                setNewTransactionPin("");
                                setConfirmTransactionPin("");

                            }}
                            disabled={pinSetupLoading}
                            className="flex-1 h-11 rounded-lg
                    border border-slate-300
                    text-sm font-semibold text-slate-700
                    hover:bg-slate-50
                    disabled:opacity-50"
                        >
                            Cancel
                        </button>


                        <button
                            onClick={handleSetTransactionPin}
                            disabled={
                                pinSetupLoading ||
                                newTransactionPin.length !== 4 ||
                                confirmTransactionPin.length !== 4 ||
                                (hasTransactionPin &&
                                    currentTransactionPin.length !== 4)
                            }
                            className="flex-1 h-11 rounded-lg
                    bg-blue-600 text-white
                    text-sm font-semibold
                    hover:bg-blue-700
                    disabled:opacity-50
                    disabled:cursor-not-allowed"
                        >
                            {pinSetupLoading
                                ? "Saving..."
                                : hasTransactionPin
                                    ? "Change PIN"
                                    : "Set PIN"}
                        </button>

                    </div>

                </div>

            </div>
        )}
        </>
    );
}

export default SetTransactionPinModal;