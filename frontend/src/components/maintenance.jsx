import { useEffect, useState } from "react";
import axios from "axios";

function Maintenance() {

    const [equipment, setEquipment] = useState([]);

    useEffect(() => {
        loadEquipment();
    }, []);

    const loadEquipment = async () => {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/equipment"
            );

            const sortedEquipment = [...response.data].sort(

                (a, b) =>
                    new Date(a.next_maintenance) -
                    new Date(b.next_maintenance)

            );

            setEquipment(sortedEquipment);

        }

        catch (error) {

            console.log(error);

        }

    };

    function formatDate(date) {

        return new Date(date).toLocaleDateString(

            "en-GB",

            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }

        );

    }

    return (

        <>

            <div className="page-header">

                <div>

                    <h1 className="page-title">
                        Maintenance Schedule
                    </h1>

                    <p className="subtitle">
                        Upcoming maintenance arranged by next maintenance date.
                    </p>

                </div>

            </div>

            <div className="table-card">

                <table>

                    <thead>

                        <tr>

                            <th>Equipment</th>
                            <th>Location</th>
                            <th>Last Maintenance</th>
                            <th>Next Maintenance</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            equipment.length > 0 ?

                                (

                                    equipment.map((item) => (

                                        <tr key={item.id}>

                                            <td>{item.equipment_name}</td>

                                            <td>{item.location}</td>

                                            <td>{formatDate(item.last_maintenance)}</td>

                                            <td>{formatDate(item.next_maintenance)}</td>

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

                                        </tr>

                                    ))

                                )

                                :

                                (

                                    <tr>

                                        <td colSpan="5">

                                            No maintenance records found.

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

export default Maintenance;