import { Link } from "react-router-dom";

const Card = ({ userid, id, title, description, button, link, icon }) => {
  return (
    <div className=" h-auto sm:h-auto lg:h-auto lg:w-94 p-3">
      <p>{userid}</p>
      <p>{id}</p>
      <p className="text-xl sm:text-[22px] md:text-2xl lg:text-2xl font-semibold mb-2 ">
        {title}
      </p>
      <p className="text-md sm:text-lg md:text-xl lg:text-lg font-serif mb-4">
        {description}
      </p>
      <Link
        className="flex items-end sm:text-xl lg:text-xl font-semibold  w-24  "
        to={link}>
        {button}

        <span className="flex items-end size-5 sm:size-6">{icon}</span>
      </Link>
    </div>
  );
};

export default Card;
