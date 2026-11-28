import Card from "../components/Card";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { CgArrowRight } from "react-icons/cg";

const Card2 = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/2`,
        );
        setData(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  return (
    <div className="flex justify-center ">
      <div className="bg-[#8497AC] w-64 sm:w-88 md:w-110 lg:w-auto border-0 rounded-xl ">
        {loading ? (
          <p>loading</p>
        ) : (
          <Card
            key={data.id}
            id={data.id}
            title={data.title}
            description={data.body}
            link="/card2"
            button="Details"
            icon={<CgArrowRight />}
          />
        )}
      </div>
    </div>
  );
};

export default Card2;
