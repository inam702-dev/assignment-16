import { FaAtlassian } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-center items-center bg-black text-white h-12 sm:h-18 md:h-22 ">
      <Link to={"/"}>
        <p className="flex items-center font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl">
          MET
          <FaAtlassian className="size-5 sm:size-6 md:size-7 lg:size-8" />
          CAPSULE
        </p>
      </Link>
    </div>
  );
};

export default Header;
