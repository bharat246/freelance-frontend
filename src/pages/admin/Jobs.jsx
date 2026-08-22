import { useEffect, useState } from "react";
import axios from "axios";

function AdminJobs() {

  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/admin/jobs"
    );

    setJobs(res.data);

  };

  useEffect(() => {

    fetchJobs();

  }, []);

  const deleteJob = async (id) => {

    if (!window.confirm("Delete this job?")) return;

    await axios.delete(
      `http://localhost:5000/api/admin/jobs/${id}`
    );

    fetchJobs();

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        Manage Jobs

      </h1>

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-200">

            <th className="border p-2">Title</th>
            <th className="border p-2">Budget</th>
            <th className="border p-2">Client</th>
            <th className="border p-2">Action</th>

          </tr>

        </thead>

        <tbody>

          {

            jobs.map((job) => (

              <tr key={job._id}>

                <td className="border p-2">
                  {job.title}
                </td>

                <td className="border p-2">
                  ₹{job.budget}
                </td>

                <td className="border p-2">
                  {job.client?.name}
                </td>

                <td className="border p-2">

                  <button
                    onClick={() => deleteJob(job._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

}

export default AdminJobs;