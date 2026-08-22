import { useEffect, useState } from "react";
import axios from "axios";
import DashboardCard from "../../components/DashboardCard";

function Dashboard() {

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {

    const fetchMyJobs = async () => {

      try {

        if (!token) {
          console.log("Token not found");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/jobs/my-jobs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("MY JOBS:", res.data);

        setJobs(res.data);

      } catch (error) {

        console.log(
          "MY JOBS ERROR:",
          error.response?.data || error.message
        );

      } finally {

        setLoading(false);

      }
    };

    fetchMyJobs();

  }, [token]);


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Client Dashboard
      </h1>


      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <DashboardCard
          title="Jobs Posted"
          value={jobs.length}
        />

        <DashboardCard
          title="Contracts"
          value="0"
        />

        <DashboardCard
          title="Payments"
          value="₹0"
        />

      </div>


      {/* My Jobs */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6">
          My Jobs
        </h2>


        {loading && (
          <p className="text-gray-500">
            Loading jobs...
          </p>
        )}


        {!loading && jobs.length === 0 && (
          <div className="text-center py-10">

            <p className="text-gray-500 mb-4">
              You haven't posted any jobs yet.
            </p>

          </div>
        )}


        {!loading && jobs.length > 0 && (

          <div className="space-y-4">

            {jobs.map((job) => (

              <div
                key={job._id}
                className="border rounded-lg p-5 hover:shadow-md"
              >

                <div className="flex justify-between items-start">

                  <div>

                    <h3 className="text-xl font-bold">
                      {job.title}
                    </h3>

                    <p className="text-gray-600 mt-2">
                      {job.description}
                    </p>

                  </div>


                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {job.status}
                  </span>

                </div>


                <div className="grid md:grid-cols-3 gap-4 mt-5">

                  <div>
                    <p className="text-gray-500 text-sm">
                      Budget
                    </p>

                    <p className="font-bold">
                      ₹ {job.budget}
                    </p>
                  </div>


                  <div>
                    <p className="text-gray-500 text-sm">
                      Deadline
                    </p>

                    <p className="font-bold">
                      {job.deadline
                        ? new Date(job.deadline).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>


                  <div>
                    <p className="text-gray-500 text-sm">
                      Posted
                    </p>

                    <p className="font-bold">
                      {job.createdAt
                        ? new Date(job.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;