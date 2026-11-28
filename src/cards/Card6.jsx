import Card from "../components/Card";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { CgArrowRight } from "react-icons/cg";

const Card6 = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/6`,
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
    <div className="flex justify-center">
      <div className="bg-pink-300 w-64 sm:w-88 md:w-110 lg:w-auto border-0 rounded-xl ">
        {loading ? (
          <p>loading</p>
        ) : (
          <Card
            key={data.id}
            id={data.id}
            title={data.title}
            description={data.body}
            link="/card6"
            button="Details"
            icon={<CgArrowRight />}
          />
        )}
      </div>
    </div>
  );
};

export default Card6;
