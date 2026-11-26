import Card from "../components/Card";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

const CardDetails2 = () => {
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
    <div className="flex justify-center items-center h-140 sm:h-150 md:h-230 lg:h-140  bg-black text-white">
      <div className="w-64 sm:w-79 md:w-86 lg:w-auto border">
        {loading ? (
          <p>loading </p>
        ) : (
          <Card
            userid={`UserID : ${data.userId}`}
            id={`ID : ${data.id}`}
            title={`Title : ${data.title}`}
            description={`Description : ${data.body}`}
          />
        )}
      </div>
    </div>
  );
};

export default CardDetails2;
