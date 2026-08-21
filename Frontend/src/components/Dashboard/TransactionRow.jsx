function TransactionRow({
    name,
    amount,
    status,
    date,
    type,
    onClick
}) {

    const isCredit = type === "CREDIT";

    return (
        <div onClick={onClick} className=" grid grid-cols-5 items-center px-5 py-5 border-t border-slate-100 text-sm">

            {/* Transaction */}
            <div className="flex items-center gap-3">

                <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center
                    ${isCredit
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                >
                    {isCredit ? "↓" : "↑"}
                </div>

                <span className="font-medium">
                    {name}
                </span>

            </div>


            {/* Amount */}
            <span
                className={`font-semibold ${isCredit
                    ? "text-green-600"
                    : "text-red-600"
                    }`}
            >
                {isCredit ? "+₹" : "-₹"}{amount}
            </span>


            {/* Status */}
            <span>

                <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-medium">
                    ● {status}
                </span>

            </span>


            {/* Date */}
            <span className="text-slate-500">
                {date}
            </span>


            {/* Type */}
            <span
                className={`font-medium ${isCredit
                    ? "text-green-600"
                    : "text-red-600"
                    }`}
            >
                {type}
            </span>

        </div>
    );
}

export default TransactionRow;