import { Link } from "react-router-dom";

function ServiceCard({ service, onDelete }) {

  return (

    <div className="bg-white shadow rounded-xl p-5">

      <h2 className="text-2xl font-bold">

        {service.title}

      </h2>

      <p className="text-gray-600 mt-2">

        {service.description}

      </p>

      <p className="mt-2">

        <strong>Category :</strong>

        {service.category}

      </p>

      <p>

        <strong>Price :</strong>

        ₹ {service.price}

      </p>

      <p>

        <strong>Status :</strong>

        {service.availability
          ? " Available"
          : " Not Available"}

      </p>

      <div className="flex gap-3 mt-5">

        <Link
          to={`/freelancer/edit-service/${service._id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(service._id)}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>

  );

}

export default ServiceCard;