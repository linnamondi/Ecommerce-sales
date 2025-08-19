import { FcGoogle } from "react-icons/fc";
import Button from "../Shared-Components/Button";

function Signup() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-6 py-12">
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 lg:gap-44 max-w-7xl w-full">
        <div className="flex-1">
          <img
            src="/images/logIn.jpg"
            alt="Side image"
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="flex-1 max-w-md bg-white p-6 md:p-8 rounded-lg shadow-md">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">Create an account</h2>
          <p className="mb-6 text-base md:text-lg text-gray-700">Enter your details below</p>
          <form className="flex flex-col gap-4">
            <label className="text-sm font-medium text-gray-900">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
              required
            />
            <label className="text-sm font-medium text-gray-900">Email or Phone Number</label>
            <input
              type="text"
              id="email"
              name="email"
              className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
              required
            />
            <label className="text-sm font-medium text-gray-900">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
              required
            />
           
          <Button buttonText="Create Account" variant="primary"/>
          </form>
          <button
            className="mt-4 w-full flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2 text-lg hover:bg-gray-100 transition"
          >
            <FcGoogle size={24} />
            Sign up with Google
          </button>
          <p className="text-center mt-6 text-gray-600">
            Already have account?{" "}
            <a href="#" className="text-pink-600 font-semibold underline">
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
