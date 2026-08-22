import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function Register() {

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "freelancer",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      return toast.error("All fields are required");
    }

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      toast.success("Registration Successful");

      setForm({
        name: "",
        email: "",
        password: "",
        role: "freelancer",
      });

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-xl w-96"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
        </h1>

        <input
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
          placeholder="Name"
          className="border p-3 rounded w-full mb-4"
        />

        <input
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
          placeholder="Email"
          className="border p-3 rounded w-full mb-4"
        />

        <input
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={(e)=>setForm({...form,password:e.target.value})}
          placeholder="Password"
          className="border p-3 rounded w-full mb-2"
        />

        <button
          type="button"
          className="text-blue-600 text-sm mb-4"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide Password" : "Show Password"}
        </button>

        <select
          className="border p-3 rounded w-full mb-4"
          value={form.role}
          onChange={(e)=>setForm({...form,role:e.target.value})}
        >
          <option value="freelancer">Freelancer</option>
          <option value="client">Client</option>
        </select>

        <button
          className="bg-blue-700 hover:bg-blue-800 text-white w-full p-3 rounded"
        >
          Register
        </button>

        <p className="text-center mt-5">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-700 ml-2"
          >
            Login
          </Link>

        </p>

      </form>

    </div>

  );
}

export default Register;