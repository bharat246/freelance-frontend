import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function MyServices() {

  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/services/my-services",
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      setServices(res.data);

    } catch (err) {

      toast.error("Unable to Load Services");

    }

  };

  const deleteService = async (id) => {

    if (!window.confirm("Delete this service?")) return;

    try {

      await axios.delete(

        `http://localhost:5000/api/services/${id}`,

        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }

      );

      toast.success("Service Deleted");

      fetchServices();

    } catch (err) {

      toast.error("Delete Failed");

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        My Services

      </h1>

      {
        services.length === 0 && (

          <p>No Services Found</p>

        )
      }

      {
        services.map((service)=>(

          <div
            key={service._id}
            className="border rounded-lg shadow p-5 mb-5 bg-white"
          >

            <h2 className="text-xl font-bold">

              {service.title}

            </h2>

            <p className="mt-2">

              {service.description}

            </p>

            <p className="mt-2">

              Category :
              <strong>
                {" "}
                {service.category}
              </strong>

            </p>

            <p>

              Price :
              <strong>

                ₹ {service.price}

              </strong>

            </p>

            <p>

              Status :

              {service.availability
                ? " Available"
                : " Not Available"}

            </p>

            <div className="mt-4 flex gap-4">

              <Link
                to={`/freelancer/edit-service/${service._id}`}
                className="bg-blue-600 text-white px-5 py-2 rounded"
              >

                Edit

              </Link>

              <button
                onClick={() => deleteService(service._id)}
                className="bg-red-600 text-white px-5 py-2 rounded"
              >

                Delete

              </button>

            </div>

          </div>

        ))
      }

    </div>

  );

}

export default MyServices;