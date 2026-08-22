import { useEffect, useState } from "react";
import axios from "axios";

function Users() {

  const [users, setUsers] = useState([]);

  const loadUsers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/admin/users"
      );

      setUsers(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    loadUsers();

  }, []);

  const deleteUser = async (id) => {

    if (!window.confirm("Delete User?")) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/admin/users/${id}`
      );

      loadUsers();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        All Users
      </h1>

      <table className="w-full border">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="p-3">Name</th>

            <th>Email</th>

            <th>Role</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            users.map((user) => (

              <tr
                key={user._id}
                className="border text-center"
              >

                <td className="p-3">
                  {user.name}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  {user.role}
                </td>

                <td>

                  <button
                    onClick={() => deleteUser(user._id)}
                    className="bg-red-600 text-white px-3 py-2 rounded"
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

export default Users;