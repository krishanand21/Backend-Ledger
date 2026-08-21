import { Mail, User, CalendarDays } from "lucide-react";

function Profile({ user }) {

    return (
        <div>

            {/* Header */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-slate-900">
                    Profile
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your personal information.
                </p>

            </div>


            {/* Profile Card */}

            <div className="bg-white border border-slate-200
                            rounded-2xl shadow-sm overflow-hidden">

                {/* Cover */}

                <div className="h-32 bg-gradient-to-r
                                from-blue-100 via-purple-200 to-pink-200" />


                {/* Profile Information */}

                <div className="px-7 pb-7">

                    {/* Avatar */}

                    <div className="-mt-10">

                        <div className="w-20 h-20 rounded-full
                                        bg-white border-4 border-white
                                        shadow-md
                                        flex items-center justify-center
                                        text-2xl font-bold text-blue-600">

                            {user?.name?.charAt(0)?.toUpperCase() || "U"}

                        </div>

                    </div>


                    {/* Name */}

                    <div className="mt-5">

                        <h2 className="text-2xl font-bold text-slate-900">
                            {user?.name || "User"}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Ledger Account Holder
                        </p>

                    </div>


                    {/* Details */}

                    <div className="mt-8 space-y-4">

                        {/* Name */}

                        <div className="flex items-center gap-4
                                        p-4 rounded-xl bg-slate-50">

                            <div className="w-10 h-10 rounded-lg
                                            bg-blue-100
                                            flex items-center justify-center
                                            text-blue-600">

                                <User size={19} />

                            </div>

                            <div>

                                <p className="text-xs text-slate-500">
                                    Full Name
                                </p>

                                <p className="text-sm font-semibold
                                              text-slate-900 mt-1">
                                    {user?.name || "-"}
                                </p>

                            </div>

                        </div>


                        {/* Email */}

                        <div className="flex items-center gap-4
                                        p-4 rounded-xl bg-slate-50">

                            <div className="w-10 h-10 rounded-lg
                                            bg-blue-100
                                            flex items-center justify-center
                                            text-blue-600">

                                <Mail size={19} />

                            </div>

                            <div>

                                <p className="text-xs text-slate-500">
                                    Email Address
                                </p>

                                <p className="text-sm font-semibold
                                              text-slate-900 mt-1 break-all">
                                    {user?.email || "-"}
                                </p>

                            </div>

                        </div>


                        {/* User ID */}

                        <div className="flex items-center gap-4
                                        p-4 rounded-xl bg-slate-50">

                            <div className="w-10 h-10 rounded-lg
                                            bg-blue-100
                                            flex items-center justify-center
                                            text-blue-600">

                                <CalendarDays size={19} />

                            </div>

                            <div>

                                <p className="text-xs text-slate-500">
                                    User ID
                                </p>

                                <p className="text-sm font-semibold
                                              text-slate-900 mt-1 break-all">
                                    {user?._id || "-"}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;