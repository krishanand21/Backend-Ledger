import {
    Search,
    Home,
    WalletCards,
    ReceiptText,
    ArrowLeftRight,
    Building2,
    LogOut
} from "lucide-react";

import SidebarItem from "./SidebarItem";
import { useNavigate } from "react-router-dom";

function Sidebar({
    user,
    activeSection,
    setActiveSection
}) {
    const navigate = useNavigate();
    async function handleLogout() {

        try {

            const token = localStorage.getItem("token");

            await fetch("http://localhost:3000/api/auth/logout", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

        } catch (error) {

            console.error("Logout error:", error);

        } finally {

            // Remove authentication data from browser
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            // Go back to login page
            navigate("/");
        }
    }

    return (
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">

            {/* Logo */}

            <div className="px-7 py-7">

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
                        L
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900">
                        Ledger
                    </h1>

                </div>

            </div>


            {/* Search */}

            <div className="px-5 mb-7">

                <div className="h-11 border border-slate-300 rounded-xl flex items-center px-3 gap-3">

                    <Search
                        size={19}
                        className="text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search"
                        className="outline-none w-full text-sm bg-transparent"
                    />

                </div>

            </div>


            {/* Navigation */}

            <nav className="px-4 space-y-2">

                <SidebarItem
                    icon={<Home size={20} />}
                    text="Home"
                    active={activeSection === "home"}
                    onClick={() => setActiveSection("home")}
                />

                <SidebarItem
                    icon={<WalletCards size={20} />}
                    text="My Banks"
                    active={activeSection === "banks"}
                    onClick={() => setActiveSection("banks")}
                />

                <SidebarItem
                    icon={<ReceiptText size={20} />}
                    text="Transaction History"
                    active={activeSection === "transactions"}
                    onClick={() => setActiveSection("transactions")}
                />

                <SidebarItem
                    icon={<ArrowLeftRight size={20} />}
                    text="Payment Transfer"
                    active={activeSection === "transfer"}
                    onClick={() => setActiveSection("transfer")}
                />

               

            </nav>


            {/* User */}

            <div className="mt-auto border-t border-slate-200 p-5">

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-semibold text-blue-600">
                        {user?.name?.charAt(0) || "U"}
                    </div>

                    <div className="flex-1 min-w-0">

                        <p className="font-semibold text-sm truncate">
                            {user?.name || "User"}
                        </p>

                        <p className="text-xs text-slate-500 truncate">
                            {user?.email || "user@example.com"}
                        </p>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="text-slate-500 hover:text-red-600 transition"
                        title="Logout"
                    >
                        <LogOut size={19} />
                    </button>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;