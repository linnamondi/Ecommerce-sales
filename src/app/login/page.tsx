import Button from "../Shared-Components/Button";

function Login() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-6 py-12">
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 lg:gap-44 max-w-7xl w-full">

        <div className="flex-1">
          <img
            src="/images/logIn.jpg"
            alt="Side image"
            className="w-full h-auto object-contain"
            style={{ height: '500px', width: '800px' }}
          />
        </div>

    
        <div className="flex-1 max-w-md bg-white p-6 md:p-8 rounded-lg shadow-md">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">Log in to Exclusive</h2>
          <p className="mb-6 text-base md:text-lg text-gray-700">Enter your details below</p>
          <form className="flex flex-col gap-4">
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

            <div className="flex items-center justify-between mt-2">
              <Button buttonText="Log in" variant="primary" />
              <button className="text-pink-600 font-semibold hover:underline cursor-pointer">
                Forget Password?
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
