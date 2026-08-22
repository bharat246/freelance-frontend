import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function EditJob() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
    status: "Open",
  });

  useEffect(() => {
    loadJob();
  }, []);

  const loadJob = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );

      const data = res.data.find(
        (item) => item._id === id
      );

      if (data) {

        setJob({
          ...data,
          deadline: data.deadline
            ? data.deadline.substring(0, 10)
            : "",
        });

      }

    } catch {

      toast.error("Unable to Load Job");

    }
  };

  const submit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://localhost:5000/api/jobs/${id}`,

        job,

        {
          headers: {
            authorization:
              localStorage.getItem("token"),
          },
        }

      );

      toast.success("Job Updated");

      navigate("/client/my-jobs");

    } catch {

      toast.error("Update Failed");

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-xl shadow w-[500px]"
      >

        <h1 className="text-3xl font-bold mb-5">
          Edit Job
        </h1>

        <input
          className="border p-3 w-full mb-4"
          value={job.title}
          onChange={(e)=>
            setJob({
              ...job,
              title:e.target.value
            })
          }
          placeholder="Title"
        />

        <textarea
          className="border p-3 w-full mb-4"
          value={job.description}
          onChange={(e)=>
            setJob({
              ...job,
              description:e.target.value
            })
          }
        />

        <input
          type="number"
          className="border p-3 w-full mb-4"
          value={job.budget}
          onChange={(e)=>
            setJob({
              ...job,
              budget:e.target.value
            })
          }
        />

        <input
          type="date"
          className="border p-3 w-full mb-4"
          value={job.deadline}
          onChange={(e)=>
            setJob({
              ...job,
              deadline:e.target.value
            })
          }
        />

        <select
          className="border p-3 w-full mb-5"
          value={job.status}
          onChange={(e)=>
            setJob({
              ...job,
              status:e.target.value
            })
          }
        >
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>

        <button className="bg-blue-700 text-white w-full py-3 rounded">
          Update Job
        </button>

      </form>

    </div>

  );

}

export default EditJob;