import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!data.email || !data.password) {
      return toast.error("Please fill all fields");
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Login Successful");

      if (res.data.user.role === "freelancer") {

        navigate("/freelancer/dashboard");

      } else {

        navigate("/client/dashboard");

      }

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded w-full mb-4"
          value={data.email}
          onChange={(e)=>
            setData({
              ...data,
              email:e.target.value
            })
          }
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="border p-3 rounded w-full mb-2"
          value={data.password}
          onChange={(e)=>
            setData({
              ...data,
              password:e.target.value
            })
          }
        />

        <button
          type="button"
          className="text-blue-600 text-sm mb-4"
          onClick={() =>
            setShowPassword(!showPassword)
          }
        >
          {showPassword ? "Hide Password" : "Show Password"}
        </button>

        <button
          className="bg-blue-700 text-white w-full p-3 rounded hover:bg-blue-800"
        >
          Login
        </button>

        <div className="text-center mt-4">

          <Link
            to="/forgot-password"
            className="text-red-600"
          >
            Forgot Password?
          </Link>

        </div>

        <p className="text-center mt-5">

          Don't have an account?

          <Link
            to="/register"
            className="text-blue-700 ml-2"
          >
            Register
          </Link>

        </p>

      </form>

    </div>

  );

}

export default Login;