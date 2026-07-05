import { useState, useEffect } from "react";
import axios from "axios";

function AddEquipment({

    setPage,
    editingEquipment,
    setEditingEquipment

}) {

    const emptyEquipment = {

        equipment_id: "",
        equipment_name: "",
        category: "",
        manufacturer: "",
        location: "",
        installation_date: "",
        last_maintenance: "",
        next_maintenance: "",
        status: "Operational"

    };

    const [equipment, setEquipment] = useState(emptyEquipment);

    useEffect(() => {

        if (editingEquipment) {

            setEquipment(editingEquipment);

        }

        else {

            setEquipment(emptyEquipment);

        }

    }, [editingEquipment]);

    function handleChange(e) {

        setEquipment({

            ...equipment,
            [e.target.name]: e.target.value

        });

    }

    async function saveEquipment() {

        try {

            if (editingEquipment) {

                await axios.put(

                    `http://127.0.0.1:8000/equipment/${editingEquipment.id}`,

                    equipment

                );

                alert("Equipment updated successfully!");

            }

            else {

                await axios.post(

                    "http://127.0.0.1:8000/equipment",

                    equipment

                );

                alert("Equipment added successfully!");

            }

            setEquipment(emptyEquipment);

            setEditingEquipment(null);

            setPage("equipment");

        }

        catch (error) {

            console.log(error);

            alert("Operation failed.");

        }

    }

    return (

        <>

            <h1 className="page-title">

                {editingEquipment ? "Edit Equipment" : "Add Equipment"}

            </h1>

            <p className="subtitle">

                {

                    editingEquipment

                    ?

                    "Update equipment information."

                    :

                    "Register a new industrial asset."

                }

            </p>

            <div className="equipment-form">

                <div className="form-group">

                    <label>Equipment ID</label>

                    <input

                        name="equipment_id"

                        value={equipment.equipment_id}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Equipment Name</label>

                    <input

                        name="equipment_name"

                        value={equipment.equipment_name}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Category</label>

                    <input

                        name="category"

                        value={equipment.category}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Manufacturer</label>

                    <input

                        name="manufacturer"

                        value={equipment.manufacturer}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Location</label>

                    <input

                        name="location"

                        value={equipment.location}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Installation Date</label>

                    <input

                        type="date"

                        name="installation_date"

                        value={equipment.installation_date}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Last Maintenance</label>

                    <input

                        type="date"

                        name="last_maintenance"

                        value={equipment.last_maintenance}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Next Maintenance</label>

                    <input

                        type="date"

                        name="next_maintenance"

                        value={equipment.next_maintenance}

                        onChange={handleChange}

                    />

                </div>

                <div className="form-group">

                    <label>Status</label>

                    <select

                        name="status"

                        value={equipment.status}

                        onChange={handleChange}

                    >

                        <option>Operational</option>

                        <option>Maintenance Due</option>

                        <option>Under Repair</option>

                    </select>

                </div>

                <button

                    className="save-btn"

                    onClick={saveEquipment}

                >

                    {

                        editingEquipment

                        ?

                        "Update Equipment"

                        :

                        "Save Equipment"

                    }

                </button>

            </div>

        </>

    );

}

export default AddEquipment;