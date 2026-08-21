import TransactionRow from "./TransactionRow";
function RecentTransactions({
    transactions,
    transactionType,
    setTransactionType,
    loadTransactions,
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    handleTransactionClick
}) {

    return (
        <div>
            <div className="flex justify-between items-center mb-5">

                <h2 className="text-2xl font-bold">
                    Recent transactions
                </h2>

                <button className="border border-slate-300 rounded-lg px-4 py-2 text-sm font-medium hover:bg-white">
                    View all
                </button>

            </div>


            {/* Bank tabs */}

            <div className="flex gap-8 border-b border-slate-200 mb-4">

                <button className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-3">
                    My Account
                </button>

                <button className="text-slate-500 pb-3">
                    All transactions
                </button>

            </div>

            <select
                value={transactionType}
                onChange={(e) => {
                    const type = e.target.value;

                    setTransactionType(type);
                    loadTransactions(1, type);
                }}
                className="border border-slate-300 rounded-lg px-4 py-2 text-sm
    outline-none focus:border-blue-500"
            >
                <option value="">All Transactions</option>
                <option value="CREDIT">Credit</option>
                <option value="DEBIT">Debit</option>
            </select>

            {/* Transaction table */}

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

                <div className="grid grid-cols-5 px-5 py-4 bg-slate-50 text-sm font-medium text-slate-500">

                    <span>Transaction</span>
                    <span>Amount</span>
                    <span>Status</span>
                    <span>Date</span>
                    <span>Type</span>


                </div>


                {transactions.map((item) => (
                    <TransactionRow
                        key={item._id}
                        name={item.type === "CREDIT" ? "Money Received" : "Money Sent"}
                        amount={item.amount}
                        status={item.transaction.status}
                        date={new Date(item.createdAt).toLocaleDateString()}
                        type={item.type}
                        onClick={() => {
                            console.log("ROW CLICKED");
                            console.log("Transaction ID:", item.transaction._id);

                            handleTransactionClick(item.transaction._id);
                        }}
                    />
                ))}
                <div className="flex items-center justify-between mt-5">

                    <button
                        disabled={!hasPreviousPage}
                        onClick={() => loadTransactions(currentPage - 1)}
                        className="px-4 py-2 border border-slate-300 rounded-lg
        disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>


                    <span className="text-sm text-slate-500">
                        Page {currentPage} of {totalPages}
                    </span>


                    <button
                        disabled={!hasNextPage}
                        onClick={() => loadTransactions(currentPage + 1)}
                        className="px-4 py-2 border border-slate-300 rounded-lg
        disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>

                </div>

            </div>

        </div>
    );
}

export default RecentTransactions;