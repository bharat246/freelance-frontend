import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateService() {

  const navigate = useNavigate();

  const [service, setService] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setService({
      ...service,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !service.title ||
      !service.description ||
      !service.price ||
      !service.category
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/services",
        {
          title: service.title,
          description: service.description,
          price: Number(service.price),
          category: service.category,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Service Created Successfully");

      setService({
        title: "",
        description: "",
        price: "",
        category: "",
      });

    } catch (error) {

      console.log("Create Service Error:", error.response?.data || error);

      alert(
        error.response?.data?.message ||
        "Failed to create service"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Create Service
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            name="title"
            value={service.title}
            onChange={handleChange}
            type="text"
            placeholder="Service Title"
            className="border p-3 w-full rounded"
          />

          <textarea
            name="description"
            value={service.description}
            onChange={handleChange}
            placeholder="Service Description"
            className="border p-3 w-full rounded"
            rows="4"
          />

          <input
            name="price"
            value={service.price}
            onChange={handleChange}
            type="number"
            placeholder="Price"
            className="border p-3 w-full rounded"
          />

          <input
            name="category"
            value={service.category}
            onChange={handleChange}
            type="text"
            placeholder="Category"
            className="border p-3 w-full rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded w-full"
          >
            {loading ? "Creating..." : "Create Service"}
          </button>

        </form>

      </div>

    </div>

  );

}

export default CreateService;