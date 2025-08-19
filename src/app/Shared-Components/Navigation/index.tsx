import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { IoMenuSharp } from "react-icons/io5";
function  Navigation(){
  return(

<nav className="bg-white shadow-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      
      <div className="flex-shrink-0">
        <a href="#" className="text-2xl font-bold text-gray-900">Exclusive</a>
      </div>

      <div className="hidden md:flex md:space-x-8">
        <a href="#" className="text-gray-700 hover:text-pink-600 px-3 py-2 rounded-md text-sm font-medium">Home</a>
        <a href="#" className="text-gray-700 hover:text-pink-600 px-3 py-2 rounded-md text-sm font-medium">Contact</a>
        <a href="#" className="text-gray-700 hover:text-pink-600 px-3 py-2 rounded-md text-sm font-medium">About</a>
        <a href="#" className="text-gray-700 hover:text-pink-600 px-3 py-2 rounded-md text-sm font-medium">Sign Up</a>
      </div>
  
      <div className="hidden md:block">
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 rounded-md py-1 px-3 focus:outline-none focus:ring-2 focus:ring-pink-600"
        />
  
      </div>
      <div className="flex gap-7">
      <CiHeart size={20} />
      <CiShoppingCart size={20} />
      </div>
      <div className="md:hidden">
        <button type="button" className="text-gray-700 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600">
        <IoMenuSharp />
        </button>
      </div>
    </div>
  </div>
</nav>
  )
}
export default Navigation;
