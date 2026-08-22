import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function ChangePassword() {

  const [data, setData] = useState({

    oldPassword: "",

    newPassword: "",

  });

  const submit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        "http://localhost:5000/api/users/change-password",

        data,

        {

          headers: {

            authorization:
            localStorage.getItem("token"),

          },

        }

      );

      toast.success("Password Changed");

      setData({

        oldPassword: "",

        newPassword: "",

      });

    } catch (err) {

      toast.error(

        err.response?.data?.message ||

        "Failed"

      );

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form

        onSubmit={submit}

        className="bg-white shadow-lg p-8 rounded-xl w-96"

      >

        <h1 className="text-3xl font-bold mb-6 text-center">

          Change Password

        </h1>

        <input

          type="password"

          placeholder="Old Password"

          value={data.oldPassword}

          onChange={(e)=>

            setData({

              ...data,

              oldPassword:e.target.value

            })

          }

          className="border p-3 rounded w-full mb-4"

        />

        <input

          type="password"

          placeholder="New Password"

          value={data.newPassword}

          onChange={(e)=>

            setData({

              ...data,

              newPassword:e.target.value

            })

          }

          className="border p-3 rounded w-full mb-5"

        />

        <button

          className="bg-green-600 text-white w-full p-3 rounded"

        >

          Change Password

        </button>

      </form>

    </div>

  );

}

export default ChangePassword;