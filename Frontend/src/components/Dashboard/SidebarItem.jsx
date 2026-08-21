function SidebarItem({ icon, text, active, onClick }) {

    return (

        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition
            ${active
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
        >

            {icon}

            {text}

        </button>

    );

}

export default SidebarItem