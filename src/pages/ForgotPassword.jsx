import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!email) {
      return toast.error("Enter Email");
    }

    try {

      await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        {
          email,
        }
      );

      toast.success("Reset Link Sent");

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Something Went Wrong"
      );

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-96"
      >

        <h1 className="text-3xl font-bold text-center mb-6">

          Forgot Password

        </h1>

        <input

          type="email"

          placeholder="Enter Email"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

          className="border p-3 rounded w-full mb-5"

        />

        <button

          className="bg-blue-700 text-white w-full p-3 rounded"

        >

          Send Reset Link

        </button>

        <p className="mt-5 text-center">

          <Link
            to="/login"
            className="text-blue-700"
          >

            Back To Login

          </Link>

        </p>

      </form>

    </div>

  );

}

export default ForgotPassword;