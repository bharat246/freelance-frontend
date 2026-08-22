import { useEffect, useState } from "react";
import axios from "axios";

function AdminServices() {

  const [services, setServices] = useState([]);

  const fetchServices = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/admin/services"
      );

      setServices(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchServices();

  }, []);

  const deleteService = async (id) => {

    if (!window.confirm("Delete this service?")) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/admin/services/${id}`
      );

      fetchServices();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        Manage Services

      </h1>

      <table className="w-full border">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="border p-3">Title</th>

            <th className="border p-3">Category</th>

            <th className="border p-3">Price</th>

            <th className="border p-3">Freelancer</th>

            <th className="border p-3">Action</th>

          </tr>

        </thead>

        <tbody>

          {

            services.map((service) => (

              <tr key={service._id}>

                <td className="border p-3">

                  {service.title}

                </td>

                <td className="border p-3">

                  {service.category}

                </td>

                <td className="border p-3">

                  ₹ {service.price}

                </td>

                <td className="border p-3">

                  {service.freelancer?.name || "N/A"}

                </td>

                <td className="border p-3">

                  <button
                    onClick={() => deleteService(service._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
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

export default AdminServices;