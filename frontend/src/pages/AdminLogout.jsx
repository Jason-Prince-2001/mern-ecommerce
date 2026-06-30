import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function AdminLogout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear Local Storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");

    // Clear Session Storage
    sessionStorage.clear();

    // Success Message
    toast.success("Logged Out Successfully");

    // Redirect to Login
    navigate("/login", {
      replace: true,
    });

    // Refresh App
    window.location.reload();
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[250px] w-full flex justify-center items-center">

        <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-[500px]">

          <h1 className="text-4xl font-bold mb-5">
            Logout
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Are you sure you want to logout?
          </p>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-3 rounded-xl text-xl duration-300"
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminLogout;