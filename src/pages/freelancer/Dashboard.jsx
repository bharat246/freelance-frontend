import DashboardCard from "../../components/DashboardCard";

function Dashboard() {

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Freelancer Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <DashboardCard
          title="Services"
          value="5"
        />

        <DashboardCard
          title="Projects"
          value="12"
        />

        <DashboardCard
          title="Reviews"
          value="20"
        />

      </div>

    </div>
  );
}

export default Dashboard;