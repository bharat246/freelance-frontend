import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function EditService() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    availability: true,
  });

  useEffect(() => {
    loadService();
  }, []);

  const loadService = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/services"
      );

      const data = res.data.find((item) => item._id === id);

      if (data) {
        setService(data);
      }

    } catch {
      toast.error("Unable to Load Service");
    }
  };

  const submit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://localhost:5000/api/services/${id}`,

        service,

        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }

      );

      toast.success("Service Updated");

      navigate("/freelancer/my-services");

    } catch {

      toast.error("Update Failed");

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-xl shadow w-[500px]"
      >

        <h1 className="text-3xl font-bold mb-5">

          Edit Service

        </h1>

        <input
          className="border p-3 w-full mb-4"
          value={service.title}
          onChange={(e)=>
            setService({
              ...service,
              title:e.target.value
            })
          }
          placeholder="Title"
        />

        <textarea
          className="border p-3 w-full mb-4"
          value={service.description}
          onChange={(e)=>
            setService({
              ...service,
              description:e.target.value
            })
          }
        />

        <input
          type="number"
          className="border p-3 w-full mb-4"
          value={service.price}
          onChange={(e)=>
            setService({
              ...service,
              price:e.target.value
            })
          }
        />

        <input
          className="border p-3 w-full mb-4"
          value={service.category}
          onChange={(e)=>
            setService({
              ...service,
              category:e.target.value
            })
          }
        />

        <label className="flex items-center gap-3 mb-5">

          <input
            type="checkbox"
            checked={service.availability}
            onChange={(e)=>
              setService({
                ...service,
                availability:e.target.checked
              })
            }
          />

          Available

        </label>

        <button
          className="bg-blue-700 text-white w-full py-3 rounded"
        >

          Update Service

        </button>

      </form>

    </div>

  );

}

export default EditService;