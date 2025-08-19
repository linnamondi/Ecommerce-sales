
import { RiFacebookLine } from "react-icons/ri";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
function Footer() {
    return (
        <footer className="bg-black text-white pt-6 pb-6">

            <div className="container mx-auto px-1">
                <div className="
          flex flex-col
          gap-y-8
          sm:flex-row
          sm:gap-x-8
          lg:gap-x-12
          xl:gap-x-16
          flex-wrap
          justify-between
          items-start
        ">
                    <div className="w-full sm:w-auto">
                        <h1 className="text-lg sm:text-xl font-bold mb-2">Exclusive</h1>
                        <ul className="space-y-1 mb-6 text-sm sm:text-base">
                            <li>Subscribe</li>
                            <li>Get 10% off your first order</li>
                            <li>
                                <form className="flex items-center">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="bg-transparent border border-white rounded-md py-3 px-5 text-lg flex-1 outline-none placeholder:text-neutral-400"
                                    />
                                    <button
                                        type="submit"
                                        className="ml-[-40px] flex items-center text-white"
                                        aria-label="Subscribe"
                                    >
                                        <HiOutlinePaperAirplane size={20} />
                                    </button>
                                </form>
                            </li>

                        </ul>
                    </div>
                    <div className="w-full sm:w-auto">
                        <h1 className="text-lg sm:text-xl font-bold mb-2">Support</h1>
                        <ul className="space-y-1 mb-6 text-sm sm:text-base">
                            <li>111 Bijoy sarani, Dhaka,<br></br> DH 1515, Bangladesh.</li>
                            <li>exclusive@gmail.com</li>
                            <li>+88015-88888-9999</li>
                        </ul>
                    </div>
                    <div className="w-full sm:w-auto">
                        <h1 className="text-lg sm:text-xl font-bold mb-2">Account</h1>
                        <ul className="space-y-1 mb-6 text-sm sm:text-base">
                            <li>My Account</li>
                            <li>Login / Register</li>
                            <li>Cart</li>
                            <li>Wishlist</li>
                            <li>Shop</li>
                        </ul>
                    </div>
                    <div className="w-full sm:w-auto">
                        <h1 className="text-lg sm:text-xl font-bold mb-2">Quick Link</h1>
                        <ul className="space-y-1 mb-6 text-sm sm:text-base">
                            <li>Privacy Policy</li>
                            <li>Terms Of Use</li>
                            <li>FAQ</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div className="w-full sm:w-auto">
                        <h1 className="text-lg sm:text-xl font-bold mb-2">Download App</h1>
                        <p className="mb-2 text-white opacity-75 text-sm">Save $3 with App New User Only</p>
                        <div className="flex gap-4 items-center mb-4">
                            <div>
                                <img src="/images/qrCode.png" alt="QR Code" className="w-20" />
                            </div>
                            <div className="flex flex-col">
                                <img src="/images/googlePlay.png" alt="google play store" className="w-20  " />
                                <img src="/images/playStore.png" alt="playstore" className="w-20" />
                            </div>
                        </div>
                        <div className="flex gap-4 mt-4">
                            <a href="#" aria-label="Facebook"><RiFacebookLine /></a>
                            <a href="#" aria-label="Twitter"><CiTwitter /></a>
                            <a href="#" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-4 flex justify-center items-center text-center w-full border-t border-white/20 mb-8">
                    <span className="flex items-center text-gray-400 text-xs sm:text-sm  ">
                        @Copyright Rimel 2022. All rights reserved
                    </span>
                </div>
            </div>
        </footer>
    );
}
export default Footer;


