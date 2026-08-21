import {
    Plus,
    CircleDollarSign
} from "lucide-react";



function BalanceCard ({balance}) {

return (
    <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm mb-8">

        <div className="flex items-center justify-between">

            <div className="flex items-center gap-8">

                {/* Circle */}

                <div className="w-28 h-28 rounded-full border-[16px] border-blue-100 border-t-blue-600 border-r-blue-500 flex items-center justify-center">

                    <CircleDollarSign
                        size={28}
                        className="text-blue-600"
                    />

                </div>


                <div>

                    <p className="font-semibold text-lg">
                        1 Bank Account
                    </p>

                    <p className="text-slate-500 mt-5">
                        Total Current Balance
                    </p>

                    <p className="text-3xl font-bold mt-1">

                        {balance !== null
                            ? `₹${balance}`
                            : "Loading..."}

                    </p>

                </div>

            </div>


            <button className="flex items-center gap-2 text-blue-600 font-medium">

                <Plus size={19} />

                Add bank

            </button>

        </div>

    </div>
)
}
export default BalanceCard