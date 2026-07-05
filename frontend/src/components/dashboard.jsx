import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [stats, setStats] = useState({

        total: 0,
        operational: 0,
        due: 0,
        repair: 0

    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard(){

        try{

            const response = await axios.get(
                "http://127.0.0.1:8000/equipment"
            );

            const equipment = response.data;

            setStats({

                total: equipment.length,

                operational: equipment.filter(
                    item => item.status === "Operational"
                ).length,

                due: equipment.filter(
                    item => item.status === "Maintenance Due"
                ).length,

                repair: equipment.filter(
                    item => item.status === "Under Repair"
                ).length

            });

        }

        catch(error){

            console.log(error);

        }

    }

    return(

        <>

            <div className="dashboard-header">

                <h1>
                    Equipment Maintenance & Asset Monitoring
                </h1>

                <p>
                    Monitor industrial assets and maintenance activities in real time.
                </p>

            </div>

            <div className="cards">

                <div className="card">

                    <div className="card-top">

                        <h2>Total Assets</h2>

                        <span className="card-icon">📦</span>

                    </div>

                    <h1>{stats.total}</h1>

                    <p>Registered Equipment</p>

                    <div className="mini-graph"></div>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Operational</h2>

                        <span className="card-icon">🟢</span>

                    </div>

                    <h1>{stats.operational}</h1>

                    <p>Running Normally</p>

                    <div className="mini-graph green"></div>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Maintenance Due</h2>

                        <span className="card-icon">🛠</span>

                    </div>

                    <h1>{stats.due}</h1>

                    <p>Awaiting Service</p>

                    <div className="mini-graph yellow"></div>

                </div>

                <div className="card">

                    <div className="card-top">

                        <h2>Under Repair</h2>

                        <span className="card-icon">⚠️</span>

                    </div>

                    <h1>{stats.repair}</h1>

                    <p>Currently in Workshop</p>

                    <div className="mini-graph red"></div>

                </div>

            </div>

        </>

    );

}

export default Dashboard;