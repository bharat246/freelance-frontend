import { useEffect, useState } from "react";
import axios from "axios";
import DashboardCard from "../../components/DashboardCard";

function Dashboard() {

  const [data, setData] = useState({
    users: 0,
    freelancers: 0,
    clients: 0,
    jobs: 0,
    services: 0,
    contracts: 0,
  });

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/admin/dashboard"
        );

        setData(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    loadDashboard();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">

        Admin Dashboard

      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <DashboardCard
          title="Total Users"
          value={data.users}
        />

        <DashboardCard
          title="Freelancers"
          value={data.freelancers}
        />

        <DashboardCard
          title="Clients"
          value={data.clients}
        />

        <DashboardCard
          title="Jobs"
          value={data.jobs}
        />

        <DashboardCard
          title="Services"
          value={data.services}
        />

        <DashboardCard
          title="Contracts"
          value={data.contracts}
        />

      </div>

    </div>

  );

}

export default Dashboard;