function Budget({
    title,
    amount,
    percentage
}) {

    return (

        <div className="mb-5 p-4 bg-slate-50 rounded-xl">

            <div className="flex justify-between mb-3">

                <span className="font-medium text-sm">
                    {title}
                </span>

                <span className="text-sm text-blue-600">
                    {amount}
                </span>

            </div>


            <div className="h-2 bg-slate-200 rounded-full">

                <div
                    className="h-2 bg-blue-600 rounded-full"
                    style={{
                        width: percentage
                    }}
                />

            </div>

        </div>

    );

}

export default Budget;