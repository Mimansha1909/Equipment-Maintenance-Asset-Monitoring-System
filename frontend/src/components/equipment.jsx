import { useEffect, useState } from "react";
import axios from "axios";

function Equipment({ setPage, setEditingEquipment }) {

    const [equipment, setEquipment] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEquipment();
    }, []);

   const loadEquipment = async () => {
    try {

        const response = await axios.get(
            "http://127.0.0.1:8000/equipment"
        );

        console.log(response.data);

        setEquipment(response.data);

    } catch (error) {
        console.log(error);
    }
};

 

    const deleteEquipment = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this equipment?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(
                `http://127.0.0.1:8000/equipment/${id}`
            );

            loadEquipment();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredEquipment = equipment.filter((item) =>

        item.equipment_name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        item.equipment_id
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        item.location
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <>

            <div className="page-header">

                <div>

                    <h1 className="page-title">
                        Equipment List
                    </h1>

                    <p className="subtitle">
                        View, search and manage all registered industrial assets.
                    </p>

                </div>

                <button
                    className="add-btn"
                    onClick={() => {

                        setEditingEquipment(null);
                        setPage("add");

                    }}
                >
                    + Add Equipment
                </button>

            </div>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search equipment..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-card">

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredEquipment.length > 0 ?

                                (

                                    filteredEquipment.map((item) => (

                                        <tr key={item.id}>

                                            <td>{item.equipment_id}</td>

                                            <td>{item.equipment_name}</td>

                                            <td>{item.category}</td>

                                            <td>{item.location}</td>

                                            <td>

                                                <span

                                                    className={

                                                        item.status === "Operational"

                                                            ? "status operational"

                                                            : item.status === "Maintenance Due"

                                                            ? "status due"

                                                            : "status repair"

                                                    }

                                                >

                                                    {item.status}

                                                </span>

                                            </td>

                                            <td>

                                                <button

                                                    className="edit"

                                                    onClick={() => {

                                                        setEditingEquipment(item);
                                                        setPage("add");

                                                    }}

                                                >

                                                    Edit

                                                </button>

                                                <button

                                                    className="delete"

                                                    onClick={() => deleteEquipment(item.id)}

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                )

                                :

                                (

                                    <tr>

                                        <td colSpan="6">

                                            No equipment found.

                                        </td>

                                    </tr>

                                )

                        }

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default Equipment;