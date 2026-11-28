import Card1 from "../cards/Card1";
import Card2 from "../cards/Card2";
import Card3 from "../cards/Card3";
import Card4 from "../cards/Card4";
import Card5 from "../cards/Card5";
import Card6 from "../cards/Card6";

const Home = () => {
  return (
    <div className="lg:pt-32  h-520 sm:h-540 lg:h-500">
      <div className="flex lg:flex-row flex-col justify-center mb-20 sm:mb-28 lg:mb-0 lg:gap-40 lg:items-end lg:h-140 ">
        <Card1 /> <Card2 />
      </div>
      <div className="flex lg:flex-row flex-col justify-center mb-20 sm:mb-28 lg:mb-0 lg:gap-40 lg:items-end  h-130 ">
        <Card3 /> <Card4 />
      </div>
      <div className="flex lg:flex-row flex-col justify-center lg:gap-40 lg:items-end  lg:h-130 ">
        <Card5 /> <Card6 />
      </div>
    </div>
  );
};

export default Home;
