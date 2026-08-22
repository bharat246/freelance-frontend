import { Link } from "react-router-dom";

function JobCard({ job, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-5 mb-5">

      <h2 className="text-2xl font-bold">
        {job.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {job.description}
      </p>

      <p className="mt-2">
        <strong>Budget :</strong> ₹ {job.budget}
      </p>

      <p>
        <strong>Deadline :</strong>{" "}
        {new Date(job.deadline).toLocaleDateString()}
      </p>

      <p>
        <strong>Status :</strong> {job.status}
      </p>

      <div className="flex gap-3 mt-5">

        <Link
          to={`/client/edit-job/${job._id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(job._id)}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default JobCard;