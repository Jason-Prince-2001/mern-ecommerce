import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/users"
      );

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[250px] w-full p-10">

        <h1 className="text-5xl font-bold mb-10">
          Users Management
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b text-left text-gray-600">

                <th className="py-4">Name</th>

                <th>Email</th>

                <th>Role</th>

                <th>Created</th>

              </tr>

            </thead>

            <tbody>

              {users.length > 0 ? (

                users.map((user) => (

                  <tr
                    key={user._id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="py-5 font-semibold">
                      {user.name}
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>

                      <span
                        className={`px-3 py-1 rounded-full text-white ${
                          user.role === "admin"
                            ? "bg-red-500"
                            : "bg-green-500"
                        }`}
                      >
                        {user.role}
                      </span>

                    </td>

                    <td>
                      {new Date(
                        user.createdAt
                      ).toLocaleDateString()}
                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center py-10 text-gray-500 text-xl"
                  >

                    No Users Found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminUsers;