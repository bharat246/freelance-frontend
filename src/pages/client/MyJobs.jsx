import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import JobCard from "../../components/JobCard";

function MyJobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/jobs/my-jobs",
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      setJobs(res.data);

    } catch {

      toast.error("Unable to Load Jobs");

    }

  };

  const deleteJob = async (id) => {

    if (!window.confirm("Delete this Job?")) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/jobs/${id}`,
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      toast.success("Job Deleted");

      fetchJobs();

    } catch {

      toast.error("Delete Failed");

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        My Jobs

      </h1>

      {
        jobs.length === 0 ? (
          <p>No Jobs Posted</p>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onDelete={deleteJob}
            />
          ))
        )
      }

    </div>

  );

}

export default MyJobs;