import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/authApi";

function Login() {
   const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const data = await loginUser({
      email: email.trim(),
      password: password.trim(),
    });

    console.log("LOGIN SUCCESS");
    console.log(data);

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setError("");

    if (data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }

  } catch (error) {
    console.log("LOGIN ERROR");

    setError(
      error.response?.data?.message ||
      "Login Failed"
    );
  }
};
  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow-lg w-[450px]"
      >

        <h1 className="text-4xl font-bold mb-8 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="border p-4 rounded-xl w-full mb-4 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="border p-4 rounded-xl w-full mb-4 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="bg-black text-white w-full py-4 rounded-xl hover:bg-gray-800 duration-300"
        >
          Login
        </button>

        <p className="text-center mt-5">
          Don't have account?
          <Link
            to="/signup"
            className="text-blue-500 ml-2"
          >
            Signup
          </Link>
        </p>

      </form>

    </div>

  );

}

export default Login;