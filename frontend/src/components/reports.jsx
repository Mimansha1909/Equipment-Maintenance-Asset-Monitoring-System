import { useEffect, useState } from "react";
import axios from "axios";

function Reports() {

    const [equipment, setEquipment] = useState([]);

    useEffect(() => {

        loadReports();

    }, []);

    async function loadReports() {

        try {

            const response = await axios.get(
                "http://127.0.0.1:8000/equipment"
            );

            setEquipment(response.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    return (

        <>

            <div className="page-header">

                <div>

                    <h1 className="page-title">
                        Reports & Analytics
                    </h1>

                    <p className="subtitle">
                        Overall summary of industrial assets.
                    </p>

                </div>

            </div>

            <div className="cards">

                <div className="card">

                    <div className="card-top">

                        <h2>Total Assets</h2>

                        <span className="card-icon">📦</span>

                    </div>

                    <h1>{equipment.length}</h1>

                    <p>Registered Equipment</p>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Operational</h2>

                        <span className="card-icon">🟢</span>

                    </div>

                    <h1>

                        {

                            equipment.filter(

                                item => item.status === "Operational"

                            ).length

                        }

                    </h1>

                    <p>Working Normally</p>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Maintenance Due</h2>

                        <span className="card-icon">🛠</span>

                    </div>

                    <h1>

                        {

                            equipment.filter(

                                item => item.status === "Maintenance Due"

                            ).length

                        }

                    </h1>

                    <p>Need Attention</p>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Under Repair</h2>

                        <span className="card-icon">⚠️</span>

                    </div>

                    <h1>

                        {

                            equipment.filter(

                                item => item.status === "Under Repair"

                            ).length

                        }

                    </h1>

                    <p>Currently Servicing</p>

                </div>

            </div>

        </>

    );

}

export default Reports;