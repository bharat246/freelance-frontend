import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

  };

  return (

    <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center">

      <Link
        to="/"
        className="text-2xl font-bold"
      >
        Freelance Marketplace
      </Link>

      <div className="flex gap-5 items-center">

        <Link to="/">Home</Link>

        <Link to="/services">
          Services
        </Link>

        <Link to="/jobs">
          Jobs
        </Link>

        <Link to="/reviews">
          Reviews
        </Link>

        <Link to="/contracts">
          Contracts
        </Link>

        <Link to="/payment">
          Payment
        </Link>

        <Link to="/payment-history">
          Payment History
        </Link>
        <Link to="/admin/dashboard">
          Admin
        </Link>

        <Link to="/admin/users">
          Users
        </Link>
        <Link to="/admin/jobs">
          Manage Jobs
        </Link>
        <Link to="/admin/services">
          Manage Services
        </Link>

        {
          token && user?.role === "freelancer" && (

            <>
              <Link to="/freelancer/dashboard">
                Dashboard
              </Link>

              <Link to="/freelancer/profile">
                Profile
              </Link>

              <Link to="/freelancer/service">
                Create Service
              </Link>
            </>

          )
        }

        {
          token && user?.role === "client" && (

            <>
              <Link to="/client/dashboard">
                Dashboard
              </Link>

              <Link to="/client/job">
                Post Job
              </Link>

              <Link to="/create-contract">
                Contract
              </Link>
            </>

          )
        }

        {
          !token ? (

            <>

              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                Register
              </Link>

            </>

          ) : (

            <button
              onClick={logout}
              className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
            >
              Logout
            </button>

          )
        }

      </div>

    </nav>

  );

}

export default Navbar;