function Welcome({ user }) {

    return (
        <div className="mb-8">

            <h1 className="text-3xl font-bold">

                Welcome,{" "}

                <span className="text-blue-600">
                    {user?.name || "User"}
                </span>

            </h1>

            <p className="text-slate-500 mt-2">
                Access & manage your account and transactions efficiently.
            </p>

        </div>
    );
}

export default Welcome