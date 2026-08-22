import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function ResetPassword() {

  const navigate = useNavigate();

  const { token } = useParams();

  const [password, setPassword] = useState("");

  const submit = async (e) => {

    e.preventDefault();

    if (!password) {
      return toast.error("Enter New Password");
    }

    try {

      await axios.post(

        `http://localhost:5000/api/auth/reset-password/${token}`,

        {
          password,
        }

      );

      toast.success("Password Reset Successful");

      navigate("/login");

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

          Reset Password

        </h1>

        <input

          type="password"

          placeholder="New Password"

          className="border p-3 rounded w-full mb-5"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

        />

        <button

          className="bg-blue-700 text-white w-full p-3 rounded"

        >

          Reset Password

        </button>

      </form>

    </div>

  );

}

export default ResetPassword;