import { useState } from "react";
import "./App.css";

import Sidebar from "./components/sidebar";
import Dashboard from "./components/dashboard";
import Equipment from "./components/equipment";
import AddEquipment from "./components/addequipment";
import Maintenance from "./components/maintenance";
import Reports from "./components/reports";

function App() {

    const [page, setPage] = useState("dashboard");
    const [editingEquipment, setEditingEquipment] = useState(null);

    return (

        <div className="app">

            <Sidebar
                page={page}
                setPage={setPage}
            />

            <div className="content">

                {page === "dashboard" && <Dashboard />}

                {page === "equipment" && (

    <Equipment
        setPage={setPage}
        setEditingEquipment={setEditingEquipment}
    />

)}

                {page === "add" && (

    <AddEquipment
        setPage={setPage}
        editingEquipment={editingEquipment}
        setEditingEquipment={setEditingEquipment}
    />

)}

                {page === "maintenance" && <Maintenance />}

                {page === "reports" && <Reports />}

            </div>

        </div>

    );

}

export default App;