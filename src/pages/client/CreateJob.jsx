import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function CreateJob() {

  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !job.title ||
      !job.description ||
      !job.budget ||
      !job.deadline
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      console.log("TOKEN:", token);

      const res = await axios.post(
        "http://localhost:5000/api/jobs",
        {
          title: job.title,
          description: job.description,
          budget: Number(job.budget),
          deadline: job.deadline,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("JOB CREATED:", res.data);

      alert("Job Posted Successfully");

      setJob({
        title: "",
        description: "",
        budget: "",
        deadline: "",
      });

      navigate("/jobs");

    } catch (error) {

      console.log(
        "CREATE JOB ERROR:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Failed to create job"
      );

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Post a Job
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            name="title"
            value={job.title}
            onChange={handleChange}
            type="text"
            placeholder="Job Title"
            className="border p-3 w-full rounded"
          />

          <textarea
            name="description"
            value={job.description}
            onChange={handleChange}
            placeholder="Job Description"
            rows="5"
            className="border p-3 w-full rounded"
          />

          <input
            name="budget"
            value={job.budget}
            onChange={handleChange}
            type="number"
            placeholder="Budget"
            className="border p-3 w-full rounded"
          />

          <input
            name="deadline"
            value={job.deadline}
            onChange={handleChange}
            type="date"
            className="border p-3 w-full rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded w-full"
          >
            {loading ? "Posting..." : "Post Job"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateJob;