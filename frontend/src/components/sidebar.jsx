function Sidebar({ page, setPage }) {

    return (

        <div className="sidebar">

           <div className="logo">
    <h2>⚡ ASSET</h2>
    <span>ONGC Operations Center</span>
</div>

            <button
                className={page === "dashboard" ? "active" : ""}
                onClick={() => setPage("dashboard")}
            >
                🏠 Dashboard
            </button>

            <button
                className={page === "equipment" ? "active" : ""}
                onClick={() => setPage("equipment")}
            >
                🖥 Equipment
            </button>

            <button
                className={page === "add" ? "active" : ""}
                onClick={() => setPage("add")}
            >
                ➕ Add Equipment
            </button>

            <button
                className={page === "maintenance" ? "active" : ""}
                onClick={() => setPage("maintenance")}
            >
                🛠 Maintenance
            </button>

            <button
                className={page === "reports" ? "active" : ""}
                onClick={() => setPage("reports")}
            >
                📄 Reports
            </button>

        </div>

    );

}

export default Sidebar;