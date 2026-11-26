import { FiArrowRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { LiaFacebook } from "react-icons/lia";
import { CiLinkedin } from "react-icons/ci";

const Footer = () => {
  async function handleSubmit(e) {
    e.preventDefault();
  }
  return (
    <div className="flex flex-col lg:flex-row lg:justify-end bg-black text-white h-120 lg:h-80 py-12 md:py-4 lg:py-18  px-4 gap-4 ">
      <div className="mr-auto">
        <p className="text-xl sm:text-2xl md:text-2xl font-semibold pl-4 mb-2">
          Be The First to Know
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex items-center justify-between border rounded-3xl w-70 sm:w-76 md:w-84 lg:w-90 mb-4">
          <input
            className=" placeholder:text-2xl md:placeholder:text-3xl placeholder:font-serif placeholder:text-gray-300 h-12 sm:h-14 md:h-16 focus:outline-none ml-4 sm:ml-6"
            type="text"
            placeholder="Your Email"
            id="email"
            autoComplete="on"
          />
          <button>
            <FiArrowRight className="size-8 sm:size-10 mr-4" />
          </button>
        </form>
      </div>
      <div className="pl-4 text-xl sm:text-2xl lg:text-2xl font-semibold mb-4">
        <p className="mb-2">METACAPSULE101@INFO.COM</p>
        <p>TERMS OF SERVICE</p>
        <p>PRIVACY POLICY</p>
      </div>
      <div className="pl-4 text-xl sm:text-2xl lg:text-2xl font-semibold lg:pl-12  ">
        <p className="mb-2">32 Gansevoort Street 5th Floor NY, NY 10014</p>
        <p>PHONE: 01577767729</p>
        <div className="flex items-center gap-2 mt-4">
          <FaInstagram className="size-6 md:size-8 lg:size-8" />
          <LiaFacebook className="size-7  md:size-9 lg:size-9" />
          <CiLinkedin className="size-7 md:size-9 lg:size-9" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
