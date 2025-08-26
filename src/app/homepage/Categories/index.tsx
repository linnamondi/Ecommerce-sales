
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { MdOutlinePhoneIphone } from "react-icons/md";
import { RiComputerLine } from "react-icons/ri";
import { BsSmartwatch } from "react-icons/bs";
import { CiCamera } from "react-icons/ci";
import { CiHeadphones } from "react-icons/ci";
import { LiaGamepadSolid } from "react-icons/lia";


function Categories(){
  const browseCategories = [
    { name: "SmartPhones", icon: <MdOutlinePhoneIphone className="w-12 h-12 mx-auto mb-4" /> },
    { name: "Laptop", icon: < RiComputerLine className="w-12 h-12 mx-auto mb-4" /> },
    { name: "SmartWatch", icon: <BsSmartwatch className="w-12 h-12 mx-auto mb-4" /> },
    { name: "Camera", icon: <CiCamera className="w-12 h-12 mx-auto mb-4" /> },
    { name: "HeadPhones", icon: <CiHeadphones className="w-12 h-12 mx-auto mb-4" /> },
    { name: "GamePad", icon: <LiaGamepadSolid className="w-12 h-12 mx-auto mb-4" /> },
  ];
  return (
    <section className="container mx-auto px-4 py-16 border-t border-gray-200">
      <div className="flex items-center gap-4 mb-6">
        <div
          className="w-5 h-10 rounded"
          style={{ backgroundColor: "#DB4444" }}
        ></div>
        <span className="font-semibold text-base text-[#DB4444]">Categories</span>
      </div>
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-4xl font-semibold leading-tight text-black">
          Browse By Category
        </h2>
        <div className="flex gap-2">
          <button className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-colors">
            <FaChevronLeft className="w-6 h-6" />
          </button>
          <button className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-colors">
            <FaChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {browseCategories.map((category, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg p-6 text-center cursor-pointer transition-colors group hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white"
          >
            <div className="text-4xl mb-4">{category.icon}</div>
            <div className="font-normal text-base">{category.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Categories;