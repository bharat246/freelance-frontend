import { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {

  const fetchJobs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );

      console.log(res.data);

      setJobs(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  fetchJobs();

}, []);

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Available Jobs
      </h1>

      {
        jobs.map((job) => (

          <div
            key={job._id}
            className="border rounded p-4 mb-4 shadow"
          >

            <h2 className="text-xl font-bold">
              {job.title}
            </h2>

            <p>{job.description}</p>

            <p>
              Budget: ₹ {job.budget}
            </p>

            <p>
              Status: {job.status}
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default Jobs;