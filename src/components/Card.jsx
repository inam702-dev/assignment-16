import { Link } from "react-router-dom";

const Card = ({  id, title, description, button, icon }) => {
  return (
    <div className=" h-auto sm:h-auto lg:h-auto lg:w-94 p-3">
      
      
      <p className="text-xl sm:text-[22px] md:text-2xl lg:text-2xl font-semibold mb-2 ">
        {title}
      </p>
      <p className="text-md sm:text-lg md:text-xl lg:text-lg font-serif mb-4">
        {description}
      </p>
      <Link
        className="flex items-end sm:text-xl lg:text-xl font-semibold  w-24  "
        to={`/card-details/${id}`}>
        {button}

        <span className="flex items-end size-5 sm:size-6">{icon}</span>
      </Link>
    </div>
  );
};

export default Card;
