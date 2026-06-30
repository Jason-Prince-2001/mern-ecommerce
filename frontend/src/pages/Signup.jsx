import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import { registerUser } from "../api/authApi";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSignup = async () => {

    if (!name || !email || !password) {

      setError("All fields are required");

      return;

    }

    if (password.length < 6) {

      setError(
        "Password must be at least 6 characters"
      );

      return;

    }

    try {

      await registerUser({
        name,
        email,
        password,
      });

      setError("");

      navigate('/login');

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Signup Failed"
      );

    }
  }

  return (

    <div className='min-h-screen flex justify-center items-center bg-gray-100'>

      <div className='bg-white p-10 rounded-2xl shadow-lg w-[450px]'>

        <h1 className='text-4xl font-bold mb-6 text-center'>
          Signup
        </h1>

        <input
          type='text'
          placeholder='Enter Full Name'
          className='border p-4 rounded-xl w-full mb-4 outline-none'
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type='email'
          placeholder='Enter Email'
          className='border p-4 rounded-xl w-full mb-4 outline-none'
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type='password'
          placeholder='Enter Password'
          className='border p-4 rounded-xl w-full mb-4 outline-none'
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (

          <p className='text-red-500 text-sm mb-3 text-center'>

            {error}

          </p>

        )}

        <button
          onClick={handleSignup}
          className='bg-black text-white w-full py-4 rounded-xl hover:bg-gray-800 transition'
        >

          Create Account

        </button>

        <p className='text-center mt-5'>

          Already have account?

          <Link
            to='/login'
            className='text-blue-500 ml-2'
          >

            Login

          </Link>

        </p>

      </div>

    </div>

  )
}

export default Signup;