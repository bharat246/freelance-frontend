import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Profile() {

  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    skills: "",
    location: "",
    portfolio: ""
  });

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/users/profile",
        {
          headers: {
            authorization: localStorage.getItem("token")
          }
        }
      );

      setProfile({

        name: res.data.name || "",

        bio: res.data.bio || "",

        location: res.data.location || "",

        skills: res.data.skills
          ? res.data.skills.join(", ")
          : "",

        portfolio: res.data.portfolio
          ? res.data.portfolio.join(", ")
          : ""

      });

      setLoading(false);

    } catch (err) {

      toast.error("Unable to Load Profile");

      setLoading(false);

    }

  };

  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        "http://localhost:5000/api/users/profile",

        {

          ...profile,

          skills: profile.skills
            .split(",")
            .map(item => item.trim()),

          portfolio: profile.portfolio
            .split(",")
            .map(item => item.trim())

        },

        {

          headers: {

            authorization:
            localStorage.getItem("token")

          }

        }

      );

      toast.success("Profile Updated");

    } catch (err) {

      toast.error("Update Failed");

    }

  };

  if (loading) {

    return (

      <div className="text-center mt-20 text-2xl">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">

          Freelancer Profile

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Name"
            className="border p-3 w-full rounded"
          />

          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            placeholder="Bio"
            rows="4"
            className="border p-3 w-full rounded"
          />

          <input
            type="text"
            name="skills"
            value={profile.skills}
            onChange={handleChange}
            placeholder="React, Node, MongoDB"
            className="border p-3 w-full rounded"
          />

          <input
            type="text"
            name="location"
            value={profile.location}
            onChange={handleChange}
            placeholder="Location"
            className="border p-3 w-full rounded"
          />

          <input
            type="text"
            name="portfolio"
            value={profile.portfolio}
            onChange={handleChange}
            placeholder="Portfolio Links"
            className="border p-3 w-full rounded"
          />

          <button
            className="bg-blue-700 text-white w-full py-3 rounded hover:bg-blue-800"
          >

            Update Profile

          </button>

        </form>

      </div>

    </div>

  );

}

export default Profile;