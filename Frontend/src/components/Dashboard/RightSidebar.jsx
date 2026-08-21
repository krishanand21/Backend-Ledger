import {
    Plus,
    MoreVertical,
    CreditCard
} from "lucide-react";

import Budget from "./Budget";

function RightSidebar({
    user, setActiveSection
}) {

    return (
        <aside className="w-80 bg-white border-l border-slate-200">

            {/* Profile cover */}

            <div className="h-32 bg-gradient-to-r from-blue-100 via-purple-200 to-pink-200" />

            <div className="px-6"
           >

                {/* Avatar */}

                <div className="-mt-10 mb-5"
                 onClick={() => setActiveSection("profile")}>

                    <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-2xl font-bold text-blue-600">

                        {user?.name?.charAt(0) || "U"}

                    </div>

                </div>


                <h2 className="text-xl font-bold">
                    {user?.name || "User"}
                </h2>

                <p className="text-slate-500 text-sm mt-1">
                    {user?.email || "user@example.com"}
                </p>


                {/* My Banks */}

                <div className="flex justify-between items-center mt-10 mb-4">

                    <button
                        onClick={() => setActiveSection("banks")}
                        className="font-bold text-lg hover:text-blue-600 transition"
                    >
                        My Banks
                    </button>

                    <button
                        className="text-blue-600 flex items-center gap-1 text-sm"
                    >
                        <Plus size={17} />
                        Add bank
                    </button>

                </div>

            </div>


            {/* Bank Card */}
            <button
                onClick={() => setActiveSection("banks")}
                className="w-full text-left"
            >
                <div className="h-44 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-500 text-white p-5 shadow-lg">

                    <div className="flex justify-between">

                        <p className="font-semibold">
                            Ledger Bank
                        </p>

                        <CreditCard size={24} />

                    </div>


                    <div className="mt-12">

                        <p className="text-xs opacity-80">
                            ACCOUNT HOLDER
                        </p>

                        <p className="font-semibold">
                            {user?.name || "USER"}
                        </p>

                    </div>


                    <div className="flex justify-between mt-3 text-sm">

                        <span>•••• •••• ••••</span>

                        <span>VISA</span>

                    </div>

                </div>
            </button>



            {/* Budgets */}

            <div className="border-t border-slate-200 mt-8 pt-7">

                <div className="flex justify-between items-center mb-5">

                    <h3 className="font-bold text-lg">
                        My budgets
                    </h3>

                    <MoreVertical
                        size={19}
                        className="text-slate-500"
                    />

                </div>


                <Budget
                    title="Subscriptions"
                    amount="₹25 left"
                    percentage="75%"
                />

                <Budget
                    title="Food and expenses"
                    amount="₹120 left"
                    percentage="65%"
                />

                <Budget
                    title="Savings"
                    amount="₹50 left"
                    percentage="80%"
                />

            </div>

        

        </aside >
    );
}

export default RightSidebar;
